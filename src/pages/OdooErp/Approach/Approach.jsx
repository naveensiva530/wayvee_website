import { useRef } from 'react'
import discover from '@/assets/icons/odoo/quality_control.svg'
import plan from '@/assets/icons/odoo/planning.svg'
import build from '@/assets/icons/odoo/web_studio.svg'
import launch from '@/assets/icons/odoo/mass_mailing.svg'
import support from '@/assets/icons/odoo/helpdesk.svg'
import useSeen from '@/hooks/useSeen'
import styles from './Approach.module.css'

const STEPS = [
  { name: 'Discover', icon: discover },
  { name: 'Plan', icon: plan },
  { name: 'Build', icon: build },
  { name: 'Launch', icon: launch },
  { name: 'Support', icon: support },
]

/* The five steps are a real staircase that rises out of the ground, one step after another. */
export default function Approach() {
  const stairsRef = useRef(null)
  const seen = useSeen(stairsRef)

  return (
    <section className={styles.approach} aria-labelledby="approach-title">
      <div className={`page-container ${styles.scene}`}>
        <h2 id="approach-title" className={styles.title}>
          Our Implementation Approach
        </h2>

        <ol ref={stairsRef} className={`${styles.stairs} ${seen ? styles.seen : ''}`}>
          {STEPS.map(({ name, icon }, index) => (
            <li key={name} className={styles.step} style={{ '--index': index }}>
              <span className={styles.icon}>
                <img src={icon} alt="" />
              </span>
              <span className={styles.front}>
                <span className={styles.number} aria-hidden="true">
                  0{index + 1}
                </span>
                {name}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
