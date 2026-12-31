import SectionTitle from '@/components/ui/SectionTitle'
import ConsultationForm from './ConsultationForm'
import styles from './Consultation.module.css'

/* Below the opening of the service and Contact pages: words on the left, the form on the right.
   title: first part and highlighted part. steps: what happens next, numbered. points: what is included.
   facts: [number, what it counts]. text and children: before and after the lists. */
export default function Consultation({ label, title: [first, second], text, steps, points, facts, form, children }) {
  return (
    <section className={styles.section} aria-labelledby="consultation-section-title">
      <div className={`page-container ${styles.columns}`}>
        <div>
          <SectionTitle id="consultation-section-title" label={label} first={first} second={second} />
          {text && (
            <p className={styles.text} data-fade="up">
              {text}
            </p>
          )}
          {steps && (
            <ol data-fade="up">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
          {points && (
            <ul data-fade="up">
              {points.map((point) => (
                <li key={point}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          )}
          {facts && (
            <dl data-fade="up">
              {facts.map(([number, name]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{number}</dd>
                </div>
              ))}
            </dl>
          )}
          {children}
        </div>
        <ConsultationForm {...form} />
      </div>
    </section>
  )
}
