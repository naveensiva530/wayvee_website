import { useRef } from 'react'
import connect from '@/assets/images/about/connect.webp'
import plan from '@/assets/images/about/plan.webp'
import simplify from '@/assets/images/about/simplify.webp'
import effective from '@/assets/images/about/effective.webp'
import serviceHrms from '@/assets/images/about/service-hrms.webp'
import serviceMarketing from '@/assets/images/about/service-digital-marketing.webp'
import serviceOdoo from '@/assets/images/about/service-odoo-erp.webp'
import serviceSap from '@/assets/images/about/service-sap.webp'
import team from '@/assets/images/about/team.webp'
import Cards from '@/components/service/Cards'
import Closing from '@/components/service/Closing'
import { marketingIcon } from '@/components/service/marketingIcon'
import StageHero from '@/components/hero/StageHero'
import Why from '@/components/service/Why'
import SectionTitle from '@/components/ui/SectionTitle'
import { PATHS } from '@/constants/navigation'
import { SERVICES } from '@/constants/services'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import Belief from './Belief'
import styles from './About.module.css'

const AIMS = [
  {
    name: 'Simplify processes',
    text: 'Fewer files, fewer repeated entries and fewer steps between a task and its result.',
    photo: simplify,
  },
  {
    name: 'Improve connectivity',
    text: 'Teams, branches and software share the same information instead of asking for it.',
    photo: connect,
  },
  {
    name: 'Operate more effectively',
    text: 'People spend their day on the work itself, with clear figures to decide from.',
    photo: effective,
  },
]

const PHOTOS = { 'odoo-erp': serviceOdoo, sap: serviceSap, hrms: serviceHrms, 'digital-marketing': serviceMarketing }

const REASONS = [
  ['A clear plan first', marketingIcon('steps'), 'You see the scope, the steps and the timeline before any work begins.'],
  ['Made to fit your work', marketingIcon('fit'), 'We learn how your teams work today and set things up around that.'],
  ['Ready to grow with you', marketingIcon('grow'), 'Start with one service. Add users, branches or services when you need them.'],
  ['With you after launch', marketingIcon('support'), 'We train your team and stay available for support, fixes and improvements.'],
]

export default function About() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['Technology with Purpose.', 'Innovation with Impact.']}
        actions={[
          { to: PATHS.services, label: 'See our services' },
          { to: PATHS.contact, label: 'Contact us' },
        ]}
        picture={{ src: team, alt: 'Four smiling colleagues standing side by side', width: 1082, height: 620 }}
      />

      <section className={styles.section} aria-labelledby="aims-title">
        <div className="page-container">
          <SectionTitle
            id="aims-title"
            label="What we are here for"
            first="Technology, innovation and"
            second="practical problem-solving"
            centred
          />
          <p className={styles.intro} data-fade="up">
            <strong>WayVee Private Limited</strong> is a technology company committed to building digital solutions
            that address evolving organizational and business needs.
          </p>
          <Cards items={AIMS} />
        </div>
      </section>

      <Belief />

      <section className={styles.section} aria-labelledby="services-title">
        <div className="page-container">
          <SectionTitle
            id="services-title"
            label="What we do"
            first="Four services,"
            second="one team behind them"
            centred
          />
          <Cards items={SERVICES.map(({ id, name, text, to }) => ({ name, text, to, photo: PHOTOS[id] }))} />
        </div>
      </section>

      <Why
        title={['A team that plans,', 'builds and stays']}
        photo={plan}
        reasons={REASONS}
        action="Talk to us"
        to={PATHS.contact}
      />

      <Closing
        label="Contact us"
        title={['Call us', 'or write to us']}
        text="Tell us what takes too much time in your business today."
        action="Book a Consultation"
        to={PATHS.contact}
      />
    </div>
  )
}
