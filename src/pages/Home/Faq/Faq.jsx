import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { PATHS } from '@/constants/navigation'
import { QUESTIONS } from './questions'
import styles from './Faq.module.css'

/* Title and contact at the left, questions that fold open at the right, one at a time. */
export default function Faq() {
  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={`page-container ${styles.inner}`}>
        <SectionTitle id="faq-title" label="Good to know" first="Ask us" second="before you start" />
        <div className={styles.contact} data-fade="up">
          <p>Your question is not here? Tell us, we will answer it.</p>
          <PillLink to={PATHS.contact}>Talk to us</PillLink>
        </div>
        <div className={styles.items}>
          {QUESTIONS.map(({ question, answer }, index) => (
            <details key={question} name="faq" className={styles.item} open={index === 0} data-fade="up">
              <summary>
                {question}
                <span className={styles.sign}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
