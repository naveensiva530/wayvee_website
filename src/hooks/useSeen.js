import { useEffect, useState } from 'react'

/* True once this share of the element has scrolled into view, and stays true. */
export default function useSeen(ref, share = 0.35) {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        /* A busy browser can report several changes at once, so look at all of them. */
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold: share },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, share])

  return seen
}
