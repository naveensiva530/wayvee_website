import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { APPS, ENTERPRISE_APPS } from './apps'
import styles from './Editions.module.css'

/* Icon paths are drawn on a 24 x 24 grid. */
const COMMUNITY = [
  { text: 'Open Source & Free to Use', icon: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.7-1.5M12 15v2' },
  {
    text: 'Ideal for Startups & Small Businesses',
    icon: 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5',
  },
  { text: 'Core Business Applications', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  {
    text: 'Highly Customizable',
    icon: 'M3 7h9M18 7h3M3 17h3M12 17h9M15 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6M9 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  },
  {
    text: 'Cost-Effective Implementation',
    icon: 'M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12M16.5 13.5h.01',
  },
]

const ENTERPRISE = [
  { text: 'All Community Features', icon: 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5' },
  {
    text: 'Advanced Features & Apps',
    icon: 'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.1L6.4 20l1.3-6.2L3 9.5l6.3-.7z',
  },
  { text: 'Studio (Low\u2011code Customization)', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14' },
  {
    text: 'Official Support & Regular Updates',
    icon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3zM20 19c0 2-3 2.5-6 2.5',
  },
  {
    text: 'Enhanced Security & Scalability',
    icon: 'M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6zM8.5 12l2.5 2.5 4.5-5',
  },
]

/* The tiles in the moving wall, one list per column. Enterprise has the same apps plus its own. */
const APP_COLUMNS = [APPS.slice(0, 3), APPS.slice(3, 6), APPS.slice(6, 9)]
const [STUDIO, HELPDESK, DOCUMENTS, SIGN] = ENTERPRISE_APPS
const EXTRA_COLUMNS = [[STUDIO], [HELPDESK, DOCUMENTS], [SIGN]]

const EDITIONS = [
  { id: 'community', label: 'Community', features: COMMUNITY, columns: APP_COLUMNS },
  {
    id: 'enterprise',
    label: 'Enterprise',
    features: ENTERPRISE,
    columns: APP_COLUMNS.map((apps, index) => [...EXTRA_COLUMNS[index], ...apps]),
  },
]

/* Each column repeats its tiles, so it can loop without a visible jump. */
const COPIES = [0, 1, 2, 3]

function Icon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  )
}

function AppWall({ columns }) {
  return (
    <div className={styles.wall} aria-hidden="true">
      {columns.map((tiles) => (
        <div key={tiles[0].name} className={styles.column}>
          {COPIES.flatMap((copy) =>
            tiles.map(({ name, icon }) => (
              <span key={`${name}-${copy}`} className={styles.tile}>
                <img src={icon} alt="" />
                {name}
              </span>
            )),
          )}
        </div>
      ))}
    </div>
  )
}

/* Two panels side by side: the open one is wide, the other waits as a narrow strip.
   On small screens both are open, one below the other. */
export default function Editions() {
  const [open, setOpen] = useState('community')
  const nameRefs = useRef({})

  const handleOpen = (id) => {
    flushSync(() => setOpen(id))
    /* The button that was pressed is gone now, so move the focus into the open panel. */
    nameRefs.current[id].focus({ preventScroll: true })
  }

  return (
    <div className={`page-container ${styles.editions}`}>
      <div className={styles.pair}>
        {EDITIONS.map(({ id, label, features, columns }) => (
          <article key={id} className={`${styles.edition} ${styles[id]} ${open === id ? styles.open : ''}`}>
            <div className={styles.content}>
              <div className={styles.details}>
                <h3
                  ref={(node) => {
                    nameRefs.current[id] = node
                  }}
                  tabIndex={-1}
                  className={styles.name}
                >
                  Odoo <span>{label}</span>
                </h3>
                <ul className={styles.features}>
                  {features.map(({ text, icon }) => (
                    <li key={text}>
                      <Icon path={icon} />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
              <AppWall columns={columns} />
            </div>
            <button type="button" className={styles.opener} onClick={() => handleOpen(id)}>
              <span className={styles.openerName}>Odoo {label}</span>
              <span className={styles.plus}>
                <Icon path="M12 5v14M5 12h14" />
              </span>
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}
