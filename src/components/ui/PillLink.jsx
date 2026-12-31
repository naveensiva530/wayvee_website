import { Link } from 'react-router'
import styles from './PillLink.module.css'

/* A round button with a second, separate circle for the arrow, which moves to the front on hover. */
export default function PillLink({ to, light, children }) {
  return (
    <Link to={to} className={`${styles.link} ${light ? styles.light : ''}`}>
      <span className={styles.text}>{children}</span>
      <span className={styles.circle}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M6 18L18 6M8 6h10v10" />
        </svg>
      </span>
    </Link>
  )
}
