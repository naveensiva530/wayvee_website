import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import fit from '@/assets/images/home/photos/why-fit.webp'
import grow from '@/assets/images/home/photos/why-grow.webp'
import plan from '@/assets/images/home/photos/why-plan.webp'
import support from '@/assets/images/home/photos/why-support.webp'
import styles from './WhyWayvee.module.css'

gsap.registerPlugin(ScrollTrigger)

/* All reasons in one very large sentence. A word like "PHOTO1" is the place of a photo. */
const PHOTOS = [plan, fit, grow, support]
const SENTENCE =
  'One team that starts with a clear PHOTO0 plan, fits your PHOTO1 work, grows with PHOTO2 you and stays PHOTO3 after launch.'

/* The words turn from pale to navy with the scroll and the photos open between them. */
export default function WhyWayvee() {
  const ref = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const reading = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top 45%', end: 'bottom 125%', scrub: 0.2 },
      })
      ref.current.querySelectorAll('[data-piece]').forEach((piece, index) => {
        if (piece.dataset.piece === 'photo') {
          reading.fromTo(
            piece.firstElementChild,
            { clipPath: 'inset(0% 50% 0% 50% round 99px)', scale: 1.5 },
            { clipPath: 'inset(0% 0% 0% 0% round 99px)', scale: 1, duration: 2.4 },
            index,
          )
        } else reading.from(piece, { color: '#ddd3f3', duration: 1.4 }, index)
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section ref={ref} className={styles.why} aria-labelledby="why-title">
      <div className={styles.screen}>
        <div className="page-container">
          <p className={styles.label}>Why Wayvee</p>
          <h2 id="why-title" className={styles.sentence}>
            {SENTENCE.split(' ').map((word, index) => {
              const photo = word.match(/^PHOTO(\d)$/)
              if (!photo) return <span key={index} data-piece="word">{`${word} `}</span>
              return (
                <span key={index} className={styles.photo} data-piece="photo">
                  <img loading="lazy" src={PHOTOS[photo[1]]} alt="" />
                </span>
              )
            })}
          </h2>
        </div>
      </div>
    </section>
  )
}
