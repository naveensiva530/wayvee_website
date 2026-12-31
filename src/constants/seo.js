/* What Google and link previews show for each page. Used in two places:
   components/Seo.jsx (while visiting) and vite.config.js (written into the built files, with sitemap.xml).
   This file is also read outside the browser: import nothing here. */
export const SITE = 'https://wayvee.in'
export const SHARE_IMAGE = `${SITE}/share.jpg`

export const PAGES = {
  '/': {
    title: 'Wayvee | Odoo ERP, SAP, HRMS and digital marketing',
    description:
      'WayVee Private Limited sets up Odoo ERP, SAP and HRMS, and runs digital marketing for growing businesses. Book a free consultation.',
  },
  '/about': {
    title: 'About us | Wayvee',
    description:
      'WayVee Private Limited is a technology company for Odoo ERP, SAP, HRMS and digital marketing. Read what we believe in and how we work.',
  },
  '/services': {
    title: 'Our services: Odoo ERP, SAP, HRMS and digital marketing | Wayvee',
    description:
      'Four services from one team: Odoo ERP, SAP, HRMS, and digital marketing and branding. See what each one does for your business.',
  },
  '/services/odoo-erp': {
    title: 'Odoo ERP implementation and customization | Wayvee',
    description:
      'Odoo ERP implementation, custom modules, migration, integrations and support, for Community and Enterprise. Book a free Odoo consultation.',
  },
  '/services/sap': {
    title: 'SAP implementation and S/4HANA migration | Wayvee',
    description:
      'SAP S/4HANA implementation, moving from ECC, rollouts to new plants, integrations and user training. Book a free SAP consultation.',
  },
  '/services/hrms': {
    title: 'HRMS and payroll for Indian companies | Wayvee',
    description:
      'Attendance, leave, payroll and employee records in one HR system, set up around your shifts and rules. Book a free HRMS consultation.',
  },
  '/services/digital-marketing': {
    title: 'Digital Marketing and Branding Agency in Chennai | Wayvee',
    description:
      'Wayvee builds your brand, runs your Meta and Google ads, and turns enquiries into sales. One team in Chennai. Book a free consultation.',
  },
  '/contact': {
    title: 'Contact us | Wayvee',
    description: 'Call Wayvee, write to info@wayvee.in or fill in the form to book a free consultation about ERP, HR or marketing.',
  },
  '/privacy': {
    title: 'Privacy policy | Wayvee',
    description: 'Which details the Wayvee website asks for, what we use them for and how to have them deleted.',
  },
}
