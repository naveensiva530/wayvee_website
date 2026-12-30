import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TESTIMONIALS } from './testimonials'
import styles from './Testimonials.module.css'

gsap.registerPlugin(ScrollTrigger)

const COUNT = TESTIMONIALS.length
/* Every review has two places in the row, so that the row never ends. */
const SLOTS = [...TESTIMONIALS, ...TESTIMONIALS]
const HALF = SLOTS.length / 2
const SECONDS = 4

function Title({ hidden }) {
  const Heading = hidden ? 'p' : 'h2'
  return (
    <div className={styles.title} aria-hidden={hidden || undefined}>
      <p>What clients say about us</p>
      <Heading id={hidden ? undefined : 'testimonials-title'} className={styles.heading}>
        We are proud of the businesses we work with. Hear from them how it went.
      </Heading>
    </div>
  )
}

/* The section starts in full colour. While it stands still, the colour shrinks into a circle and
   leaves white. Cards move by themselves; the round photos below choose one. */
export default function Testimonials() {
  const sectionRef = useRef(null)
  const colourRef = useRef(null)
  const swipeRef = useRef(0)
  /* Goes on counting in both directions; the place of a slot follows from it. */
  const [turn, setTurn] = useState(0)
  const [seen, setSeen] = useState(false)
  const [resting, setResting] = useState(false)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current
      gsap.fromTo(
        colourRef.current,
        { clipPath: 'circle(125% at 50% 84%)' },
        {
          clipPath: 'circle(0% at 50% 84%)',
          ease: 'none',
          scrollTrigger: {
            trigger: section.closest('[data-under]'),
            /* The section above lifts during the first screen height, see Curtains. */
            start: () => `top+=${window.innerHeight * 1.05} top`,
            end: () => `+=${section.offsetHeight - window.innerHeight * 1.15}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
      const watcher = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting))
      watcher.observe(section)
      return () => watcher.disconnect()
    })
    return () => media.revert()
  }, [])

  useEffect(() => {
    if (!seen || resting) return undefined
    const timer = setTimeout(() => setTurn(turn + 1), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [seen, resting, turn])

  const placeOf = (slot) => {
    const steps = (((slot - turn + HALF) % SLOTS.length) + SLOTS.length) % SLOTS.length
    return steps - HALF
  }
  const slots = SLOTS.map((item, slot) => ({ ...item, slot, place: placeOf(slot) }))

  return (
    <section ref={sectionRef} className={styles.testimonials} aria-labelledby="testimonials-title">
      <div className={styles.screen}>
        <Title />
        <div ref={colourRef} className={styles.colour} aria-hidden="true">
          <Title hidden />
        </div>
        <div
          className={styles.reviews}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setResting(true)}
          onPointerLeave={() => setResting(false)}
          onFocus={() => setResting(true)}
          onBlur={() => setResting(false)}
        >
          <ul
            className={styles.cards}
            onPointerDown={(event) => (swipeRef.current = event.clientX)}
            onPointerUp={(event) => {
              const moved = event.clientX - swipeRef.current
              if (Math.abs(moved) > 40) setTurn(turn - Math.sign(moved))
            }}
          >
            {slots.map(({ slot, place, quote, name, role, service, photo }) => (
              <li
                key={slot}
                style={{ '--place': place }}
                data-end={Math.abs(place) >= HALF - 1 || undefined}
                data-active={place === 0 || undefined}
                aria-hidden={place !== 0 || undefined}
              >
                <figure>
                  <blockquote>{quote}</blockquote>
                  <figcaption>
                    <img src={photo} alt="" draggable="false" />
                    <span>
                      <strong>{name}</strong>
                      {role}, {service}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <ul className={styles.faces}>
            {slots.map(({ slot, place, name, role, service, photo }) => (
              <li
                key={slot}
                className={styles[`far${Math.abs(place)}`]}
                style={{ '--side': Math.sign(place), zIndex: HALF - Math.abs(place) }}
              >
                <button
                  type="button"
                  aria-label={`Review ${(slot % COUNT) + 1}, ${service}`}
                  aria-current={place === 0 || undefined}
                  tabIndex={place >= 0 && place < COUNT ? 0 : -1}
                  aria-hidden={place < 0 || undefined}
                  onClick={() => setTurn(turn + place)}
                >
                  <img src={photo} alt="" />
                  <svg viewBox="0 0 200 200" aria-hidden="true">
                    <path id={`face-${slot}`} d="M100 100m-69 0a69 69 0 1 1 138 0a69 69 0 1 1-138 0" fill="none" />
                    <text textLength="428" lengthAdjust="spacing">
                      <textPath href={`#face-${slot}`}>{`${name} ✦ ${role} ✦ `}</textPath>
                    </text>
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
