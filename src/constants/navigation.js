export const PATHS = {
  home: '/',
  about: '/about',
  contact: '/contact',
  services: '/services',
  odooErp: '/services/odoo-erp',
  sap: '/services/sap',
  hrms: '/services/hrms',
  digitalMarketing: '/services/digital-marketing',
  privacy: '/privacy',
}

/* The consultation form below the opening of each service page: a link inside that page */
export const CONSULTATION = '#consultation'

export const NAV_LINKS = [
  { label: 'Home', to: PATHS.home },
  { label: 'About', to: PATHS.about },
  { label: 'Services', to: PATHS.services },
  { label: 'Contact', to: PATHS.contact },
]
