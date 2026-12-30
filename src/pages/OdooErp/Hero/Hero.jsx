import { CONTACT, PHONE_DIGITS } from '@/constants/contact'
import PillLink from '@/components/ui/PillLink'
import { CONSULTATION } from '@/constants/navigation'
import ConsultationForm from './ConsultationForm'
import styles from './Hero.module.css'

const POINTS = [
  'Odoo Community & Enterprise, v19 and v20 support',
  'Custom modules, workflow fit and third-party integrations',
  'Structured migration with data integrity protected',
  'Odoo ERP agentic AI integration',
]

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`page-container ${styles.inner}`}>
        <div className={styles.words} data-leave="fade">
          <h1>
            Odoo Implementation & Customization <em>Tailored to Your Workflows and Business</em>
          </h1>
          <p className={styles.text}>
            <strong>CRM, Sales, Inventory, Accounting, Production and HR & Payroll</strong> on one powerful integrated
            platform. End-to-end Odoo ERP development, migration and integrations.
          </p>
          <ul>
            {POINTS.map((point) => (
              <li key={point}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <PillLink to={CONSULTATION} light>
              Get Free Consultation
            </PillLink>
            <a href={`tel:+${PHONE_DIGITS}`} className={styles.call}>
              Call {CONTACT.phone}
            </a>
          </div>
        </div>
        <ConsultationForm />
      </div>
    </section>
  )
}
