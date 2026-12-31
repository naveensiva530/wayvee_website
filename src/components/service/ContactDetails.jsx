import { CONTACT, PHONE_DIGITS } from '@/constants/contact'
import styles from './ContactDetails.module.css'
import { marketingIcon } from './marketingIcon'

export default function ContactDetails() {
  return (
    <address className={styles.details} data-fade="up">
      <div>
        <img loading="lazy" src={marketingIcon('phone')} alt="" width="48" height="48" />
        <a href={`tel:+${PHONE_DIGITS}`}>{CONTACT.phone}</a>
      </div>
      <div>
        <img loading="lazy" src={marketingIcon('mail')} alt="" width="48" height="48" />
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      </div>
    </address>
  )
}
