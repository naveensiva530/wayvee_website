/* Shown in the footer and on the Odoo page as soon as they are filled in.
   The form on the Odoo page sends its text to this phone number on WhatsApp. */
export const CONTACT = {
  phone: '+91 97876 00430',
  email: '',
}

export const PHONE_DIGITS = CONTACT.phone.replace(/\D/g, '')
