import developer from '@/assets/images/odoo/developer.webp'
import payment from '@/assets/images/odoo/payment.webp'
import server from '@/assets/images/odoo/server.webp'
import SectionTitle from '@/components/ui/SectionTitle'
import styles from './Services.module.css'

const SERVICES = [
  {
    name: 'End-to-End Odoo ERP Development',
    text: 'Build an Odoo ERP solution around the way your business operates.',
    points: [
      'Bespoke Odoo ERP customization',
      'Custom module creation',
      'Configuration of standard modules',
      'Workflow adaptation',
      'Technical maintenance & support',
      'Support across versions incl. v19 & v20',
    ],
    photo: developer,
  },
  {
    name: 'Odoo ERP Migration & Upgrades',
    text: 'Move to newer versions with a structured approach to code and data.',
    points: [
      'Version upgrade planning',
      'Custom code migration',
      'Data migration & validation',
      'Compatibility assessment',
      'Testing & issue resolution',
      'Minimal downtime, post-migration support',
    ],
    photo: server,
  },
  {
    name: 'API & Third-Party Integrations',
    text: 'Connect Odoo ERP with the apps and services you already use.',
    points: [
      'API development & integration',
      'Third-party software connectivity',
      'Payment gateway integrations',
      'eCommerce platform integrations',
      'Data exchange between systems',
      'Integration testing & support',
    ],
    photo: payment,
  },
]

/* Same format as the services on the home page: photo and words change sides, a line joins them. */
export default function Services() {
  return (
    <section className={styles.services} aria-labelledby="services-title">
      <div className="page-container">
        <SectionTitle
          id="services-title"
          label="Our Odoo services"
          first="All your business apps."
          second="One integrated platform."
          centred
        />
        <p className={styles.intro} data-fade="up">
          We build, migrate and connect Odoo ERP so it fits the way your business already works, not the other way round.
        </p>
        {SERVICES.map(({ name, text, points, photo }, index) => (
          <article key={name} className={styles.row}>
            <div className={styles.photo} data-open="sides">
              <img src={photo} alt="" />
            </div>
            <div className={styles.words} data-fade={index % 2 ? 'left' : 'right'} data-delay="0.3">
              <h3>{name}</h3>
              <p>{text}</p>
              <ul>
                {points.map((point) => (
                  <li key={point}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            {index < SERVICES.length - 1 && (
              <svg className={styles.line} viewBox="0 0 500 150" preserveAspectRatio="none" aria-hidden="true">
                <path data-draw pathLength="1" d="M4 0C4 110 496 40 496 150" />
              </svg>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
