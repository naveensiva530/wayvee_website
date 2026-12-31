import SectionTitle from '@/components/ui/SectionTitle'
import useTurns from '@/hooks/useTurns'
import { COUNTRIES } from './countries'
import Globe from './Globe'
import styles from './Value.module.css'

const LEFT = COUNTRIES.length / 2

/* The globe goes from country to country by itself until the visitor points at one. */
export default function Value() {
  const { ref, active, setActive, hold } = useTurns(COUNTRIES.length)

  const list = (from, to) => (
    <ul>
      {COUNTRIES.slice(from, to).map(({ name, city, flag }, offset) => {
        const index = from + offset
        return (
          <li key={name}>
            <button
              type="button"
              aria-pressed={index === active}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              <img loading="lazy" src={flag} alt="" width="42" height="28" />
              <span>
                <strong>{name}</strong>
                {city}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )

  return (
    <section className={styles.value} aria-labelledby="value-title">
      <div className="page-container">
        <SectionTitle id="value-title" label="Around the world" first="Value we" second="delivered" centred onDark />
        <p className={styles.intro} data-fade="up">
          We have implemented, customized and supported Odoo ERP for businesses in {COUNTRIES.length} countries, across time
          zones, currencies and local requirements.
        </p>
        <div ref={ref} className={styles.world} {...hold}>
          <Globe country={COUNTRIES[active]} />
          {list(0, LEFT)}
          {list(LEFT)}
        </div>
      </div>
    </section>
  )
}
