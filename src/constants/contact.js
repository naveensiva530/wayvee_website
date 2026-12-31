/* Shown in the footer and on the About, Contact and service pages.
   The forms offer WhatsApp to this phone number when sending fails. */
export const CONTACT = {
  phone: '+91 97876 00430',
  email: 'info@wayvee.in',
}

export const PHONE_DIGITS = CONTACT.phone.replace(/\D/g, '')

/* Shown as icons in the footer. An icon can be clicked as soon as its address (https://…) is written here. */
export const SOCIAL = [
  { name: 'Instagram', url: '' },
  { name: 'Facebook', url: '' },
  { name: 'YouTube', url: '' },
]
