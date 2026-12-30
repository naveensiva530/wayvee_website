import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import logo from '@/assets/logo/wayvee-logo.png'
import { NAV_LINKS, PATHS } from '@/constants/navigation'
import styles from './Header.module.css'

export default function Header() {
  // Small screens only: the links sit in a menu that opens from a button.
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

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
          <img src={logo} alt="Wayvee home" width="323" height="240" />
        </Link>

        <nav
          id="main-menu"
          className={`${styles.nav} ${open ? styles.open : ''}`}
          aria-label="Main"
        >
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink key={to} to={to} onClick={close}>
              {label}
            </NavLink>
          ))}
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
