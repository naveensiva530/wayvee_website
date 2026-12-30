import { useEffect, useRef, useState } from 'react'
import { VIDEOS } from './videos'
import styles from './Services.module.css'

/* The film of one service. It plays only while it is on screen. */
export default function Film({ id }) {
  const ref = useRef(null)
  const [onScreen, setOnScreen] = useState(false)
  const [stopped, setStopped] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const { large, small, poster } = VIDEOS[id]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => setOnScreen(entries.at(-1).isIntersecting),
      { threshold: 0.15 },
    )
    /* The row around it: the film itself is still closed before it opens. */
    observer.observe(ref.current.parentElement.parentElement)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!onScreen || stopped) return
    const video = ref.current
    /* The browser may refuse to play, for example to save power. The first picture stays. */
    video.play().catch(() => {})
    return () => video.pause()
  }, [onScreen, stopped])

  return (
    <>
      <video
        ref={ref}
        className={styles.film}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src={small} type="video/mp4" media="(max-width: 767px)" />
        <source src={large} type="video/mp4" />
      </video>
      <button
        type="button"
        className={styles.pause}
        aria-label={stopped ? 'Play video' : 'Pause video'}
        onClick={() => setStopped(!stopped)}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={stopped ? 'M8 5l11 7-11 7z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
        </svg>
      </button>
    </>
  )
}
