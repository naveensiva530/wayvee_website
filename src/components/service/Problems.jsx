import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import Cards from './Cards'
import styles from './Problems.module.css'

/* items: see Cards. note: a line above the button */
export default function Problems({ title: [first, second], items, note, action }) {
  return (
    <section className={styles.problems} aria-labelledby="problems-title">
      <div className="page-container">
        <SectionTitle
          id="problems-title"
          label="Sound familiar?"
          first={first}
          second={second}
          centred
        />
        <Cards items={items} />
        {note && (
          <p className={styles.note} data-fade="up">
            {note}
          </p>
        )}
        <div className={styles.action} data-fade="up">
          <PillLink to={CONSULTATION}>{action}</PillLink>
        </div>
      </div>
    </section>
  )
}
