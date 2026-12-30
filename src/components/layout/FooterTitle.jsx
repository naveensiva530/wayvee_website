import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

/* The letters enter one by one at the right and travel to the left with the scroll. They start when
   the footer comes into view and arrive shortly before it stops standing still, see .hold.
   The position is read live: the pages above the footer have different and changing heights. */
export default function FooterTitle({ children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const title = ref.current
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const split = new SplitText(title, { type: 'words,chars' })
      const travel = gsap.timeline({ paused: true }).from(split.chars, {
        x: (index) => window.innerWidth * (0.8 + index * 0.12),
        y: (index) => title.offsetHeight * index * -0.03,
        duration: 1,
        ease: 'none',
      })

      const follow = () => {
        const height = window.innerHeight
        const atEnd = window.scrollY + height >= document.documentElement.scrollHeight - 2
        const hold = title.closest('[data-hold]')
        const still = hold.offsetHeight - hold.firstElementChild.offsetHeight
        const way = (height - hold.getBoundingClientRect().top) / (height + still * 0.85)
        const progress = atEnd ? 1 : gsap.utils.clamp(0, 1, way)
        gsap.to(travel, { progress, duration: 0.25, ease: 'power2.out', overwrite: true })
      }
      const resize = () => {
        travel.invalidate()
        follow()
      }

      const watcher = new ResizeObserver(follow)
      watcher.observe(document.body)
      window.addEventListener('scroll', follow, { passive: true })
      window.addEventListener('resize', resize)
      return () => {
        watcher.disconnect()
        window.removeEventListener('scroll', follow)
        window.removeEventListener('resize', resize)
        gsap.killTweensOf(travel)
        split.revert()
      }
    })
    return () => media.revert()
  }, [])

  return (
    <h2 ref={ref} {...props}>
      {children}
    </h2>
  )
}
