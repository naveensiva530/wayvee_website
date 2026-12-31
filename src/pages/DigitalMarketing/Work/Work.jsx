import noquTam from '@/assets/images/marketing/noqu-tam.webp'
import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import styles from './Work.module.css'

const DONE = [
  'Ran lead generation campaigns on Meta and Google',
  'Built a landing page that opens with the product video and leads to a demo form',
  'Audited their social media and planned a 30-day content calendar',
  'Studied their competitors and created a full set of branded ad designs',
]

/* One client's project: the result in large numbers, then what was needed and done. */
export default function Work() {
  return (
    <section id="our-work" className={styles.work} aria-labelledby="work-title">
      <div className="page-container">
        <SectionTitle
          id="work-title"
          label="Our work"
          first="NoQu TAM: 3,000+ qualified leads"
          second="across 20+ campaigns"
          centred
          onDark
        />
        <div className={styles.inner}>
          <div className={styles.photo} data-open="sides">
            <img loading="lazy"
              src={noquTam}
              alt="NoQu TAM, time and attendance management: face recognition, QR scan, RFID card, fingerprint device and video feed"
            />
          </div>
          <div className={styles.words}>
            <p data-fade="up">
              <strong>NoQu TAM</strong> is an attendance and workforce management platform based in Chennai.
            </p>
            <h3 data-fade="up">What they needed</h3>
            <p data-fade="up">A steady flow of business enquiries for their product.</p>
            <h3 data-fade="up">What we did</h3>
            <ul>
              {DONE.map((item) => (
                <li key={item} data-fade="up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.result} data-fade="up">
          <h3>Result</h3>
          <p>
            <strong>20+</strong> campaigns
          </p>
          <p>
            <strong>3,000+</strong> qualified business leads
          </p>
          <PillLink to={CONSULTATION} light>
            Get a plan for your business
          </PillLink>
        </div>
      </div>
    </section>
  )
}
