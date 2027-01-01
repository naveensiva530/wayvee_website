import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

/* The speed of all GSAP motion on the site: 1 is as written in the code, more is faster. */
gsap.globalTimeline.timeScale(1.8)

/* The smooth scroll of the page that is open now, if it has one. */
let active = null

/* The mouse wheel moves the page softly instead of in steps, in time with all GSAP motion.
   Touch screens keep their own scrolling: Lenis would make every touch wait for JavaScript. */
export default function useSmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (matchMedia('(pointer: coarse)').matches) return undefined
      const lenis = new Lenis({ lerp: 0.12 })
      const tick = (seconds) => lenis.raf(seconds * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      active = lenis
      return () => {
        active = null
        gsap.ticker.remove(tick)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
      }
    })
    return () => media.revert()
  }, [])
}

/* Goes to an element, or to the top (0): softly within a page, at once on a new page. */
export function scrollToPlace(target, soft) {
  if (active) active.scrollTo(target, { immediate: !soft, force: true, duration: 0.5 })
  else {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = soft && !calm ? 'smooth' : 'instant'
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }
}
