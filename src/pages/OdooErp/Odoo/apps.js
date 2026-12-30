import accounting from '@/assets/icons/odoo/account_accountant.svg'
import crm from '@/assets/icons/odoo/crm.svg'
import documents from '@/assets/icons/odoo/documents.svg'
import helpdesk from '@/assets/icons/odoo/helpdesk.svg'
import events from '@/assets/icons/odoo/event.svg'
import employees from '@/assets/icons/odoo/hr.svg'
import inventory from '@/assets/icons/odoo/stock.svg'
import marketing from '@/assets/icons/odoo/mass_mailing.svg'
import manufacturing from '@/assets/icons/odoo/mrp.svg'
import pointOfSale from '@/assets/icons/odoo/point_of_sale.svg'
import project from '@/assets/icons/odoo/project.svg'
import purchase from '@/assets/icons/odoo/purchase.svg'
import sales from '@/assets/icons/odoo/sale_management.svg'
import sign from '@/assets/icons/odoo/sign.svg'
import studio from '@/assets/icons/odoo/web_studio.svg'
import website from '@/assets/icons/odoo/website.svg'

export const APPS = [
  { name: 'CRM', icon: crm },
  { name: 'Sales', icon: sales },
  { name: 'Website', icon: website },
  { name: 'Purchase', icon: purchase },
  { name: 'Inventory', icon: inventory },
  { name: 'Project', icon: project },
  { name: 'Manufacturing', icon: manufacturing },
  { name: 'Point of Sale', icon: pointOfSale },
  { name: 'Employees', icon: employees },
]

/* Apps that only come with Odoo Enterprise. */
export const ENTERPRISE_APPS = [
  { name: 'Studio', icon: studio },
  { name: 'Helpdesk', icon: helpdesk },
  { name: 'Documents', icon: documents },
  { name: 'Sign', icon: sign },
]

/* The apps on the turning wheel at the top of the page. */
export const WHEEL_APPS = [
  ...APPS,
  { name: 'Accounting', icon: accounting },
  { name: 'Email Marketing', icon: marketing },
  { name: 'Events', icon: events },
  ...ENTERPRISE_APPS,
]
