import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import styles from './Transform.module.css'

export default function Transform() {
  return (
    <section className={styles.transform} aria-labelledby="transform-title">
      <div className="page-container">
        <SectionTitle
          id="transform-title"
          label="Free consultation"
          first="Transform your business"
          second="with Odoo ERP"
          centred
        />
        <p className={styles.text} data-fade="up">
          Book a free consultation. We'll map your processes, suggest the right modules and edition, and give you a clear
          plan.
        </p>
        <div data-fade="up">
          <PillLink to={CONSULTATION}>Book Your Free Consultation</PillLink>
        </div>
        <p className={styles.note} data-fade="up">
          No obligation. We reply within one business day.
        </p>
      </div>
    </section>
  )
}
