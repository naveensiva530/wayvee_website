import { useRef } from 'react'
import people from '@/assets/images/services/digital-marketing.webp'
import partner from '@/assets/images/marketing/partner.webp'
import StageHero from '@/components/hero/StageHero'
import Approach from '@/components/service/Approach'
import Cards from '@/components/service/Cards'
import Closing from '@/components/service/Closing'
import Consultation from '@/components/service/Consultation'
import Modules from '@/components/service/Modules'
import Problems from '@/components/service/Problems'
import Services from '@/components/service/Services'
import Why from '@/components/service/Why'
import { CONTACT, PHONE_DIGITS } from '@/constants/contact'
import { CONSULTATION } from '@/constants/navigation'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import Faq from '@/pages/Home/Faq/Faq'
import {
  DELIVERABLES,
  FACTS,
  FORM,
  MORE_SERVICES,
  PROBLEMS,
  QUESTIONS,
  REASONS,
  SERVICES,
  STEPS,
} from './content'
import Work from './Work/Work'

/* Same format as the Odoo, SAP and HRMS pages. Its own section is Work. */
export default function DigitalMarketing() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['Digital Marketing & Branding', 'Get Noticed. Get Enquiries. Get Customers.']}
        actions={[
          { to: CONSULTATION, label: 'Get Free Consultation' },
          { to: `tel:+${PHONE_DIGITS}`, label: `Call ${CONTACT.phone}` },
        ]}
        picture={{ src: people, alt: 'Three colleagues with a camera, a megaphone and a phone on a tripod', width: 1065, height: 626 }}
      />
      <Consultation
        label="In short"
        title={['One team for your', 'brand, ads and leads']}
        text={
          <>
          Wayvee is a <strong>digital marketing and branding agency in Chennai</strong>. We build your brand, run your
          ads and create the pages that turn visitors into leads, all with one team.
          </>
        }
        facts={FACTS}
        form={FORM}
      />
      <Problems
        title={['Without digital marketing,', 'your business will be invisible']}
        items={PROBLEMS}
        note="We plan the brand, the ads, the page and the follow-up together, so each part helps the next."
        action="Get Free Consultation"
      />
      <Services
        label="Our services"
        title={['Everything your growth needs,', 'from one team']}
        items={SERVICES}
        pointsTitle="Key services"
      >
        <Cards items={MORE_SERVICES} />
      </Services>
      <Modules
        label="What you get"
        title={['The work', 'we do for you']}
        items={DELIVERABLES}
        ask="Need only one of these?"
        action="Tell us what you need"
      />
      <Why
        title={['Why businesses', 'choose us']}
        photo={partner}
        reasons={REASONS}
        action="Get Free Consultation"
      />
      <Approach title={['Four steps,', 'no guesswork']} steps={STEPS} action="Get Free Consultation" />
      <Work />
      <Faq questions={QUESTIONS} title={['Questions we', 'hear often']} to={CONSULTATION} />
      <Closing
        label="Free consultation"
        title={['Ready to Grow', 'Your Business?']}
        text="Let’s build a digital strategy that connects your brand with the right audience and turns opportunities into business growth."
        action="Book a Consultation"
      />
    </div>
  )
}
