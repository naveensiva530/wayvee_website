import { Children } from 'react'
import styles from './Curtains.module.css'

/* Each section lifts like a curtain at its end; the next one already waits behind it.
   "data-under" marks a section that is covered until then. */
export default function Curtains({ children }) {
  /* Without sections that are switched off */
  const sections = Children.toArray(children)
  return (
    <div className={styles.curtains}>
      {sections.map((section, index) => (
        <div
          key={section.key}
          className={styles.place}
          style={{ zIndex: sections.length - index }}
          data-under={index > 0 || undefined}
        >
          <div className={styles.section}>{section}</div>
        </div>
      ))}
    </div>
  )
}
