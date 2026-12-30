import { useEffect, useRef, useState } from 'react'
import team from '@/assets/images/odoo/team.webp'
import SectionTitle from '@/components/ui/SectionTitle'
import { odooIcon } from '../icons'
import { COUNTRIES } from './countries'
import Globe from './Globe'
import styles from './Value.module.css'

const SECONDS = 3
const LEFT = COUNTRIES.length / 2

const BENEFITS = [
  ['Centralized operations', 'documents'],
  ['Improved efficiency & productivity', 'project'],
  ['Real-time insights & reporting', 'spreadsheet_dashboard'],
  ['Automated workflows', 'web_studio'],
  ['Better decision making', 'ai_app'],
  ['Reduced costs & errors', 'account_accountant'],
  ['Scalable for future growth', 'sale_management'],
  ['Enhanced customer satisfaction', 'helpdesk'],
]

/* The globe goes from country to country by itself until the visitor points at one. */
export default function Value() {
  const worldRef = useRef(null)
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const [resting, setResting] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setSeen(entries.at(-1).isIntersecting))
    observer.observe(worldRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!seen || resting || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setTimeout(() => setActive((active + 1) % COUNTRIES.length), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [active, seen, resting])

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
              <img src={flag} alt="" width="42" height="28" />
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
    <>
      <section className={styles.value} aria-labelledby="value-title">
        <div className="page-container">
          <SectionTitle id="value-title" label="Around the world" first="Value we" second="deliver" centred onDark />
          <p className={styles.intro} data-fade="up">
            We implement, customize and support Odoo ERP for businesses in {COUNTRIES.length} countries, across time
            zones, currencies and local requirements.
          </p>
          <div
            ref={worldRef}
            className={styles.world}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setResting(true)}
            onPointerLeave={() => setResting(false)}
            onFocus={() => setResting(true)}
            onBlur={() => setResting(false)}
          >
            <Globe country={COUNTRIES[active]} />
            {list(0, LEFT)}
            {list(LEFT)}
          </div>
        </div>
      </section>
      <section className={styles.benefits} aria-label="What you gain">
        <div className="page-container">
          <div className={styles.photo} data-open="sides">
            <img src={team} alt="Four colleagues looking at a plan together" />
          </div>
          <ul>
            {BENEFITS.map(([name, icon], index) => (
              <li key={name}>
                <span data-pop data-end="bottom 12%" data-delay={(index % 4) * 0.3}>
                  <img src={odooIcon(icon)} alt="" width="50" height="50" />
                </span>
                <h3 data-fade="up">{name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
