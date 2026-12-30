import { useRef } from 'react'
import useSeen from '@/hooks/useSeen'
import Laptop from './Laptop'
import { VALUES } from './values'
import styles from './Value.module.css'

/* From the middle of each of the four points to the edge of the laptop. */
const LINES = [
  'M0 50C60 50 40 170 100 170',
  'M0 150C60 150 40 190 100 190',
  'M0 250C60 250 40 210 100 210',
  'M0 350C60 350 40 230 100 230',
]

function Lines({ side }) {
  return (
    <svg
      className={`${styles.lines} ${styles[side]}`}
      viewBox="0 0 100 400"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <g transform={side === 'right' ? 'matrix(-1 0 0 1 100 0)' : undefined}>
        {LINES.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}

export default function Value() {
  const sceneRef = useRef(null)
  const seen = useSeen(sceneRef, 0.3)

  return (
    <section className={styles.value} aria-labelledby="value-title">
      <div className="page-container">
        <h2 id="value-title" className={styles.title}>
          Value We Deliver
        </h2>

        <div ref={sceneRef} className={`${styles.scene} ${seen ? styles.seen : ''}`}>
          <div className={styles.laptop}>
            <Laptop open={seen} />
          </div>
          <Lines side="left" />
          <Lines side="right" />
          <ul className={styles.points}>
            {VALUES.map(({ text, icon }, index) => (
              <li
                key={text}
                className={styles.point}
                style={{ '--row': (index % 4) + 1, '--column': index < 4 ? 1 : 5 }}
              >
                <img src={icon} alt="" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
