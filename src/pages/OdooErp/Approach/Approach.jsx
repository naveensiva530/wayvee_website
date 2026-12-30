import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import { odooIcon } from '../icons'
import styles from './Approach.module.css'

const STEPS = [
  ['Discover', 'Understand your processes and goals', 'crm'],
  ['Plan', 'Modules, edition, scope and timeline', 'planning'],
  ['Build', 'Configure, customize and integrate', 'web_studio'],
  ['Launch', 'Data migration, testing and go-live', 'project'],
  ['Support', 'Dedicated maintenance after go-live', 'helpdesk'],
]

/* Five steps on one line that draws itself with the scroll; words above and below in turns. */
export default function Approach() {
  return (
    <section className={styles.approach} aria-labelledby="approach-title">
      <div className="page-container">
        <SectionTitle
          id="approach-title"
          label="How we work"
          first="Our implementation"
          second="approach"
          centred
          onDark
        />
        <div className={styles.way}>
          <svg viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true">
            <path data-draw pathLength="1" d="M0 1H100" />
          </svg>
          <ol>
            {STEPS.map(([name, text, icon], index) => (
              <li key={name}>
                <span className={styles.icon} data-pop data-end="bottom 12%" data-delay={index * 0.4}>
                  <img src={odooIcon(icon)} alt="" width="50" height="50" />
                </span>
                <div className={styles.words} data-fade="up" data-delay={index * 0.4}>
                  <p className={styles.step}>Step {index + 1}</p>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.action} data-fade="up">
          <PillLink to={CONSULTATION} light>
            Start with a Free Discovery Call
          </PillLink>
        </div>
      </div>
    </section>
  )
}
