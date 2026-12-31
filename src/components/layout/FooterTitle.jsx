import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

/* The line travels in from the right with the scroll. On the way its letters hang above their place
   and drop into it one after the other, W first. It starts when the footer comes into view and is
   complete shortly before the footer stops standing still, see .hold.
   The position is read live: the pages above the footer have different and changing heights. */
export default function FooterTitle({ children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const title = ref.current
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const split = new SplitText(title, { type: 'words,chars' })
      const last = split.chars.length - 1
      const travel = gsap
        .timeline({ paused: true })
        .from(title, { x: () => window.innerWidth, duration: 1, ease: 'power1.out' })
        .from(
          split.chars,
          { xPercent: 45, yPercent: -48, rotation: 10, duration: 0.24, ease: 'power2.out', stagger: 0.56 / last },
          0.2,
        )

      const follow = () => {
        const height = window.innerHeight
        const atEnd = window.scrollY + height >= document.documentElement.scrollHeight - 2
        const hold = title.closest('[data-hold]')
        const still = hold.offsetHeight - hold.firstElementChild.offsetHeight
        const way = (height - hold.getBoundingClientRect().top) / (height + still * 0.85)
        const progress = atEnd ? 1 : gsap.utils.clamp(0, 1, way)
        gsap.to(travel, { progress, duration: 0.45, ease: 'power2.out', overwrite: true })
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
