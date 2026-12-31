import { useRef, useState } from 'react'
import { Link } from 'react-router'
import logo from '@/assets/logo/wayvee-logo.png'
import { CONTACT, PHONE_DIGITS } from '@/constants/contact'
import { NAV_LINKS, PATHS } from '@/constants/navigation'
import { SERVICES } from '@/constants/services'
import useResting from '@/hooks/useResting'
import sendEnquiry from '@/utils/sendEnquiry'
import FooterTitle from './FooterTitle'
import SocialLinks from './SocialLinks'
import styles from './Footer.module.css'

const currentYear = new Date().getFullYear()

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17L17 7M8.500 7H17v8.500" />
    </svg>
  )
}

export default function Footer() {
  /* '', 'sending', 'sent', 'test' or 'failed' */
  const [state, setState] = useState('')
  const ref = useRef(null)
  useResting(ref)

  const send = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setState('sending')
    try {
      const result = await sendEnquiry({ Request: 'Please contact me.', ...Object.fromEntries(new FormData(form)) })
      form.reset()
      setState(result)
    } catch {
      setState('failed')
    }
  }

  return (
    <div ref={ref} className={styles.hold} data-hold>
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
                <img src={logo} alt="Wayvee home" width="400" height="296" />
                <svg viewBox="0 0 270 270" aria-hidden="true">
                  <path id="footer-ring" d="M135 135m-113 0a113 113 0 1 1 226 0a113 113 0 1 1-226 0" fill="none" />
                  <text textLength="700" lengthAdjust="spacing">
                    <textPath href="#footer-ring">WayVee Private Limited ✦ Digital Solutions ✦ </textPath>
                  </text>
                </svg>
              </Link>
              <div className={styles.contact}>
                <h2>Contact us</h2>
                <a href={`tel:+${PHONE_DIGITS}`}>{CONTACT.phone}</a>
                <a href={`mailto:${CONTACT.email}`} className={styles.large}>
                  {CONTACT.email}
                </a>
                <SocialLinks />
              </div>
              <nav className={styles.services} aria-labelledby="footer-services">
                <h2 id="footer-services">Services</h2>
                {SERVICES.map(({ id, name, to }) => (
                  <Link key={id} to={to ?? `${PATHS.home}#${id}`}>
                    <span>{name}</span>
                    <Arrow />
                  </Link>
                ))}
              </nav>
              <nav className={styles.menu} aria-label="Footer">
                {NAV_LINKS.map(({ label, to }) => (
                  <Link key={to} to={to}>
                    <span>{label}</span>
                    <Arrow />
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
              <form className={styles.field} onSubmit={send}>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter your mail"
                  aria-label="Enter your mail"
                  autoComplete="email"
                  required
                  enterKeyHint="next"
                />
                <button type="submit" disabled={state === 'sending'}>
                  Contact
                </button>
              </form>
              <p className={styles.answer} role="status">
                {state === 'sent' && 'Thank you. We will write to you soon.'}
                {state === 'test' && 'Test only: nothing is sent from localhost.'}
                {state === 'failed' && `Not sent. Please write to ${CONTACT.email}.`}
              </p>
            </div>

            <p className={styles.legal}>
              © {currentYear} WayVee Private Limited
              <Link to={PATHS.privacy}>Privacy policy</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
