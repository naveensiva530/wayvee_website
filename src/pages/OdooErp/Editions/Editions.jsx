import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import { odooIcon } from '../icons'
import styles from './Editions.module.css'

/* Topic, icon, Community, Enterprise */
const ROWS = [
  ['Licensing', 'sign', 'Free, open-source (LGPLv3)', 'Paid per-user subscription'],
  [
    'Core Operations',
    'sale_management',
    'CRM, Sales, Purchase, Inventory, Basic MRP, Invoicing',
    'Everything in Community plus Barcode, Shop Floor, Quality, PLM, Helpdesk, Field Service, and Subscriptions',
  ],
  [
    'Accounting & Docs',
    'account_accountant',
    'Invoicing, payments, and community/localization add-ons',
    'Full Accounting, bank sync, OCR bill digitization, Payroll, Sign, Documents, and Spreadsheet (BI)',
  ],
  [
    'Customization',
    'web_studio',
    'Custom code and OCA add-ons',
    'Custom code plus Odoo Studio (no-code screens, fields, and reports)',
  ],
  ['Access & Mobility', 'website', 'Desktop web browser', 'Web browser plus official iOS and Android mobile apps'],
  ['Hosting', 'base', 'Self-hosted or managed cloud server', 'Odoo Online, Odoo.sh, or self-hosted'],
  [
    'Support & Upgrades',
    'helpdesk',
    'Maintained by your implementation partner and community tools',
    'Official Odoo functional support, bug fixes, and assisted version upgrades',
  ],
]

export default function Editions() {
  return (
    <section className={styles.editions} aria-labelledby="editions-title">
      <div className="page-container">
        <SectionTitle
          id="editions-title"
          label="Not sure which edition?"
          first="We work with both Odoo"
          second="Community & Enterprise"
          centred
        />
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Compare</th>
              <th scope="col">Odoo Community</th>
              <th scope="col">Odoo Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([topic, icon, community, enterprise]) => (
              <tr key={topic} data-fade="up">
                <th scope="row">
                  <span>
                    <img src={odooIcon(icon)} alt="" width="50" height="50" />
                    {topic}
                  </span>
                </th>
                <td data-edition="Community">{community}</td>
                <td data-edition="Enterprise">{enterprise}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={styles.ask} data-fade="up">
          <p>We'll recommend the right edition for your size and budget.</p>
          <PillLink to={CONSULTATION}>Ask Our Odoo ERP Expert</PillLink>
        </div>
      </div>
    </section>
  )
}
