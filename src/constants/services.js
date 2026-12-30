import { PATHS } from './navigation'

/* The four Wayvee services, used on the home page and in the footer.
   "to" is the service's own page. Services without one link to their part of the home page. */
export const SERVICES = [
  {
    id: 'odoo-erp',
    name: 'Wayvee Odoo ERP',
    text: 'Run sales, purchase, stock and accounts from one system instead of separate files.',
    points: ['Setup and configuration', 'Custom development', 'Migration and upgrades', 'Integrations and support'],
    to: PATHS.odooErp,
  },
  {
    id: 'sap',
    name: 'Wayvee SAP',
    text: 'SAP for companies with several teams, plants or branches that need one set of figures.',
    points: ['Implementation and rollout', 'Finance, supply chain and production', 'Data migration', 'User training and support'],
  },
  {
    id: 'hrms',
    name: 'Wayvee HRMS',
    text: 'Look after your people from the day they join, with less paperwork for your HR team.',
    points: ['Employee records', 'Attendance and leave', 'Payroll', 'Hiring and performance'],
  },
  {
    id: 'digital-marketing',
    name: 'Wayvee Digital Marketing & Branding',
    text: 'Give your business a clear identity, then bring it in front of the right customers.',
    points: ['Logo and brand identity', 'Social media and content', 'Search engine optimization', 'Online ad campaigns'],
  },
]
