import { useEffect, useRef, useState } from 'react'
import earth from '@/assets/images/odoo/earth.webp'
import useResting from '@/hooks/useResting'
import { COUNTRIES } from './countries'
import styles from './Value.module.css'

/* Moves the flat map, four circles wide and two high, so that the country stands in the middle. */
const mapPlace = ({ lat, lon }) => {
  const across = (lon + 180) / 360
  const down = (90 - lat) / 180
  return `${((4 * across - 0.5) / 3) * 100}% ${(2 * down - 0.5) * 100}%`
}

const FLIGHT_SECONDS = 2

/* The 3D code is only loaded when the section is near. Until then, and where 3D does not work,
   a flat map stands in the same place, so the height of the page never changes. */
export default function Globe({ country }) {
  const canvasRef = useRef(null)
  const ref = useRef(null)
  useResting(ref)
  const [globe, setGlobe] = useState(null)
  const [flying, setFlying] = useState(false)

  useEffect(() => {
    let cancelled = false
    let created = null
    const load = async () => {
      try {
        const { createGlobe } = await import('./globeScene')
        if (cancelled) return
        created = await createGlobe(canvasRef.current, COUNTRIES, setFlying)
        if (cancelled) created.dispose()
        else setGlobe(created)
      } catch {
        /* No 3D here: the flat map stays. */
      }
    }
    /* Building the globe takes a moment, so it waits until the page has stood still for a while. */
    let timer = 0
    const wait = (place = -1, still = 0) => {
      const now = window.scrollY
      const rests = now === place ? still + 1 : 0
      if (rests === 4) load()
      else timer = setTimeout(wait, 150, now, rests)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        wait()
      },
      { rootMargin: '900px 0px' },
    )
    observer.observe(canvasRef.current)
    return () => {
      cancelled = true
      clearTimeout(timer)
      observer.disconnect()
      created?.dispose()
    }
  }, [])

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    globe?.show(country, still ? 0 : FLIGHT_SECONDS)
  }, [globe, country])

  return (
    <div ref={ref} className={styles.globe} aria-hidden="true">
      {!globe && (
        <div
          className={styles.map}
          style={{ backgroundImage: `url(${earth})`, backgroundPosition: mapPlace(country) }}
        />
      )}
      <canvas ref={canvasRef} />
      <span className={styles.pin} data-flying={flying || undefined} />
    </div>
  )
}
