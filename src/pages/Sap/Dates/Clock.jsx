import { useEffect, useRef, useState } from 'react'
import styles from './Clock.module.css'

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/* One card of the clock. When its figure changes, the upper half falls down over the lower one. */
function Card({ figure }) {
  const [{ now, before }, setFigures] = useState({ now: figure, before: figure })
  if (figure !== now) setFigures({ now: figure, before: now })

  return (
    <span className={styles.card}>
      <span className={`${styles.half} ${styles.top}`}>
        <b>{now}</b>
      </span>
      <span className={`${styles.half} ${styles.bottom}`}>
        <b>{before}</b>
      </span>
      {now !== before && (
        <span key={now} className={styles.flaps}>
          <span className={`${styles.half} ${styles.top} ${styles.falling}`}>
            <b>{before}</b>
          </span>
          <span className={`${styles.half} ${styles.bottom} ${styles.landing}`}>
            <b>{now}</b>
          </span>
        </span>
      )}
    </span>
  )
}

/* A flip clock that counts down to "end" (a Date). It stands at zero until it is in view. */
export default function Clock({ end, label }) {
  const ref = useRef(null)
  const [left, setLeft] = useState(0)

  useEffect(() => {
    let timer
    const tick = () => setLeft(Math.max(0, end - Date.now()))
    const seen = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer)
        if (!entry.isIntersecting) return
        tick()
        timer = setInterval(tick, SECOND)
      },
      { threshold: 0.4 },
    )
    seen.observe(ref.current)
    return () => {
      seen.disconnect()
      clearInterval(timer)
    }
  }, [end])

  const groups = [
    ['days', Math.floor(left / DAY), 3],
    ['hours', Math.floor((left % DAY) / HOUR), 2],
    ['minutes', Math.floor((left % HOUR) / MINUTE), 2],
    ['seconds', Math.floor((left % MINUTE) / SECOND), 2],
  ]

  return (
    <div className={styles.clock} ref={ref} role="img" aria-label={label}>
      {groups.map(([name, amount, length]) => (
        <div key={name} className={styles.group}>
          <div className={styles.cards}>
            {[...String(amount).padStart(length, '0')].map((figure, index) => (
              <Card key={index} figure={figure} />
            ))}
          </div>
          <span className={styles.name}>{name}</span>
        </div>
      ))}
    </div>
  )
}
