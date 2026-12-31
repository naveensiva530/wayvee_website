import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import styles from './Why.module.css'

/* reasons: [name, address of the icon, text or nothing] */
export default function Why({ title: [first, second], photo, reasons, action = 'Get Free Consultation', to = CONSULTATION }) {
  return (
    <section className={styles.why} aria-labelledby="why-title">
      <div className={`page-container ${styles.inner}`}>
        <div className={styles.photo} data-open="sides">
          <img loading="lazy" src={photo} alt="" />
        </div>
        <div className={styles.words}>
          <SectionTitle
            id="why-title"
            label="Why choose Wayvee"
            first={first}
            second={second}
          />
          <ul>
            {reasons.map(([name, icon, text], index) => (
              <li key={name} data-fade="up" data-delay={(index % 2) * 0.3}>
                <img loading="lazy" src={icon} alt="" width="50" height="50" />
                {text ? (
                  <div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                ) : (
                  name
                )}
              </li>
            ))}
          </ul>
          <div data-fade="up">
            <PillLink to={to}>{action}</PillLink>
          </div>
        </div>
      </div>
    </section>
  )
}
