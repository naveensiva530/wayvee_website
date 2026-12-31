import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import logo from '@/assets/logo/wayvee-logo.png'
import { NAV_LINKS, PATHS } from '@/constants/navigation'
import { SERVICES } from '@/constants/services'
import styles from './Header.module.css'

export default function Header() {
  // Small screens only: the links sit in a menu that opens from a button.
  const [open, setOpen] = useState(false)
  // Larger screens: the four services open below the link to all services.
  const [servicesOpen, setServicesOpen] = useState(false)
  const close = () => {
    setOpen(false)
    setServicesOpen(false)
  }
  // After a choice among them they stay closed until the mouse or the focus has left.
  const chosen = useRef(false)
  const choose = () => {
    chosen.current = true
    close()
  }

  const showServices = () => !chosen.current && setServicesOpen(true)
  const hideServices = () => {
    chosen.current = false
    setServicesOpen(false)
  }

  // Away from the top the separate pieces move together into one bar.
  const [joined, setJoined] = useState(false)
  useEffect(() => {
    const check = () => setJoined(window.scrollY > 60)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  return (
    <header
      className={`${styles.header} ${joined ? styles.joined : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') close()
      }}
    >
      <div className={styles.inner}>
        <Link to={PATHS.home} className={styles.logo} onClick={close}>
          <img src={logo} alt="Wayvee home" width="400" height="296" />
        </Link>

        <nav
          id="main-menu"
          className={`${styles.nav} ${open ? styles.open : ''}`}
          aria-label="Main"
        >
          {NAV_LINKS.map(({ label, to }) => {
            const link = (
              <NavLink key={to} to={to} onClick={to === PATHS.services ? choose : close}>
                {label}
                {to === PATHS.services && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                )}
              </NavLink>
            )
            if (to !== PATHS.services) return link
            return (
              <div
                key={to}
                className={`${styles.group} ${servicesOpen ? styles.groupOpen : ''}`}
                onPointerEnter={(event) => event.pointerType === 'mouse' && showServices()}
                onPointerLeave={(event) => event.pointerType === 'mouse' && hideServices()}
                onFocus={showServices}
                onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && hideServices()}
              >
                {link}
                <ul>
                  {SERVICES.map((service) => (
                    <li key={service.id}>
                      <NavLink to={service.to} onClick={choose}>
                        <img src={service.icon} alt="" width="48" height="48" />
                        {service.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </nav>

        <Link to={PATHS.contact} className={styles.cta} onClick={close}>
          Book a Consultation
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
