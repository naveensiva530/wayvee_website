import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Belief.module.css'

gsap.registerPlugin(ScrollTrigger)

/* The ribbon of the logo: level below the first sentence, rising above the second one. */
const RIBBONS = {
  wide: { box: '0 0 1440 560', path: 'M-560 392H520C850 392 1010 330 1262 104', width: 40 },
  small: { box: '0 0 360 190', path: 'M-40 160H70C190 160 235 132 314 52', width: 18 },
}

function Ribbon({ name }) {
  const { box, path, width } = RIBBONS[name]
  return (
    <svg className={styles[name]} viewBox={box} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`belief-${name}`} gradientUnits="userSpaceOnUse" x2={box.split(' ')[2]}>
          <stop offset="0.1" stopColor="#081870" />
          <stop offset="0.55" stopColor="#5a1fd0" />
          <stop offset="0.9" stopColor="#9a4dff" />
        </linearGradient>
      </defs>
      <path d={path} pathLength="1" stroke={`url(#belief-${name})`} strokeWidth={width} strokeDasharray="1 1" />
      <path d="M-0.2-1.25L2.1 0L-0.2 1.25Z" fill="#9a4dff" data-head={width} />
    </svg>
  )
}

/* Puts the end of the ribbon and its arrow at a part of the way, 0 to 1. */
function reach(svg, part) {
  const [line, head] = svg.querySelectorAll('path')
  const length = line.getTotalLength()
  const { x, y } = line.getPointAtLength(length * part)
  const before = line.getPointAtLength(Math.max(0, length * part - 4))
  const angle = (Math.atan2(y - before.y, x - before.x) * 180) / Math.PI
  line.style.strokeDashoffset = 1 - part
  head.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${head.dataset.head})`)
}

export default function Belief() {
  const ref = useRef(null)

  useEffect(() => {
    const ribbons = ref.current.querySelectorAll('svg')
    const show = (part) => ribbons.forEach((svg) => reach(svg, part))
    show(1)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const way = { part: 0.3 }
      show(way.part)
      gsap.to(way, {
        part: 1,
        ease: 'none',
        onUpdate: () => show(way.part),
        scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'center 55%', scrub: 0.4 },
      })
      return () => show(1)
    })
    return () => media.revert()
  }, [])

  return (
    <section ref={ref} className={styles.belief} aria-labelledby="belief-title">
      <Ribbon name="wide" />
      <div className={`page-container ${styles.words}`}>
        <p data-fade="up">Our approach is driven by a simple belief</p>
        <h2 id="belief-title">
          <span data-chars>Technology should not merely support progress. </span>
          <em data-chars>It should help create it.</em>
        </h2>
        <Ribbon name="small" />
      </div>
    </section>
  )
}
