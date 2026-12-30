import { useEffect } from 'react'

/** Sets --mx and --my (-1 to 1) on the scene, following the mouse smoothly. */
export default function useMouseDepth(ref) {
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reduced) return

    const scene = ref.current
    const target = { x: 0, y: 0 }
    const now = { x: 0, y: 0 }
    let frame = 0

    const step = () => {
      now.x += (target.x - now.x) * 0.08
      now.y += (target.y - now.y) * 0.08
      scene.style.setProperty('--mx', now.x.toFixed(4))
      scene.style.setProperty('--my', now.y.toFixed(4))
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.002
      frame = moving ? requestAnimationFrame(step) : 0
    }
    const aim = (x, y) => {
      target.x = x
      target.y = y
      if (!frame) frame = requestAnimationFrame(step)
    }
    const onMove = (event) =>
      aim((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1)
    const onLeave = () => aim(0, 0)

    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [ref])
}
