import { NavLink } from 'react-router'
import ButtonLink from '@/components/ui/ButtonLink'
import { SERVICES } from '@/constants/services'
import StageScene from './StageScene'
import styles from './StageHero.module.css'

function OpenIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 5H6a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-4" />
      <path d="M15 3h6v6M21 3 11 13" />
    </svg>
  )
}

/* The opening of every page. Everything except the words and the
   people is the same on all of them: change it here and it changes on every page.
   title: two lines. actions: two of { to, label }. picture: see StageScene.
   services: shows the four services in a row on the white floor (only on the page of all services). */
export default function StageHero({ title: [first, second], actions: [main, other], picture, services }) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content} data-leave="fade">
          <h1 className={styles.title}>
            <span className={styles.line}>{first}</span>{' '}
            <span className={`${styles.line} ${styles.highlight}`}>{second}</span>
          </h1>
          <div className={styles.actions}>
            <ButtonLink to={main.to} variant="light" icon={<OpenIcon />}>
              {main.label}
            </ButtonLink>
            <ButtonLink to={other.to} variant="outline">
              {other.label}
            </ButtonLink>
          </div>
        </div>
        <div className={styles.scene} data-leave="near">
          <StageScene picture={picture} />
        </div>
        {services && (
          <nav className={styles.services} aria-label="Services">
            <ul>
              {SERVICES.map(({ id, short, icon, to }) => (
                <li key={id}>
                  <NavLink to={to}>
                    <img src={icon} alt="" width="48" height="48" />
                    {short}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  )
}
