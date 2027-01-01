import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTitle from '@/components/ui/SectionTitle'
import useResting from '@/hooks/useResting'
import { TESTIMONIALS } from './testimonials'
import styles from './Testimonials.module.css'

gsap.registerPlugin(ScrollTrigger)

/* Every client has several places in the row, so that the row never ends. */
const PLACES = 8
const SECONDS = 4

/* The name as often as it fits around a round logo. */
const around = (name) => `${name} ✦ `.repeat(Math.max(1, Math.round(30 / (name.length + 3))))

/* Shown twice, exactly on top of each other: navy on white, and white on the colour. */
function Title({ label, text, hidden }) {
  return (
    <div className={styles.title} aria-hidden={hidden || undefined}>
      <SectionTitle
        id={hidden ? undefined : 'testimonials-title'}
        label={label}
        first={text[0]}
        second={text[1]}
        centred
        onDark={hidden}
      />
    </div>
  )
}

/* The section starts in full colour. While it stands still, the colour shrinks into a circle and
   leaves white. Cards move by themselves; the round logos below choose one. */
export default function Testimonials({
  items = TESTIMONIALS,
}) {
  const reviewed = items.some(({ quote }) => quote)
  const label = reviewed ? 'What clients say about us' : 'Our clients'
  const title = reviewed
    ? ['We are proud of the businesses we work with.', 'Hear from them how it went.']
    : ['We are proud of the businesses', 'we work with.']
  const count = items.length
  const all = Array.from({ length: Math.ceil(PLACES / count) }, () => items).flat()
  const half = Math.floor(all.length / 2)
  const sectionRef = useRef(null)
  const colourRef = useRef(null)
  useResting(sectionRef)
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
    const steps = (((slot - turn + half) % all.length) + all.length) % all.length
    return steps - half
  }
  const slots = all.map((item, slot) => ({ ...item, slot, place: placeOf(slot) }))

  return (
    <section ref={sectionRef} className={styles.testimonials} aria-labelledby="testimonials-title">
      <div className={styles.screen}>
        <Title label={label} text={title} />
        <div ref={colourRef} className={styles.colour} aria-hidden="true">
          <Title label={label} text={title} hidden />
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
            {slots.map(({ slot, place, quote, person, name, about, logo }) => (
              <li
                key={slot}
                style={{ '--place': place }}
                data-end={Math.abs(place) >= half - 1 || undefined}
                data-active={place === 0 || undefined}
                aria-hidden={place !== 0 || undefined}
              >
                <figure>
                  {quote ? <blockquote>{quote}</blockquote> : <p>{about}</p>}
                  <figcaption>
                    {logo && (
                      <span className={styles.logo}>
                        <img loading="lazy" src={logo} alt="" draggable="false" />
                      </span>
                    )}
                    <span>
                      <strong>{name}</strong>
                      {quote && person}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <ul className={styles.faces}>
            {slots.map(({ slot, place, name, logo }) => (
              <li
                key={slot}
                className={styles[`far${Math.abs(place)}`]}
                style={{ '--side': Math.sign(place), zIndex: half - Math.abs(place) }}
              >
                <button
                  type="button"
                  aria-label={name}
                  aria-current={place === 0 || undefined}
                  tabIndex={place >= 0 && place < count ? 0 : -1}
                  aria-hidden={place < 0 || undefined}
                  onClick={() => setTurn(turn + place)}
                >
                  {logo ? <img loading="lazy" src={logo} alt="" /> : <b>{name}</b>}
                  <svg viewBox="0 0 200 200" aria-hidden="true">
                    <path id={`face-${slot}`} d="M100 100m-69 0a69 69 0 1 1 138 0a69 69 0 1 1-138 0" fill="none" />
                    <text textLength="428" lengthAdjust="spacing">
                      <textPath href={`#face-${slot}`}>{around(name)}</textPath>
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
