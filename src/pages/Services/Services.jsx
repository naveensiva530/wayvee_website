import { useRef } from 'react'
import team from '@/assets/images/services/team.webp'
import Closing from '@/components/service/Closing'
import StageHero from '@/components/hero/StageHero'
import { PATHS } from '@/constants/navigation'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import Faq from '@/pages/Home/Faq/Faq'
import ServiceRows from '@/pages/Home/Services/Services'

const PICTURE = {
  src: team,
  alt: 'An office worker with a laptop, an engineer with a helmet, an HR manager with a folder and a designer with a camera',
  width: 1164,
  height: 572,
}

export default function Services() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <div ref={ref}>
      <StageHero
        title={['Software for Your Work.', 'Marketing for Your Brand.']}
        actions={[
          { to: PATHS.contact, label: 'Book a Consultation' },
          { to: '#services', label: 'See our services' },
        ]}
        picture={PICTURE}
        services
      />
      <div id="services">
        <ServiceRows />
      </div>
      <Faq />
      <Closing
        title={['Not sure', 'where to start?']}
        text="Tell us what takes too much time today. We will suggest the service that helps first."
        action="Book a Consultation"
        to={PATHS.contact}
      />
    </div>
  )
}
