import { useRef } from 'react'
import people from '@/assets/images/services/sap.webp'
import control from '@/assets/images/sap/control.webp'
import packing from '@/assets/images/sap/packing.webp'
import partner from '@/assets/images/sap/partner.webp'
import teams from '@/assets/images/sap/teams.webp'
import StageHero from '@/components/hero/StageHero'
import Approach from '@/components/service/Approach'
import Benefits from '@/components/service/Benefits'
import Closing from '@/components/service/Closing'
import Compare from '@/components/service/Compare'
import Consultation from '@/components/service/Consultation'
import Modules from '@/components/service/Modules'
import Problems from '@/components/service/Problems'
import Services from '@/components/service/Services'
import Why from '@/components/service/Why'
import { CONTACT, PHONE_DIGITS } from '@/constants/contact'
import { CONSULTATION } from '@/constants/navigation'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import {
  BENEFITS,
  EDITIONS,
  FORM,
  MODULES,
  POINTS,
  PROBLEMS,
  REASONS,
  SERVICES,
  STEPS,
} from './content'
import Dates from './Dates/Dates'

/* Same format as the Odoo page. Its own section is Dates. */
export default function Sap() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['SAP Implementation & S/4HANA Migration', 'One Set of Figures for Every Plant']}
        actions={[
          { to: CONSULTATION, label: 'Get Free Consultation' },
          { to: `tel:+${PHONE_DIGITS}`, label: `Call ${CONTACT.phone}` },
        ]}
        picture={{ src: people, alt: 'Two engineers with helmets and a manager with a folder', width: 1058, height: 626 }}
      />
      <Consultation
        label="In short"
        title={['What we do', 'with SAP']}
        text={
          <>
          <strong>Finance, purchase, stock, sales, production and quality</strong> in one SAP system. We plan it, set it
          up, move your data and train your teams.
          </>
        }
        points={POINTS}
        form={FORM}
      />
      <Problems
        title={['Many plants, many files,', 'no single answer']}
        items={PROBLEMS}
        action="Fix this with SAP"
      />
      <Services
        label="Our SAP services"
        title={['From the first plan', 'to daily support.']}
        intro="New to SAP or already using it, we take you through each stage in words your teams understand."
        items={SERVICES}
      />
      <Dates />
      <Modules
        label="SAP modules"
        title={['The parts of SAP', 'we work with']}
        items={MODULES}
        ask="Need another module?"
      />
      <Benefits
        photos={[
          [teams, 'Two smiling engineers with helmets in a factory'],
          [control, 'A smiling man with an ID card in a factory'],
          [packing, 'A smiling man with a parcel in a warehouse'],
        ]}
        items={BENEFITS}
      />
      <Approach title={['Our SAP implementation', 'approach']} steps={STEPS} />
      <Compare
        label="Not sure which S/4HANA?"
        title={['Three ways to run', 'SAP S/4HANA']}
        columns={[
          ['On-premise', 'On-premise'],
          ['Cloud, Private Edition', 'Private Edition'],
          ['Cloud, Public Edition', 'Public Edition'],
        ]}
        rows={EDITIONS}
        advice="We'll help you choose the one that fits your plants and budget."
        action="Ask Our SAP Expert"
      />
      <Why title={['An SAP team that stays', 'after go-live']} photo={partner} reasons={REASONS} />
      <Closing
        title={['Plan your SAP project', 'with Wayvee']}
        text="Book a free consultation. We'll look at how your plants and teams work, tell you which SAP option fits, and give you a clear plan."
      />
    </div>
  )
}
