import partner from '@/assets/images/odoo/partner.webp'
import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import { odooIcon } from '../icons'
import styles from './WhyOdoo.module.css'

const REASONS = [
  ['Experienced Odoo ERP experts', 'knowledge'],
  ['Community & Enterprise expertise', 'website'],
  ['Industry-specific solutions', 'mrp'],
  ['Custom development & integrations', 'web_studio'],
  ['End-to-end implementation', 'project'],
  ['Data security & best practices', 'sign'],
  ['Dedicated support & maintenance', 'helpdesk'],
  ['On-time delivery, ROI driven', 'timesheet_grid'],
]

export default function WhyOdoo() {
  return (
    <section className={styles.why} aria-labelledby="why-title">
      <div className={`page-container ${styles.inner}`}>
        <div className={styles.photo} data-open="sides">
          <img src={partner} alt="" />
        </div>
        <div className={styles.words}>
          <SectionTitle
            id="why-title"
            label="Why choose Wayvee"
            first="A long-term Odoo ERP partner,"
            second="not just a vendor"
          />
          <ul>
            {REASONS.map(([name, icon], index) => (
              <li key={name} data-fade="up" data-delay={(index % 2) * 0.3}>
                <img src={odooIcon(icon)} alt="" width="50" height="50" />
                {name}
              </li>
            ))}
          </ul>
          <div data-fade="up">
            <PillLink to={CONSULTATION}>Get Free Consultation</PillLink>
          </div>
        </div>
      </div>
    </section>
  )
}
