import { useRef } from 'react'
import people from '@/assets/images/services/odoo-erp.webp'
import partner from '@/assets/images/odoo/partner.webp'
import billing from '@/assets/images/odoo/billing.webp'
import production from '@/assets/images/odoo/production.webp'
import team from '@/assets/images/odoo/team.webp'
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
import { BENEFITS, EDITIONS, FORM, MODULES, POINTS, PROBLEMS, REASONS, SERVICES, STEPS } from './content'
import Value from './Value/Value'

/* Same look and motion as the home page. */
export default function OdooErp() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['Odoo Implementation & Customization', 'Tailored to Your Workflows and Business']}
        actions={[
          { to: CONSULTATION, label: 'Get Free Consultation' },
          { to: `tel:+${PHONE_DIGITS}`, label: `Call ${CONTACT.phone}` },
        ]}
        picture={{ src: people, alt: 'Three colleagues with a laptop, a tablet and a parcel', width: 1123, height: 626 }}
      />
      <Consultation
        label="In short"
        title={['What we do', 'with Odoo ERP']}
        text={
          <>
          <strong>CRM, Sales, Inventory, Accounting, Production, HR & Payroll</strong> on one powerful integrated
          platform. End-to-end Odoo ERP development, migration and integrations.
          </>
        }
        points={POINTS}
        form={FORM}
      />
      <Problems
        title={['Disconnected tools are', 'slowing your business down']}
        items={PROBLEMS}
        action="Fix this with Odoo ERP"
      />
      <Services
        label="Our Odoo services"
        title={['All your business apps.', 'One integrated platform.']}
        intro="We build, migrate and connect Odoo ERP so it fits the way your business already works, not the other way round."
        items={SERVICES}
      />
      <Modules
        label="Odoo modules"
        title={['Odoo ERP modules', 'we have implemented']}
        items={MODULES}
        ask="Need another app?"
      />
      <Value />
      <Benefits
        photos={[
          [team, 'Two smiling colleagues with a laptop and a folder in an office'],
          [production, 'An engineer with a helmet and a tablet in a factory'],
          [billing, 'A smiling woman with a folder in a clothing shop'],
        ]}
        items={BENEFITS}
      />
      <Approach title={['Our implementation', 'approach']} steps={STEPS} />
      <Compare
        label="Not sure which edition?"
        title={['We work with both Odoo', 'Community & Enterprise']}
        columns={[
          ['Odoo Community', 'Community'],
          ['Odoo Enterprise', 'Enterprise'],
        ]}
        rows={EDITIONS}
        advice="We'll recommend the right edition for your size and budget."
        action="Ask Our Odoo ERP Expert"
      />
      <Why title={['A long-term Odoo ERP partner,', 'not just a vendor']} photo={partner} reasons={REASONS} />
      <Closing
        title={['Transform your business', 'with Odoo ERP']}
        text="Book a free consultation. We'll map your processes, suggest the right modules and edition, and give you a clear plan."
      />
    </div>
  )
}
