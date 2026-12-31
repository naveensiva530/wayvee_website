import { useEffect } from 'react'

/* Out of sight the endless CSS animations inside the element rest (see global.css),
   or they would slow down the scrolling of the whole page. */
export default function useResting(ref) {
  useEffect(() => {
    const element = ref.current
    const observer = new IntersectionObserver((entries) => {
      element.toggleAttribute('data-resting', !entries.at(-1).isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
}
