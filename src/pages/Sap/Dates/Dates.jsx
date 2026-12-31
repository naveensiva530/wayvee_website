import laptop from '@/assets/images/marketing/page.webp'
import oldComputer from '@/assets/images/odoo/old-computer.webp'
import newScreen from '@/assets/images/sap/new-screen.webp'
import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import Clock from './Clock'
import styles from './Dates.module.css'

/* Source of the dates: SAP's maintenance strategy on support.sap.com, checked in December 2026. */
const VERSIONS = [
  {
    name: 'SAP ECC 6.0, enhancement packages 0 to 5',
    text: 'Standard support ended on 31 December 2025.',
    photo: oldComputer,
  },
  {
    name: 'SAP ECC 6.0, enhancement packages 6 to 8',
    text: 'Standard support until the end of 2027. Extended support until the end of 2030, at extra cost.',
    photo: laptop,
    counted: true,
  },
  {
    name: 'SAP S/4HANA',
    text: 'SAP has committed to support it until at least the end of 2040.',
    photo: newScreen,
  },
]

/* The end of 31 December 2027. */
const END = new Date(2028, 0, 1)

/* A clock that counts down to the end of ECC support, then all versions side by side.
   The one the clock belongs to stands on white. */
export default function Dates() {
  return (
    <section className={styles.dates} aria-labelledby="dates-title">
      <div className="page-container">
        <SectionTitle
          id="dates-title"
          label="Using SAP ECC today?"
          first="Standard support for ECC"
          second="ends in 2027"
          centred
          onDark
        />
        <p className={styles.intro} data-fade="up">
          See how long SAP supports the version you have. Moving to S/4HANA takes planning, so start before the date gets
          close.
        </p>
        <Clock end={END} label="Countdown to 31 December 2027, the end of standard support for SAP ECC" />
        <ul className={styles.versions}>
          {VERSIONS.map(({ name, text, photo, counted }, index) => (
            <li key={name} className={counted ? styles.counted : undefined}>
              <div className={styles.photo} data-grow data-delay={index * 0.6}>
                <img loading="lazy" src={photo} alt="" />
              </div>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <div className={styles.action} data-fade="up">
          <PillLink to={CONSULTATION} light>
            Plan my move to S/4HANA
          </PillLink>
        </div>
      </div>
    </section>
  )
}
