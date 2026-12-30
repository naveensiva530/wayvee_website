import { useRef } from 'react'
import customers from '@/assets/icons/odoo/hr.svg'
import growth from '@/assets/icons/odoo/sale_management.svg'
import delivery from '@/assets/icons/odoo/timesheet_grid.svg'
import useSeen from '@/hooks/useSeen'
import styles from './Achievements.module.css'

const POINTS = [
  { text: 'Happy Customers across various industries', icon: customers },
  { text: 'On\u2011time Delivery with High Quality', icon: delivery },
  { text: 'Business Growth & ROI Driven', icon: growth },
]

/* What rolls past on each wheel, starting empty for the hundreds. The last digit is where it stops: 1, 0, 0. */
const WHEELS = [
  { id: 'hundreds', digits: ' 1' },
  { id: 'tens', digits: '01234567890' },
  { id: 'ones', digits: '012345678901234567890' },
]

export default function Achievements() {
  const resultRef = useRef(null)
  const seen = useSeen(resultRef, 0.6)

  return (
    <section className={styles.achievements} aria-labelledby="achievements-title">
      <div className="page-container">
        <h2 id="achievements-title" className={styles.title}>
          Achievements We Deliver
        </h2>
        <p ref={resultRef} className={`${styles.result} ${seen ? styles.seen : ''}`}>
          <span className={styles.number} aria-hidden="true">
            {WHEELS.map(({ id, digits }) => (
              <span key={id} className={`${styles.window} ${styles[id] ?? ''}`}>
                <span className={styles.wheel} style={{ '--last': digits.length - 1 }}>
                  {[...digits].map((digit, index) => (
                    <span key={index}>{digit}</span>
                  ))}
                </span>
              </span>
            ))}
            <span className={styles.plus}>+</span>
          </span>
          <span className="sr-only">100+ </span>
          Successful Implementations
        </p>
        <ul className={styles.points}>
          {POINTS.map(({ text, icon }) => (
            <li key={text}>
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
