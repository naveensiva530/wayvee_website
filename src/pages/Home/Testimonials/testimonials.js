import casagrand from '@/assets/images/home/clients/casagrand.webp'
import hitwin from '@/assets/images/home/clients/hitwin.webp'
import lineup from '@/assets/images/home/clients/lineup.webp'
import noqu from '@/assets/images/home/clients/noqu.webp'

/* false hides the section. */
export const SHOW_TESTIMONIALS = true

/* name: the company
   about    what Wayvee says about this client, in Wayvee's own words
   logo     optional
   quote    optional, shown instead of "about": only words the client really wrote or approved,
            with person: 'Name, role'. Once there is a quote, the title of the section speaks
            of reviews by itself. */
export const TESTIMONIALS = [
  {
    name: 'LineUp',
    logo: lineup,
    about: 'LineUp brings speakers, organisers and event vendors together in one place. We are glad to work with them.',
  },
  {
    name: 'Hitwin Healthcare',
    logo: hitwin,
    about: 'Hitwin Healthcare supplies medical equipment to hospitals and homes. Thank you for choosing to work with us.',
  },
  {
    name: 'Casagrand',
    logo: casagrand,
    about: 'Casagrand builds apartments, villas and plots across South India. We are proud to work with their team.',
  },
  {
    name: 'NoQu',
    logo: noqu,
    about: 'NoQu makes attendance simple for growing teams. Our campaigns brought them 3,000+ qualified leads.',
  },
]
