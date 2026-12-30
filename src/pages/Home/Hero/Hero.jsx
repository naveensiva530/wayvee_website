import ButtonLink from '@/components/ui/ButtonLink'
import { PATHS } from '@/constants/navigation'
import HeroScene from './HeroScene'
import styles from './Hero.module.css'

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

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content} data-leave="fade">
          <h1 className={styles.title}>
            <span className={styles.line}>Building Digital Solutions</span>{' '}
            <span className={`${styles.line} ${styles.highlight}`}>for a Smarter Future</span>
          </h1>
          <div className={styles.actions}>
            <ButtonLink to={PATHS.products} variant="light" icon={<OpenIcon />}>
              Explore Our Products
            </ButtonLink>
            <ButtonLink to={PATHS.contact} variant="outline">
              Book a Consultation
            </ButtonLink>
          </div>
        </div>
        <div className={styles.scene} data-leave="near">
          <HeroScene />
        </div>
      </div>
    </section>
  )
}
