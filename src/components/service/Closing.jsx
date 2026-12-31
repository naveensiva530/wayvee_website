import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import styles from './Closing.module.css'
import ContactDetails from './ContactDetails'

/* The end of the About, Services and service pages: one button, then phone and email. */
export default function Closing({
  label = 'Free consultation',
  title: [first, second],
  text,
  action = 'Book Your Free Consultation',
  to = CONSULTATION,
}) {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <div className="page-container">
        <SectionTitle
          id="closing-title"
          label={label}
          first={first}
          second={second}
          centred
        />
        <p className={styles.text} data-fade="up">
          {text}
        </p>
        <div data-fade="up">
          <PillLink to={to}>{action}</PillLink>
        </div>
        <ContactDetails />
      </div>
    </section>
  )
}
