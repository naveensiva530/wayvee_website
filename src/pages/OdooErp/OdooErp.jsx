import { useRef } from 'react'
import useMotion from '@/hooks/useMotion'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import Curtains from '@/pages/Home/Curtains'
import Testimonials from '@/pages/Home/Testimonials/Testimonials'
import Approach from './Approach/Approach'
import Editions from './Editions/Editions'
import Hero from './Hero/Hero'
import Modules from './Modules/Modules'
import Problems from './Problems/Problems'
import Services from './Services/Services'
import { ODOO_TESTIMONIALS } from './testimonials'
import Transform from './Transform/Transform'
import Value from './Value/Value'
import WhyOdoo from './WhyOdoo/WhyOdoo'

/* Same look and motion as the home page. */
export default function OdooErp() {
  const ref = useRef(null)
  useSmoothScroll()
  useMotion(ref)

  return (
    <>
      <title>Odoo ERP implementation and customization | Wayvee</title>
      <div ref={ref}>
        <Hero />
        <Problems />
        <Services />
        <Modules />
        <Value />
        <Approach />
        <Editions />
        <Curtains>
          <WhyOdoo />
          <Testimonials items={ODOO_TESTIMONIALS} title="Real results from real businesses" />
        </Curtains>
        <Transform />
      </div>
    </>
  )
}
