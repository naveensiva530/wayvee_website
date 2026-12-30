import { useRef } from 'react'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import About from './About/About'
import Curtains from './Curtains'
import Faq from './Faq/Faq'
import Hero from './Hero/Hero'
import Industries from './Industries/Industries'
import Problems from './Problems/Problems'
import Services from './Services/Services'
import SlideOver from './SlideOver'
import Testimonials from './Testimonials/Testimonials'
import WhyWayvee from './WhyWayvee/WhyWayvee'

export default function Home() {
  const sectionsRef = useRef(null)
  useSmoothScroll()
  useMotion(sectionsRef)

  return (
    <>
      <title>Wayvee</title>
      <div ref={sectionsRef}>
        <Hero />
        <About />
        <SlideOver>
          <Services />
          <Problems />
        </SlideOver>
        <Industries />
        <Curtains>
          <WhyWayvee />
          <Testimonials />
        </Curtains>
        <Faq />
      </div>
    </>
  )
}
