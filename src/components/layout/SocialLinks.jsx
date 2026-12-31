import { SOCIAL } from '@/constants/contact'
import styles from './SocialLinks.module.css'

const ICONS = {
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.200" />
      <circle cx="17.200" cy="6.800" r="0.700" fill="currentColor" strokeWidth="1" />
    </g>
  ),
  Facebook: <path d="M13.600 22v-8.600h2.900l.5-3.500h-3.400V7.700c0-1 .4-1.800 1.900-1.800H17V2.800A19 19 0 0 0 14.700 2.600c-2.700 0-4.500 1.600-4.500 4.600v2.700H7.200v3.500h3V22z" />,
  YouTube: (
    <path
      fillRule="evenodd"
      d="M4.500 5.200C7 4.700 17 4.700 19.500 5.200c1.400.3 2.200 1.200 2.400 2.500.4 2.800.4 5.800 0 8.600-.2 1.300-1 2.200-2.400 2.500-2.500.5-12.500.5-15 0-1.400-.3-2.200-1.200-2.400-2.500-.4-2.800-.4-5.800 0-8.600.2-1.300 1-2.200 2.400-2.500zM10 8.500v7l6-3.500z"
    />
  ),
}

/* Round icons. Without an address in constants/contact.js an icon is shown but leads nowhere. */
export default function SocialLinks() {
  return (
    <ul className={styles.social}>
      {SOCIAL.map(({ name, url }) => {
        const icon = (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {ICONS[name]}
          </svg>
        )
        return (
          <li key={name}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Wayvee on ${name}`}>
                {icon}
              </a>
            ) : (
              <span role="img" aria-label={name}>
                {icon}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
