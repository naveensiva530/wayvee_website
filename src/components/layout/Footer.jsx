import { Link } from 'react-router'
import logo from '@/assets/logo/wayvee-logo.png'
import { CONTACT } from '@/constants/contact'
import { NAV_LINKS, PATHS } from '@/constants/navigation'
import { SERVICES } from '@/constants/services'
import FooterTitle from './FooterTitle'
import styles from './Footer.module.css'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <div className={styles.hold} data-hold>
      <footer className={styles.footer}>
        <FooterTitle id="start-title" className={styles.start}>
          Want to Start?
        </FooterTitle>
        <div className={styles.body}>
          <div className={styles.ruler} aria-hidden="true" />
          <div className={styles.lines} aria-hidden="true" />
          <div className={`page-container ${styles.inner}`}>
            <div className={styles.columns}>
              <Link to={PATHS.home} className={styles.badge}>
                <img src={logo} alt="Wayvee home" width="323" height="240" />
                <svg viewBox="0 0 270 270" aria-hidden="true">
                  <path id="footer-ring" d="M135 135m-113 0a113 113 0 1 1 226 0a113 113 0 1 1-226 0" fill="none" />
                  <text textLength="700" lengthAdjust="spacing">
                    <textPath href="#footer-ring">Digital solutions for a smarter future ✦ </textPath>
                  </text>
                </svg>
              </Link>
              <div className={styles.contact}>
                <h2>Contact us</h2>
                {CONTACT.phone && <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>{CONTACT.phone}</a>}
                {CONTACT.email ? (
                  <a href={`mailto:${CONTACT.email}`} className={styles.large}>
                    {CONTACT.email}
                  </a>
                ) : (
                  <Link to={PATHS.contact} className={styles.large}>
                    Write to us
                  </Link>
                )}
              </div>
              <nav className={styles.services} aria-labelledby="footer-services">
                <h2 id="footer-services">Services</h2>
                {SERVICES.map(({ id, name, to }) => (
                  <Link key={id} to={to ?? `${PATHS.home}#${id}`}>
                    {name}
                  </Link>
                ))}
              </nav>
              <nav className={styles.menu} aria-label="Footer">
                {NAV_LINKS.map(({ label, to }) => (
                  <Link key={to} to={to}>
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className={styles.offer}>
              <h2>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7v5l-2 3v1h18v-1l-2-3V9a7 7 0 0 0-7-7zM9.500 20a2.500 2.500 0 0 0 5 0z" />
                </svg>
                Let’s talk
              </h2>
              <p>Tell us one problem from your working day.</p>
              <Link to={PATHS.contact} className={styles.field}>
                What slows you down?
                <span>Contact</span>
              </Link>
            </div>

            <p className={styles.legal}>© {currentYear} WayVee Private Limited</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
