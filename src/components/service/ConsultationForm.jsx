import { useState } from 'react'
import { CONTACT, PHONE_DIGITS } from '@/constants/contact'
import sendEnquiry from '@/utils/sendEnquiry'
import styles from './ConsultationForm.module.css'

/* Label, name under which it is sent, type, what the browser may fill in,
   example, required */
const FIELDS = [
  ['Full name', 'Full name', 'text', 'name', 'Your name', true],
  ['Phone', 'Phone', 'tel', 'tel', '+91', true],
  ['Email', 'email', 'email', 'email', 'you@company.com'],
  ['Company', 'Company', 'text', 'organization', 'Company'],
]

/* The way out when sending fails: the same details as a WhatsApp message. */
function whatsApp(fields) {
  const text = Object.entries(fields)
    .filter(([, value]) => value.trim())
    .map(([name, value]) => `${name}: ${value.trim()}`)
    .join('\n')
  return `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(text)}`
}

function Choice({ name, options, empty }) {
  return (
    <label>
      {name}
      <select name={name} defaultValue="">
        <option value="">{empty}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

/* The same fields on every page. topic: name of the service. services: what can be chosen.
   size: [name of the field, options]. */
export default function ConsultationForm({
  topic,
  title = `Book your free ${topic} consultation`,
  request = `I would like a free ${topic} consultation.`,
  services,
  size,
}) {
  /* '', 'sending', 'sent', 'test' or 'failed' */
  const [state, setState] = useState('')
  const [fields, setFields] = useState({})

  const send = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const written = { Request: request, ...Object.fromEntries(new FormData(form)) }
    setFields(written)
    setState('sending')
    try {
      const result = await sendEnquiry(written)
      form.reset()
      setState(result)
    } catch {
      setState('failed')
    }
  }

  return (
    <form
      id="consultation"
      className={styles.form}
      onSubmit={send}
      aria-labelledby="consultation-title"
    >
      <div className={styles.head}>
        <h2 id="consultation-title">{title}</h2>
      </div>
      <div className={styles.fields}>
        {FIELDS.map(([label, name, type, autoComplete, placeholder, required]) => (
          <label key={name}>
            {label}
            <input name={name} type={type} autoComplete={autoComplete} placeholder={placeholder} required={required} />
          </label>
        ))}
        <Choice name="Service" options={services} empty="Select a service" />
        <Choice name={size[0]} options={size[1]} empty="Select" />
        <label className={styles.wide}>
          Message
          <textarea
            name="Message"
            rows="2"
            placeholder="Tell us briefly what you need"
          />
        </label>
        {/* Only robots fill this in */}
        <input name="bot-field" className={styles.trap} tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <button type="submit" className={styles.wide} disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Request Free Consultation'}
        </button>
        <p className={`${styles.wide} ${styles.answer}`} role="status">
          {state === 'sent' && 'Thank you. We have your details and will contact you soon.'}
          {state === 'test' && 'Test only: nothing is sent from localhost.'}
          {state === 'failed' && (
            <>
              Your details could not be sent. Please{' '}
              <a href={whatsApp(fields)} target="_blank" rel="noopener noreferrer">
                send them on WhatsApp
              </a>{' '}
              or write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
            </>
          )}
        </p>
      </div>
    </form>
  )
}
