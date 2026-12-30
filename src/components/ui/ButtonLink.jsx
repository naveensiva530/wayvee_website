import { Link } from 'react-router'
import styles from './ButtonLink.module.css'

export default function ButtonLink({ to, variant = 'primary', icon, children }) {
  return (
    <Link to={to} className={`${styles.button} ${styles[variant]}`}>
      {children}
      {icon}
    </Link>
  )
}
