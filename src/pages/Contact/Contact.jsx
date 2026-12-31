import { useRef } from 'react'
import people from '@/assets/images/contact/people.webp'
import StageHero from '@/components/hero/StageHero'
import Consultation from '@/components/service/Consultation'
import ContactDetails from '@/components/service/ContactDetails'
import { CONTACT, PHONE_DIGITS } from '@/constants/contact'
import { CONSULTATION } from '@/constants/navigation'
import { SERVICES } from '@/constants/services'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import Faq from '@/pages/Home/Faq/Faq'

const FORM = {
  title: 'Book your free consultation',
  request: 'I would like a free consultation with Wayvee.',
  services: [...SERVICES.map(({ name }) => name), 'Not sure yet'],
  size: ['Team size', ['1 to 10', '11 to 50', '51 to 200', 'More than 200']],
}

const STEPS = [
  'Tell us what takes too much time today',
  'We call you to understand how you work',
  'You get a clear suggestion where to start',
]

export default function Contact() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['Let’s Talk', 'About Your Business']}
        actions={[
          { to: CONSULTATION, label: 'Fill in the form' },
          { to: `tel:+${PHONE_DIGITS}`, label: `Call ${CONTACT.phone}` },
        ]}
        picture={{ src: people, alt: 'Three colleagues at a desk: two with headsets and one on the phone' }}
      />
      <Consultation label="Contact details" title={['Call us', 'or write to us']} steps={STEPS} form={FORM}>
        <ContactDetails />
      </Consultation>
      <Faq to="#consultation" />
    </div>
  )
}
