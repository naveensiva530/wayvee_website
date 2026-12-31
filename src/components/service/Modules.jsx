import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import styles from './Modules.module.css'

/* items: [name, address of the icon]. Six in a row, or five where that fills the rows better. */
export default function Modules({ label, title: [first, second], items, ask, action = 'Ask us' }) {
  return (
    <section className={styles.modules} aria-labelledby="modules-title">
      <div className="page-container">
        <SectionTitle id="modules-title" label={label} first={first} second={second} centred />
        <ul className={styles.grid} data-fives={items.length % 6 !== 0 || undefined}>
          {items.map(([name, icon], index) => (
            <li key={name}>
              <span data-pop data-end="bottom 12%" data-delay={(index % 6) * 0.25}>
                <img loading="lazy" src={icon} alt="" width="50" height="50" />
              </span>
              {name}
            </li>
          ))}
        </ul>
        <div className={styles.more} data-fade="up">
          <p>{ask}</p>
          <PillLink to={CONSULTATION}>{action}</PillLink>
        </div>
      </div>
    </section>
  )
}
