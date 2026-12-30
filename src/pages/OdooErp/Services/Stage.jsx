import accounting from '@/assets/icons/odoo/account.svg'
import customModule from '@/assets/icons/odoo/base.svg'
import payment from '@/assets/icons/odoo/payment.svg'
import shop from '@/assets/icons/odoo/website_sale.svg'
import { APPS } from '../Odoo/apps'
import styles from './Stage.module.css'

/* Eight Odoo apps with a custom module in the middle of the 3 x 3 grid. */
const CUSTOM = { name: 'Custom module', icon: customModule }
const TILES = [...APPS.slice(0, 4), CUSTOM, ...APPS.slice(4, 8)]

/* Where the 3 x 3 grid sits in each scene: its centre, the distance between
   tiles and the tile size. Positions are % of the stage width. */
const SCENES = {
  loose: { x: 50, y: 50, step: 52, scale: 0.7 },
  development: { x: 50, y: 50, step: 26, scale: 1 },
  oldVersion: { x: 22.5, y: 77.5, step: 10.8, scale: 0.42 },
  migration: { x: 68, y: 32, step: 16.4, scale: 0.64 },
  integration: { x: 50, y: 50, step: 11.4, scale: 0.44 },
}

/* The systems around Odoo, and the cable from each one to the middle. */
const SYSTEMS = [
  { name: 'Payment gateway', icon: payment, x: 17, y: 17, cable: 'M17 28V38Q17 42 21 42H32' },
  { name: 'eCommerce', icon: shop, x: 83, y: 17, cable: 'M83 28V38Q83 42 79 42H68' },
  { name: 'Business systems', icon: accounting, x: 83, y: 83, cable: 'M83 72V62Q83 58 79 58H68' },
  { name: 'API', x: 17, y: 83, cable: 'M17 72V62Q17 58 21 58H32' },
]

/* The same app tiles act out every service: they build up into one solution,
   move to a newer version, then connect with other systems. */
export default function Stage({ scene }) {
  const { x, y, step, scale } = SCENES[scene]

  return (
    <div className={styles.stage} data-scene={scene} aria-hidden="true">
      <div className={styles.scene}>
        <span className={`${styles.frame} ${styles.oldFrame}`} />
        <span className={`${styles.frame} ${styles.newFrame}`} />
        <span className={`${styles.version} ${styles.oldLabel}`}>Old version</span>
        <span className={`${styles.version} ${styles.newLabel}`}>New version</span>

        <span className={styles.hub} />
        <svg className={styles.cables} viewBox="0 0 100 100" fill="none">
          {SYSTEMS.map(({ name, cable }) => (
            <path key={name} className={styles.cable} d={cable} pathLength="1" />
          ))}
          {SYSTEMS.map(({ name, cable }) => (
            <path key={name} className={styles.signal} d={cable} pathLength="1" />
          ))}
        </svg>
        {SYSTEMS.map(({ name, icon, x: left, y: top }, index) => (
          <span
            key={name}
            className={`${styles.tile} ${styles.system}`}
            style={{ '--x': left, '--y': top, '--index': index }}
          >
            {icon ? (
              <img src={icon} alt="" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16" />
              </svg>
            )}
            <span className={styles.name}>{name}</span>
          </span>
        ))}

        {TILES.map(({ name, icon }, index) => (
          <span
            key={name}
            className={`${styles.tile} ${styles.app} ${name === CUSTOM.name ? styles.custom : ''}`}
            style={{
              '--x': x + ((index % 3) - 1) * step,
              '--y': y + (Math.floor(index / 3) - 1) * step,
              '--scale': scale,
              '--index': index,
            }}
          >
            <img src={icon} alt="" />
            <span className={styles.name}>{name}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
