import { useRef } from 'react'
import ButtonLink from '@/components/ui/ButtonLink'
import { PATHS } from '@/constants/navigation'
import useSeen from '@/hooks/useSeen'
import { MODULES } from './modules'
import styles from './Modules.module.css'

export default function Modules() {
  const gridRef = useRef(null)
  const seen = useSeen(gridRef, 0.15)

  return (
    <section className={styles.modules} aria-labelledby="modules-title">
      <div className="page-container">
        <p className={styles.label}>Odoo Modules</p>
        <h2 id="modules-title" className={styles.title}>
          <span>One Platform.</span> <span className={styles.endless}>Endless Possibilities.</span>
        </h2>

        <ul ref={gridRef} className={`${styles.grid} ${seen ? styles.seen : ''}`}>
          {MODULES.map(({ name, icon }, index) => (
            <li key={name} className={styles.module} style={{ '--index': index % 20 }}>
              <span className={styles.icon}>
                <img src={icon} alt="" />
              </span>
              {name}
            </li>
          ))}
        </ul>

        <div className={styles.more}>
          <p className={styles.count}>
            <strong>100+</strong> modules to grow with your business
          </p>
          <ButtonLink to={PATHS.products} variant="light">
            View All Modules
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
