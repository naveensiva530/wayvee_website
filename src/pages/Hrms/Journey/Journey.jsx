import SectionTitle from '@/components/ui/SectionTitle'
import useTurns from '@/hooks/useTurns'
import { STAGES } from '../content'
import styles from './Journey.module.css'

/* Six stages of one employee. The photo changes by itself until the visitor points at a stage. */
export default function Journey() {
  const { ref, active, setActive, hold } = useTurns(STAGES.length)

  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className="page-container">
        <SectionTitle
          id="journey-title"
          label="One employee, one record"
          first="From the first interview"
          second="to the last day"
          centred
          onDark
        />
        <div ref={ref} className={styles.way} {...hold}>
          <div className={styles.photos} data-open="sides" aria-hidden="true">
            <div>
              {STAGES.map(([name, , , photo], index) => (
                <img loading="lazy" key={name} src={photo} alt="" className={index === active ? styles.shown : ''} />
              ))}
            </div>
          </div>
          <ol>
            {STAGES.map(([name, text, icon], index) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={index === active}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.icon}>
                    <img loading="lazy" src={icon} alt="" width="48" height="48" />
                  </span>
                  <span>
                    <strong>{name}</strong>
                    {text}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
