import attend from '@/assets/images/hrms/attend.webp'
import calculator from '@/assets/images/hrms/calculator.webp'
import device from '@/assets/images/hrms/device.webp'
import grow from '@/assets/images/hrms/grow.webp'
import hire from '@/assets/images/hrms/hire.webp'
import join from '@/assets/images/hrms/join.webp'
import leave from '@/assets/images/hrms/leave.webp'
import papers from '@/assets/images/hrms/papers.webp'
import pay from '@/assets/images/hrms/pay.webp'
import payroll from '@/assets/images/hrms/payroll.webp'
import requests from '@/assets/images/hrms/requests.webp'
import setup from '@/assets/images/hrms/setup.webp'
import shift from '@/assets/images/hrms/shift.webp'
import { odooIcon } from '@/components/service/odooIcon'

export const POINTS = [
  'Employee records and documents in one place',
  'Attendance, shifts and leave that reach payroll by themselves',
  'Payroll with PF, ESI, professional tax and TDS',
  'Hiring, joining, reviews and exit in the same system',
]

export const FORM = {
  topic: 'HRMS',
  services: ['New HRMS setup', 'Payroll', 'Attendance & leave', 'Move from another system', 'Support & training'],
  size: ['Employees', ['Up to 50', '51 to 200', '201 to 1000', 'More than 1000']],
}

export const PROBLEMS = [
  {
    name: 'Attendance that never matches',
    text: 'Registers, shifts and overtime are compared by hand before every salary day.',
    photo: shift,
  },
  {
    name: 'Payroll worked out by hand',
    text: 'One wrong cell in a sheet becomes a wrong salary and an unhappy employee.',
    photo: payroll,
  },
  {
    name: 'Leave requests lost in chats',
    text: 'Nobody is sure who approved what, or how many days are left.',
    photo: requests,
  },
  {
    name: 'Employee papers in files',
    text: 'Finding one offer letter or ID proof means opening ten folders.',
    photo: papers,
  },
]

export const SERVICES = [
  {
    name: 'HRMS Setup for Your Company',
    text: 'We set up your departments, rules and people, so HR can start with correct records.',
    points: [
      'Departments, roles and reporting lines',
      'Employee records and documents',
      'Leave types and holiday lists',
      'Approval steps',
      'Data moved from your sheets',
      'Training for HR and managers',
    ],
    photo: setup,
  },
  {
    name: 'Payroll for Indian Companies',
    text: 'Salary is worked out from real attendance, with the usual Indian deductions included.',
    points: [
      'Salary structures and allowances',
      'PF and ESI',
      'Professional tax by state',
      'TDS on salary',
      'Loans, advances and overtime',
      'Payslips and bank payment file',
    ],
    photo: calculator,
  },
  {
    name: 'Attendance & Device Integration',
    text: 'Connect the attendance machines at your gate, so nobody types in-times again.',
    points: [
      'Biometric and card devices',
      'Shifts and rosters',
      'Late, early and overtime rules',
      'Several offices and plants',
      'Attendance sent to payroll',
      'Link to your accounts software',
    ],
    photo: device,
  },
]

/* One person's way through the company. Name, what the system does, icon, photo */
export const STAGES = [
  ['Hire', 'Job openings, applicants and interview notes in one list.', odooIcon('hr_recruitment'), hire],
  ['Join', 'Offer letter, ID proofs and first-day tasks, all recorded.', odooIcon('sign'), join],
  ['Work', 'Attendance, shifts and leave, recorded every day.', odooIcon('hr_attendance'), attend],
  ['Get paid', 'Salary, deductions and payslip from the same records.', odooIcon('hr_payroll'), pay],
  ['Grow', 'Goals, reviews and training kept with the person.', odooIcon('survey'), grow],
  ['Leave well', 'Handover, clearance and final settlement without a chase.', odooIcon('project'), leave],
]

/* Name on the page, icon */
export const MODULES = [
  ['Employee Records', odooIcon('hr')],
  ['Organisation Chart', odooIcon('base')],
  ['Documents & Letters', odooIcon('documents')],
  ['Attendance', odooIcon('hr_attendance')],
  ['Shifts & Rosters', odooIcon('planning')],
  ['Leave & Holidays', odooIcon('hr_holidays')],
  ['Overtime', odooIcon('timesheet_grid')],
  ['Payroll', odooIcon('hr_payroll')],
  ['Payslips', odooIcon('account')],
  ['PF, ESI, PT & TDS', odooIcon('account_accountant')],
  ['Expense Claims', odooIcon('hr_expense')],
  ['Loans & Advances', odooIcon('payment')],
  ['Hiring', odooIcon('hr_recruitment')],
  ['Onboarding', odooIcon('project')],
  ['Performance Reviews', odooIcon('social')],
  ['Training', odooIcon('knowledge')],
  ['Exit & Settlement', odooIcon('sign')],
  ['HR Reports', odooIcon('spreadsheet_dashboard')],
]

export const BENEFITS = [
  ['Salaries on time, every month', odooIcon('calendar')],
  ['Fewer payroll mistakes', odooIcon('project')],
  ['Leave balance clear to everyone', odooIcon('hr_holidays')],
  ['Less paper for the HR team', odooIcon('documents')],
  ['Approvals without reminders', odooIcon('appointment')],
  ['Personal data kept private', odooIcon('sign')],
  ['Several branches, one view', odooIcon('base')],
  ['Ready when you hire more people', odooIcon('hr')],
]

export const STEPS = [
  ['Listen', 'Learn your rules, shifts and salary setup', odooIcon('survey')],
  ['Set up', 'Build departments, leave and payroll rules', odooIcon('web_studio')],
  ['Move', 'Bring in employee and salary data', odooIcon('documents')],
  ['Check', 'Run payroll beside your old way first', odooIcon('quality_control')],
  ['Support', 'Help HR and employees after the start', odooIcon('helpdesk')],
]

/* Topic, icon, by hand, with HRMS */
export const DIFFERENCE = [
  [
    'Attendance',
    odooIcon('hr_attendance'),
    'Registers and machine reports, typed in again',
    'Comes in from the attendance device, with shift and late rules applied',
  ],
  ['Leave', odooIcon('hr_holidays'), 'Asked in chats, counted in a sheet', 'Asked and approved in the system, balance always up to date'],
  ['Salary', odooIcon('hr_payroll'), 'Formulas in a sheet, checked line by line', 'Worked out from attendance, leave and salary structure'],
  [
    'PF, ESI, PT and TDS',
    odooIcon('account_accountant'),
    'Worked out separately and copied over',
    'Worked out with the salary, ready to review before filing',
  ],
  ['Payslips', odooIcon('account'), 'Printed or sent one by one', 'Made for everyone in one go'],
  ['Employee papers', odooIcon('documents'), 'Paper files and shared folders', 'Kept with the employee record, visible only to the right people'],
]

export const REASONS = [
  ['Your rules, not a fixed template', odooIcon('web_studio')],
  ['Built around Indian payroll', odooIcon('account_accountant')],
  ['Office, shop and factory staff', odooIcon('point_of_sale')],
  ['First payroll checked side by side', odooIcon('quality_control')],
  ['Access based on each role', odooIcon('sign')],
  ['Training for HR and managers', odooIcon('knowledge')],
  ['Links to accounts and devices', odooIcon('mrp_plm')],
  ['Support after the start', odooIcon('helpdesk')],
]
