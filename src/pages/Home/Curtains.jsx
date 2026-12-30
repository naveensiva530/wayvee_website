import { Children } from 'react'
import styles from './Curtains.module.css'

/* Each section lifts like a curtain at its end; the next one already waits behind it.
   "data-under" marks a section that is covered until then. */
export default function Curtains({ children }) {
  const count = Children.count(children)
  return (
    <div className={styles.curtains}>
      {Children.map(children, (section, index) => (
        <div className={styles.place} style={{ zIndex: count - index }} data-under={index > 0 || undefined}>
          <div className={styles.section}>{section}</div>
        </div>
      ))}
    </div>
  )
}
