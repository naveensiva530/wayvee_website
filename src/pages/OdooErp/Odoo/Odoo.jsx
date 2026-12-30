import { useRef } from 'react'
import useSeen from '@/hooks/useSeen'
import { WHEEL_APPS } from './apps'
import Editions from './Editions'
import styles from './Odoo.module.css'

export default function Odoo() {
  const topRef = useRef(null)
  const seen = useSeen(topRef)

  return (
    <section className={styles.odoo} aria-labelledby="odoo-title">
      {/* The apps fly out of the middle onto a big wheel that turns slowly around the title. */}
      <div ref={topRef} className={`${styles.top} ${seen ? styles.seen : ''}`}>
        <ul className={styles.wheel} aria-label="Business apps in Odoo">
          {WHEEL_APPS.map(({ name, icon }, index) => (
            <li key={name} style={{ '--angle': `${(index * 360) / WHEEL_APPS.length}deg` }}>
              <div className={styles.arm}>
                <div className={styles.upright}>
                  <div className={styles.app}>
                    <img src={icon} alt="" />
                    <span>{name}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.intro}>
          <p className={styles.label}>Odoo ERP Solutions</p>
          <h1 id="odoo-title" className={styles.title}>
            <span>Smarter Business.</span> <span className={styles.together}>Better Together.</span>
          </h1>
          <p className={styles.lead}>All your business apps. One integrated platform.</p>
          <p className={styles.text}>
            Odoo ERP helps you streamline your operations, increase efficiency, and drive growth
            with a powerful, flexible and cost&#8209;effective solution.
          </p>
        </div>
      </div>
      <Editions />
    </section>
  )
}
