import { useEffect, useRef, useState } from 'react'
import photo from '@/assets/images/home/laptop.webp'
import styles from './Laptop.module.css'

/* A real 3D laptop that opens. The 3D code is only loaded when the section is near. */
export default function Laptop({ open }) {
  const canvasRef = useRef(null)
  const [scene, setScene] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    let created = null

    const load = async () => {
      try {
        const { createLaptopScene } = await import('./laptopScene')
        if (cancelled) return
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches
        created = await createLaptopScene(canvasRef.current, { still })
        if (cancelled) created.dispose()
        else setScene(created)
      } catch {
        /* No 3D support, or no connection: show a photo of the same laptop. */
        if (!cancelled) setFailed(true)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        load()
      },
      { rootMargin: '1000px 0px' },
    )
    observer.observe(canvasRef.current)

    return () => {
      cancelled = true
      observer.disconnect()
      created?.dispose()
    }
  }, [])

  useEffect(() => {
    if (open) scene?.open()
  }, [open, scene])

  if (failed) return <img src={photo} alt="" className={styles.canvas} />

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}
