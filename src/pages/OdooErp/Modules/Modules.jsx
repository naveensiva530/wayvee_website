import PillLink from '@/components/ui/PillLink'
import SectionTitle from '@/components/ui/SectionTitle'
import { CONSULTATION } from '@/constants/navigation'
import { odooIcon } from '../icons'
import styles from './Modules.module.css'

/* Name on the page, technical name of the Odoo module */
const MODULES = [
  ['Accounting', 'account_accountant'],
  ['Knowledge', 'knowledge'],
  ['Sign', 'sign'],
  ['CRM', 'crm'],
  ['Studio', 'web_studio'],
  ['Subscriptions', 'sale_subscription'],
  ['AI', 'ai_app'],
  ['Point of Sale', 'point_of_sale'],
  ['Discuss', 'mail'],
  ['Documents', 'documents'],
  ['Project', 'project'],
  ['Timesheets', 'timesheet_grid'],
  ['Invoicing', 'account'],
  ['Planning', 'planning'],
  ['Helpdesk', 'helpdesk'],
  ['eCommerce', 'website_sale'],
  ['Website', 'website'],
  ['Email Marketing', 'mass_mailing'],
  ['Purchase', 'purchase'],
  ['Inventory', 'stock'],
  ['Manufacturing', 'mrp'],
  ['Sales', 'sale_management'],
  ['HR', 'hr'],
  ['Dashboard', 'spreadsheet_dashboard'],
]

export default function Modules() {
  return (
    <section className={styles.modules} aria-labelledby="modules-title">
      <div className="page-container">
        <SectionTitle id="modules-title" label="Odoo modules" first="Odoo ERP modules" second="we implement" centred />
        <ul className={styles.grid}>
          {MODULES.map(([name, icon], index) => (
            <li key={name}>
              <span data-pop data-end="bottom 12%" data-delay={(index % 6) * 0.25}>
                <img src={odooIcon(icon)} alt="" width="50" height="50" />
              </span>
              {name}
            </li>
          ))}
        </ul>
        <div className={styles.more} data-fade="up">
          <p>Need another app?</p>
          <PillLink to={CONSULTATION}>Ask us</PillLink>
        </div>
      </div>
    </section>
  )
}
