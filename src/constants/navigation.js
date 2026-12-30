export const PATHS = {
  home: '/',
  about: '/about',
  contact: '/contact',
  products: '/products',
  odooErp: '/services/odoo-erp',
}

/* The consultation form on the Odoo page */
export const CONSULTATION = `${PATHS.odooErp}#consultation`

export const NAV_LINKS = [
  { label: 'Home', to: PATHS.home },
  { label: 'About', to: PATHS.about },
  { label: 'Products', to: PATHS.products },
  { label: 'Contact', to: PATHS.contact },
]
