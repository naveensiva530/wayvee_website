<?php
/* Mails what a visitor wrote in a form of the website to Wayvee. Called by src/utils/sendEnquiry.js.
   Runs on the cPanel hosting (PHP 7.4 or newer). There is no password in here. */

const RECEIVER = 'info@wayvee.in';
const SENDER = 'website@wayvee.in';

/* Name in the form => name in the mail. Anything else is ignored. */
const FIELDS = [
    'Request' => 'Request',
    'Full name' => 'Full name',
    'Phone' => 'Phone',
    'email' => 'Email',
    'Company' => 'Company',
    'Service' => 'Service',
    'Users' => 'Users',
    'Employees' => 'Employees',
    'Team size' => 'Team size',
    'Message' => 'Message',
    'Page' => 'Page',
];
const LONGEST = 3000;
const MOST_PER_HOUR = 10;

function answer(int $status, bool $ok): void
{
    http_response_code($status);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => $ok]);
    exit;
}

/* Counts the mails of one visitor in the last hour, so that nobody can flood the mailbox. */
function tooMany(string $visitor): bool
{
    $file = sys_get_temp_dir() . '/wayvee-' . hash('sha256', __DIR__ . $visitor);
    $handle = @fopen($file, 'c+');
    if (!$handle) {
        return false;
    }
    flock($handle, LOCK_EX);
    $times = array_filter(
        explode("\n", (string) stream_get_contents($handle)),
        fn ($time) => (int) $time > time() - 3600
    );
    $full = count($times) >= MOST_PER_HOUR;
    if (!$full) {
        $times[] = time();
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode("\n", $times));
    fclose($handle);
    return $full;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    answer(405, false);
}

/* Only forms on this website itself. */
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
$host = explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
if (!$origin || strcasecmp($origin, $host) !== 0) {
    answer(403, false);
}

/* People do not see this field; robots fill it in. They are told that all went well. */
if (!empty($_POST['bot-field'])) {
    answer(200, true);
}

$lines = [];
foreach (FIELDS as $field => $label) {
    /* PHP turns the spaces in names into underscores. */
    $value = $_POST[str_replace(' ', '_', $field)] ?? '';
    $value = is_string($value) ? trim($value) : '';
    if (strlen($value) > LONGEST) {
        answer(400, false);
    }
    if ($value !== '') {
        $lines[$field] = "$label: $value";
    }
}

$email = trim(is_string($_POST['email'] ?? '') ? $_POST['email'] ?? '' : '');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    answer(400, false);
}
if ($email === '' && !isset($lines['Phone'])) {
    answer(400, false);
}
if (tooMany($_SERVER['REMOTE_ADDR'] ?? '')) {
    answer(429, false);
}

/* No line breaks: nobody can add lines to the head of the mail. */
$name = isset($lines['Full name']) ? substr($lines['Full name'], strlen('Full name: ')) : $email;
$name = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $name));
$name = preg_match('/^.{0,60}/u', $name, $start) ? $start[0] : 'visitor';
$subject = '=?UTF-8?B?' . base64_encode("New enquiry from the website: $name") . '?=';

$head = [
    'From' => 'Wayvee website <' . SENDER . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
/* "Reply" in the mailbox writes to the visitor. */
if ($email !== '') {
    $head['Reply-To'] = $email;
}

$body = chunk_split(base64_encode(implode("\r\n", $lines) . "\r\n"));
$sent = mail(RECEIVER, $subject, $body, $head, '-f' . SENDER);
answer($sent ? 200 : 500, $sent);
