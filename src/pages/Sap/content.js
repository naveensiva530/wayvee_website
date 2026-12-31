import plants from '@/assets/images/sap/plants.webp'
import migration from '@/assets/images/sap/migration.webp'
import monthEnd from '@/assets/images/sap/month-end.webp'
import rollout from '@/assets/images/sap/rollout.webp'
import servers from '@/assets/images/sap/servers.webp'
import stock from '@/assets/images/sap/stock.webp'
import support from '@/assets/images/sap/support.webp'
import { sapIcon } from '@/components/service/sapIcon'

export const POINTS = [
  'New SAP S/4HANA implementation and rollout',
  'Move from SAP ECC to S/4HANA',
  'Finance, supply chain and production in one system',
  'User training and support after go-live',
]

export const FORM = {
  topic: 'SAP',
  services: ['New implementation', 'ECC to S/4HANA', 'Rollout to a new plant or branch', 'Integrations', 'Support & training'],
  size: ['Users', ['Up to 50', '51 to 200', '201 to 1000', 'More than 1000']],
}

export const PROBLEMS = [
  {
    name: 'Every plant has its own numbers',
    text: 'Each location keeps its own files, so head office never sees one correct figure.',
    photo: plants,
  },
  {
    name: 'Month end takes too long',
    text: 'Accounts teams collect, match and correct entries before anyone can read a result.',
    photo: monthEnd,
  },
  {
    name: 'Stock does not match the floor',
    text: 'Production waits for material that the system says is already there.',
    photo: stock,
  },
  {
    name: 'Still running SAP ECC',
    text: 'Standard SAP support for ECC 6.0 ends in 2027, and the move needs time to plan.',
    photo: servers,
  },
]

export const SERVICES = [
  {
    name: 'SAP S/4HANA Implementation',
    text: 'Start with SAP in a clear order: agree the processes first, then set up the system around them.',
    points: [
      'Process study and gap analysis',
      'Finance and controlling setup',
      'Purchase, stock and sales setup',
      'Production and quality setup',
      'GST and Indian tax setup',
      'Rollout to other plants and branches',
    ],
    photo: rollout,
  },
  {
    name: 'ECC to S/4HANA Migration',
    text: 'Keep what works in your present system and leave behind what you no longer use.',
    points: [
      'System and custom code check',
      'New setup or system conversion',
      'Data cleaning and migration',
      'Trial runs before the real move',
      'Testing with your own users',
      'Planned cutover with a fallback',
    ],
    photo: migration,
  },
  {
    name: 'Integration, Training & Support',
    text: 'Connect SAP to your other software and help your people use it every day.',
    points: [
      'Links to your other business software',
      'Bank and e-invoice connections',
      'Reports and dashboards',
      'Training for each role',
      'Help with daily user questions',
      'Changes and improvements later',
    ],
    photo: support,
  },
]

/* Name on the page, icon */
export const MODULES = [
  ['Finance (FI)', sapIcon('money-bills')],
  ['Controlling (CO)', sapIcon('pie-chart')],
  ['Asset Accounting', sapIcon('building')],
  ['Treasury', sapIcon('wallet')],
  ['Materials Management (MM)', sapIcon('cart')],
  ['Sales & Distribution (SD)', sapIcon('sales-order')],
  ['Production Planning (PP)', sapIcon('factory')],
  ['Quality Management (QM)', sapIcon('quality-issue')],
  ['Plant Maintenance (PM)', sapIcon('wrench')],
  ['Warehouse Management (EWM)', sapIcon('product')],
  ['Transportation (TM)', sapIcon('shipping-status')],
  ['Project System (PS)', sapIcon('gantt-bars')],
  ['Group Reporting', sapIcon('org-chart')],
  ['Analytics', sapIcon('line-chart')],
  ['Fiori Apps', sapIcon('sap-ui5')],
  ['Approvals', sapIcon('approvals')],
  ['GST & E-invoicing', sapIcon('receipt')],
  ['Integrations', sapIcon('chain-link')],
]

export const BENEFITS = [
  ['One set of figures for every plant', sapIcon('multiple-bar-chart')],
  ['Faster month-end closing', sapIcon('appointment')],
  ['Stock you can trust', sapIcon('checklist')],
  ['Production planned on real demand', sapIcon('machine')],
  ['Live reports for management', sapIcon('kpi-corporate-performance')],
  ['Clear approvals and audit trail', sapIcon('signature')],
  ['Access based on each role', sapIcon('role')],
  ['Room for new plants and branches', sapIcon('trend-up')],
]

export const STEPS = [
  ['Study', 'See how each team works today', sapIcon('survey')],
  ['Design', 'Agree processes, scope and timeline', sapIcon('write-new-document')],
  ['Build', 'Set up, connect and move test data', sapIcon('developer-settings')],
  ['Go live', 'Test, train the users and switch over', sapIcon('complete')],
  ['Support', 'Stay with your team after go-live', sapIcon('headset')],
]

/* Topic, icon, On-premise, Private Edition, Public Edition.
   Checked in December 2026 with support.sap.com and techtarget.com. SAP changes its terms: check again now and then. */
export const EDITIONS = [
  [
    'Where it runs',
    sapIcon('globe'),
    'Your own data centre, or one you rent',
    'A cloud system for your company alone, hosted by SAP or a large cloud provider',
    'A cloud system that SAP runs and shares between customers',
  ],
  ['Licence', sapIcon('document'), 'Usually bought once, plus yearly maintenance', 'Subscription', 'Subscription'],
  [
    'Changes to the software',
    sapIcon('customize'),
    'Widest freedom to change it',
    'Wide freedom, close to on-premise',
    'Standard processes, with additions built beside the core',
  ],
  [
    'Upgrades',
    sapIcon('synchronize'),
    'You plan and carry them out',
    'You choose when, at least once in five years',
    'SAP installs them for you on its own schedule',
  ],
  [
    'Often suits',
    sapIcon('group'),
    'Companies that must keep systems in their own hands',
    'ECC users who want to keep their own developments',
    'Companies new to SAP that can follow standard processes',
  ],
]

export const REASONS = [
  ['Processes first, software second', sapIcon('workflow-tasks')],
  ['New setup and ECC migration', sapIcon('s4hana')],
  ['Finance, stock and production together', sapIcon('combine')],
  ['Tested with your own data', sapIcon('checklist')],
  ['Training in plain language', sapIcon('learning-assistant')],
  ['Clear scope and timeline', sapIcon('calendar')],
  ['Role-based access from day one', sapIcon('permission')],
  ['Support after go-live', sapIcon('headset')],
]
