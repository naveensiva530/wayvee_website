import { PHONE_DIGITS } from '@/constants/contact'
import { odooIcon } from '../icons'
import styles from './ConsultationForm.module.css'

const APPS = ['crm', 'sale_management', 'stock', 'account_accountant']
const SERVICES = ['Implementation', 'Customization', 'Migration & upgrades', 'Integrations', 'Support & maintenance']
const USERS = ['1 to 10', '11 to 50', '51 to 200', 'More than 200']

/* There is no server behind this website: the form opens WhatsApp with everything written down,
   and the visitor sends it from there. */
function send(event) {
  event.preventDefault()
  const lines = [...new FormData(event.currentTarget)]
    .filter(([, value]) => value.trim())
    .map(([name, value]) => `${name}: ${value.trim()}`)
  const text = ['I would like a free Odoo ERP consultation.', ...lines].join('\n')
  window.open(`https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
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

export default function ConsultationForm() {
  return (
    <form id="consultation" className={styles.form} onSubmit={send} aria-labelledby="consultation-title">
      <div className={styles.head}>
        <h2 id="consultation-title">Book your free Odoo ERP consultation</h2>
        <div className={styles.apps} aria-hidden="true">
          {APPS.map((app) => (
            <img key={app} src={odooIcon(app)} alt="" />
          ))}
        </div>
      </div>
      <div className={styles.fields}>
        <label>
          Full name
          <input name="Full name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label>
          Phone
          <input name="Phone" type="tel" autoComplete="tel" placeholder="+91" required />
        </label>
        <label>
          Email
          <input name="Email" type="email" autoComplete="email" placeholder="you@company.com" />
        </label>
        <label>
          Company
          <input name="Company" autoComplete="organization" placeholder="Company" />
        </label>
        <Choice name="Service" options={SERVICES} empty="Select a service" />
        <Choice name="Users" options={USERS} empty="Select" />
        <label className={styles.wide}>
          Message
          <textarea name="Message" rows="2" placeholder="Tell us briefly what you need" />
        </label>
        <button type="submit" className={styles.wide}>
          Request Free Consultation
        </button>
        <p className={styles.wide}>Opens WhatsApp with your details filled in.</p>
      </div>
    </form>
  )
}
