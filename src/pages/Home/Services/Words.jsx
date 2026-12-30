import PillLink from '@/components/ui/PillLink'
import { PATHS } from '@/constants/navigation'
import styles from './Services.module.css'

/* Name, text, four points and the button of one service. */
export default function Words({ service: { name, text, points, to } }) {
  return (
    <div className={styles.words}>
      <h3>{name}</h3>
      <p>{text}</p>
      <ul>
        {points.map((point) => (
          <li key={point}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7" />
            </svg>
            {point}
          </li>
        ))}
      </ul>
      <PillLink to={to ?? PATHS.contact}>{to ? 'See details' : 'Talk to us'}</PillLink>
    </div>
  )
}
