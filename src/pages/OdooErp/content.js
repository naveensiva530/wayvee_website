import developer from '@/assets/images/odoo/developer.webp'
import files from '@/assets/images/odoo/files.webp'
import manual from '@/assets/images/odoo/manual.webp'
import oldComputer from '@/assets/images/odoo/old-computer.webp'
import integrations from '@/assets/images/odoo/integrations.webp'
import report from '@/assets/images/odoo/report.webp'
import server from '@/assets/images/odoo/server.webp'
import { odooIcon } from '@/components/service/odooIcon'

export const POINTS = [
  'Odoo Community & Enterprise, v19 and v20 support',
  'Custom modules, workflow fit and third-party integrations',
  'Structured migration with data integrity protected',
  'Odoo ERP agentic AI integration',
]

export const FORM = {
  topic: 'Odoo ERP',
  services: ['Implementation', 'Customization', 'Migration & upgrades', 'Integrations', 'Support & maintenance'],
  size: ['Users', ['1 to 10', '11 to 50', '51 to 200', 'More than 200']],
}

export const PROBLEMS = [
  {
    name: 'Data in too many places',
    text: 'Sales, stock and accounts live in separate spreadsheets and apps that never agree.',
    photo: files,
  },
  {
    name: 'Manual, repeated work',
    text: 'Teams re-enter the same data, and errors creep into orders, invoices and payroll.',
    photo: manual,
  },
  {
    name: 'No real-time view',
    text: 'Decisions wait for month-end reports instead of live numbers.',
    photo: report,
  },
  {
    name: 'Stuck on an old Odoo ERP version',
    text: 'Upgrading feels risky because of custom code and years of data.',
    photo: oldComputer,
  },
]

export const SERVICES = [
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
    photo: integrations,
  },
]

export const MODULES = [
  ['Accounting', odooIcon('account_accountant')],
  ['Knowledge', odooIcon('knowledge')],
  ['Sign', odooIcon('sign')],
  ['CRM', odooIcon('crm')],
  ['Studio', odooIcon('web_studio')],
  ['Subscriptions', odooIcon('sale_subscription')],
  ['AI', odooIcon('ai_app')],
  ['Point of Sale', odooIcon('point_of_sale')],
  ['Discuss', odooIcon('mail')],
  ['Documents', odooIcon('documents')],
  ['Project', odooIcon('project')],
  ['Timesheets', odooIcon('timesheet_grid')],
  ['Invoicing', odooIcon('account')],
  ['Planning', odooIcon('planning')],
  ['Helpdesk', odooIcon('helpdesk')],
  ['eCommerce', odooIcon('website_sale')],
  ['Website', odooIcon('website')],
  ['Email Marketing', odooIcon('mass_mailing')],
  ['Purchase', odooIcon('purchase')],
  ['Inventory', odooIcon('stock')],
  ['Manufacturing', odooIcon('mrp')],
  ['Sales', odooIcon('sale_management')],
  ['HR', odooIcon('hr')],
  ['Dashboard', odooIcon('spreadsheet_dashboard')],
]

export const BENEFITS = [
  ['Centralized operations', odooIcon('documents')],
  ['Improved efficiency & productivity', odooIcon('project')],
  ['Real-time insights & reporting', odooIcon('spreadsheet_dashboard')],
  ['Automated workflows', odooIcon('web_studio')],
  ['Better decision making', odooIcon('ai_app')],
  ['Reduced costs & errors', odooIcon('account_accountant')],
  ['Scalable for future growth', odooIcon('sale_management')],
  ['Enhanced customer satisfaction', odooIcon('helpdesk')],
]

export const STEPS = [
  ['Discover', 'Understand your processes and goals', odooIcon('crm')],
  ['Plan', 'Modules, edition, scope and timeline', odooIcon('planning')],
  ['Build', 'Configure, customize and integrate', odooIcon('web_studio')],
  ['Launch', 'Data migration, testing and go-live', odooIcon('project')],
  ['Support', 'Dedicated maintenance after go-live', odooIcon('helpdesk')],
]

export const EDITIONS = [
  ['Licensing', odooIcon('sign'), 'Free, open-source (LGPLv3)', 'Paid per-user subscription'],
  [
    'Core Operations',
    odooIcon('sale_management'),
    'CRM, Sales, Purchase, Inventory, Basic MRP, Invoicing',
    'Everything in Community plus Barcode, Shop Floor, Quality, PLM, Helpdesk, Field Service, and Subscriptions',
  ],
  [
    'Accounting & Docs',
    odooIcon('account_accountant'),
    'Invoicing, payments, and community/localization add-ons',
    'Full Accounting, bank sync, OCR bill digitization, Payroll, Sign, Documents, and Spreadsheet (BI)',
  ],
  [
    'Customization',
    odooIcon('web_studio'),
    'Custom code and OCA add-ons',
    'Custom code plus Odoo Studio (no-code screens, fields, and reports)',
  ],
  ['Access & Mobility', odooIcon('website'), 'Desktop web browser', 'Web browser plus official iOS and Android mobile apps'],
  ['Hosting', odooIcon('base'), 'Self-hosted or managed cloud server', 'Odoo Online, Odoo.sh, or self-hosted'],
  [
    'Support & Upgrades',
    odooIcon('helpdesk'),
    'Maintained by your implementation partner and community tools',
    'Official Odoo functional support, bug fixes, and assisted version upgrades',
  ],
]

export const REASONS = [
  ['Experienced Odoo ERP experts', odooIcon('knowledge')],
  ['Community & Enterprise expertise', odooIcon('website')],
  ['Industry-specific solutions', odooIcon('mrp')],
  ['Custom development & integrations', odooIcon('web_studio')],
  ['End-to-end implementation', odooIcon('project')],
  ['Data security & best practices', odooIcon('sign')],
  ['Dedicated support & maintenance', odooIcon('helpdesk')],
  ['On-time delivery, ROI driven', odooIcon('timesheet_grid')],
]
