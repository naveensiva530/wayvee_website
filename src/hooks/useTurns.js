import { useEffect, useRef, useState } from 'react'

const SECONDS = 3

/* Goes from item to item by itself while "ref" is on screen, and waits while the visitor points at it.
   Spread "hold" on the element that has the ref. */
export default function useTurns(count) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const [resting, setResting] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setSeen(entries.at(-1).isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!seen || resting || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setTimeout(() => setActive((active + 1) % count), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [active, seen, resting, count])

  const hold = {
    onPointerEnter: (event) => event.pointerType === 'mouse' && setResting(true),
    onPointerLeave: () => setResting(false),
    onFocus: () => setResting(true),
    onBlur: () => setResting(false),
  }

  return { ref, active, setActive, hold }
}
