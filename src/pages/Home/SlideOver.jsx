import { Children, useEffect, useRef, useState } from 'react'
import styles from './SlideOver.module.css'

/* Each section inside stays in place at its end while the next one slides over it. */
export default function SlideOver({ children }) {
  const layersRef = useRef(null)
  /* The height of every section that is held now. A section is held only while the next one is
     on screen: links such as /#sap need the real place of a service. */
  const [heights, setHeights] = useState({})

  useEffect(() => {
    const layers = [...layersRef.current.children]
    const observer = new IntersectionObserver((entries) =>
      setHeights((before) => {
        const after = { ...before }
        entries.forEach(({ target, isIntersecting }) => {
          const held = layers.indexOf(target) - 1
          after[held] = isIntersecting ? layers[held].offsetHeight : 0
        })
        return after
      }),
    )
    layers.slice(1).forEach((layer) => observer.observe(layer))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={layersRef}>
      {Children.map(children, (section, index) => (
        <div
          className={`${styles.layer} ${heights[index] ? styles.held : ''}`}
          style={{ '--height': `${heights[index] ?? 0}px`, zIndex: index }}
        >
          {section}
        </div>
      ))}
    </div>
  )
}
