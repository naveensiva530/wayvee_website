import SectionTitle from '@/components/ui/SectionTitle'
import styles from './Services.module.css'

/* Same format as the services on the home page: photo and words change sides, a line joins them.
   items: { name, text, points, photo }. pointsTitle: a heading above the points. children: what follows the rows */
export default function Services({ label, title: [first, second], intro, items, pointsTitle, children }) {
  return (
    <section className={styles.services} aria-labelledby="services-title">
      <div className="page-container">
        <SectionTitle
          id="services-title"
          label={label}
          first={first}
          second={second}
          centred
        />
        {intro && (
          <p className={styles.intro} data-fade="up">
            {intro}
          </p>
        )}
        {items.map(({ name, text, points, photo }, index) => (
          <article key={name} className={styles.row}>
            <div className={styles.photo} data-open="sides">
              <img loading="lazy" src={photo} alt="" />
            </div>
            <div className={styles.words} data-fade={index % 2 ? 'left' : 'right'} data-delay="0.3">
              <h3>{name}</h3>
              <p>{text}</p>
              {pointsTitle && <h4>{pointsTitle}</h4>}
              <ul>
                {points.map((point) => (
                  <li key={point}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            {index < items.length - 1 && (
              <svg className={styles.line} viewBox="0 0 500 150" preserveAspectRatio="none" aria-hidden="true">
                <path data-draw pathLength="1" d="M4 0C4 110 496 40 496 150" />
              </svg>
            )}
          </article>
        ))}
        {children}
      </div>
    </section>
  )
}
