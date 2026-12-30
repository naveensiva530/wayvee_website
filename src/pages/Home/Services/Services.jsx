import SectionTitle from '@/components/ui/SectionTitle'
import { SERVICES } from '@/constants/services'
import Film from './Film'
import Words from './Words'
import styles from './Services.module.css'

/* One wide row per service, film and words changing sides.
   A line draws itself from each film to the next. */
export default function Services() {
  return (
    <section className={styles.section} aria-labelledby="services-title">
      <div className="page-container">
        <SectionTitle
          id="services-title"
          label="Our services"
          first="Four services,"
          second="one team behind them"
          centred
        />
        {SERVICES.map((service, index) => (
          <article key={service.id} id={service.id} className={styles.row}>
            <div className={styles.picture} data-open="sides">
              <Film id={service.id} />
            </div>
            <div data-fade={index % 2 ? 'left' : 'right'} data-delay="0.3">
              <Words service={service} />
            </div>
            {index < SERVICES.length - 1 && (
              <svg className={styles.line} viewBox="0 0 500 150" preserveAspectRatio="none" aria-hidden="true">
                <path data-draw pathLength="1" d="M4 0C4 110 496 40 496 150" />
              </svg>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
