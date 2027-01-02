import { useId, useState } from 'react'
import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { PATHS } from '@/constants/navigation'
import { QUESTIONS } from './questions'
import styles from './Faq.module.css'

/* Title and contact at the left, questions that fold open at the right, one at a time. */
export default function Faq({ questions = QUESTIONS, title: [first, second] = ['Ask us', 'before you start'], to = PATHS.contact }) {
  const id = useId()
  const [open, setOpen] = useState(0)

  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={`page-container ${styles.inner}`}>
        <SectionTitle id="faq-title" label="Good to know" first={first} second={second} />
        <div className={styles.contact} data-fade="up">
          <p>Your question is not here? Tell us, we will answer it.</p>
          <PillLink to={to}>Talk to us</PillLink>
        </div>
        <div className={styles.items}>
          {questions.map(({ question, answer }, index) => {
            const isOpen = index === open
            return (
              <div key={question} className={styles.item} data-unfolded={isOpen || undefined} data-fade="up">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {question}
                    <span className={styles.sign}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={`${id}-${index}`} className={styles.answer}>
                  <div>
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
