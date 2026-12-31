import { useRef } from 'react'
import people from '@/assets/images/services/hrms.webp'
import partner from '@/assets/images/hrms/partner.webp'
import desk from '@/assets/images/hrms/desk.webp'
import office from '@/assets/images/hrms/office.webp'
import staff from '@/assets/images/hrms/staff.webp'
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
  DIFFERENCE,
  FORM,
  MODULES,
  POINTS,
  PROBLEMS,
  REASONS,
  SERVICES,
  STEPS,
} from './content'
import Journey from './Journey/Journey'

/* Same format as the Odoo page. Its own section is Journey. */
export default function Hrms() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['HRMS & Payroll for Your Whole Team', 'From First Interview to Final Settlement']}
        actions={[
          { to: CONSULTATION, label: 'Get Free Consultation' },
          { to: `tel:+${PHONE_DIGITS}`, label: `Call ${CONTACT.phone}` },
        ]}
        picture={{ src: people, alt: 'An HR manager with a folder and two colleagues, one with an ID card', width: 1101, height: 626 }}
      />
      <Consultation
        label="In short"
        title={['What it does', 'for your HR team']}
        text={
          <>
          <strong>Employee records, attendance, leave, payroll, hiring and reviews</strong> in one system. Less paperwork
          for HR, and clear answers for every employee.
          </>
        }
        points={POINTS}
        form={FORM}
      />
      <Problems
        title={['HR teams lose days', 'to registers and sheets']}
        items={PROBLEMS}
        action="Fix this with HRMS"
      />
      <Services
        label="Our HRMS services"
        title={['Set up, connected', 'and explained.']}
        intro="We set up HRMS around your own shifts, leave rules and salary structure, then train the people who will use it."
        items={SERVICES}
      />
      <Journey />
      <Modules
        label="HRMS modules"
        title={['Everything HR handles,', 'in one system']}
        items={MODULES}
        ask="Need something else?"
      />
      <Benefits
        photos={[
          [staff, 'Three colleagues around one laptop in an office'],
          [desk, 'A smiling woman with a headset at her laptop'],
          [office, 'A smiling woman with a folder in an office'],
        ]}
        items={BENEFITS}
      />
      <Approach title={['How we start', 'your HRMS']} steps={STEPS} />
      <Compare
        label="What changes?"
        title={['The same HR work,', 'before and after']}
        columns={[
          ['By hand', 'By hand'],
          ['With Wayvee HRMS', 'With Wayvee HRMS'],
        ]}
        rows={DIFFERENCE}
        advice="Tell us how you run payroll today. We'll show you what changes."
        action="Ask Our HRMS Expert"
      />
      <Why title={['HRMS that fits your people,', 'not the other way round']} photo={partner} reasons={REASONS} />
      <Closing
        title={['Give your HR team', 'its time back']}
        text="Book a free consultation. We'll go through your attendance, leave and payroll, and give you a clear plan to move them into one system."
      />
    </div>
  )
}
