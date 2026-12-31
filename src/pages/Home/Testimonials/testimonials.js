import factory from '@/assets/images/home/photos/place-factory.webp'
import office from '@/assets/images/home/photos/place-office.webp'
import shop from '@/assets/images/home/photos/place-shop.webp'
import warehouse from '@/assets/images/home/photos/place-warehouse.webp'

/* false hides the section. Put real reviews below before the site goes live. */
export const SHOW_TESTIMONIALS = true

/* PLACEHOLDERS. Replace the words, names and photos with real reviews, used with the permission
   of each client. */
export const TESTIMONIALS = [
  {
    service: 'Odoo ERP',
    quote: 'Your Odoo client’s words come here. What took too long before, and what is easier now?',
    name: 'Client name',
    role: 'Role, company',
    photo: warehouse,
  },
  {
    service: 'SAP',
    quote: 'Your SAP client’s words come here. Why did they choose Wayvee, and how did it go?',
    name: 'Client name',
    role: 'Role, company',
    photo: factory,
  },
  {
    service: 'HRMS',
    quote: 'Your HRMS client’s words come here. How do salary, leave and attendance work today?',
    name: 'Client name',
    role: 'Role, company',
    photo: office,
  },
  {
    service: 'Marketing',
    quote: 'Your marketing client’s words come here. What changed after the new brand?',
    name: 'Client name',
    role: 'Role, company',
    photo: shop,
  },
]
