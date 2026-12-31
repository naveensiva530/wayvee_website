/* Sends what a visitor wrote to public/enquiry.php on the hosting, which mails it to info@wayvee.in.
   The receiver and the allowed fields are set in that file.
   fields: { name of the field: what was written }.
   Gives 'sent', or 'test' on the developer's computer. Throws when it could not be sent. */
export default async function sendEnquiry(fields) {
  /* There is no PHP on the developer's computer: nothing is sent from there. */
  if (import.meta.env.DEV) {
    console.info('Test only, nothing was sent:', fields)
    return 'test'
  }

  const written = Object.entries(fields).filter(([, value]) => value.trim())
  const response = await fetch('/enquiry.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams([...written, ['Page', window.location.pathname]]).toString(),
  })
  /* Without PHP the answer is not JSON, which also counts as not sent. */
  const answer = await response.json()
  if (!answer.ok) throw new Error(`The form was not accepted: ${response.status}`)
  return 'sent'
}
