import { useEffect, useRef, useState } from 'react'
import useSeen from '@/hooks/useSeen'
import { SERVICES } from './services'
import Stage from './Stage'
import styles from './Services.module.css'

/* How long the tiles rest in the old version before they move to the new one. */
const OLD_VERSION_TIME = 1000

export default function Services() {
  const stageRef = useRef(null)
  const listRef = useRef(null)
  const seen = useSeen(stageRef)
  const [current, setCurrent] = useState('development')
  const [migrated, setMigrated] = useState(false)

  /* The service crossing a line a little below the middle of the screen is the current one. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.findLast(({ isIntersecting }) => isIntersecting)
        if (!entry) return
        setCurrent(entry.target.dataset.service)
        setMigrated(false)
      },
      { rootMargin: '-62% 0px -38% 0px' },
    )
    for (const service of listRef.current.children) observer.observe(service)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (current !== 'migration') return
    const timer = setTimeout(() => setMigrated(true), OLD_VERSION_TIME)
    return () => clearTimeout(timer)
  }, [current])

  let scene = current
  if (!seen) scene = 'loose'
  else if (current === 'migration' && !migrated) scene = 'oldVersion'

  return (
    <section className={styles.services} aria-labelledby="services-title">
      <div className="page-container">
        <p className={styles.label}>Our Core Services</p>
        <h2 id="services-title" className={styles.title}>
          Odoo Services That Support Your Business
        </h2>

        <div className={styles.show}>
          <div className={styles.sticky}>
            <div ref={stageRef} className={styles.stage}>
              <Stage scene={scene} />
            </div>
          </div>

          <div ref={listRef}>
            {SERVICES.map(({ id, title, text, points, closing }) => (
              <article key={id} className={styles.service} data-service={id}>
                <h3 className={styles.name}>{title}</h3>
                <p className={styles.text}>{text}</p>
                <ul className={styles.points}>
                  {points.map((point) => (
                    <li key={point}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
                {closing && <p className={styles.closing}>{closing}</p>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
