import { useRef } from 'react'
import useSeen from '@/hooks/useSeen'
import { REASONS } from './reasons'
import styles from './WhyChooseUs.module.css'

export default function WhyChooseUs() {
  const listRef = useRef(null)
  const seen = useSeen(listRef, 0.2)

  return (
    <section className={styles.why} aria-labelledby="why-title">
      <div className={`page-container ${styles.inner}`}>
        <h2 id="why-title" className={styles.title}>
          Why Choose Us?
        </h2>
        <ul ref={listRef} className={`${styles.reasons} ${seen ? styles.seen : ''}`}>
          {REASONS.map(({ text, icon }, index) => (
            <li key={text} className={styles.reason} style={{ '--index': index }}>
              <span className={styles.icon}>
                <img src={icon} alt="" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
