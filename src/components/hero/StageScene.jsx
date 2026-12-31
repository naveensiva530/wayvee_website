import { useRef } from 'react'
import useMouseDepth from '@/hooks/useMouseDepth'
import useResting from '@/hooks/useResting'
import styles from './StageScene.module.css'

const files = import.meta.glob('@/assets/images/hero/*.webp', {
  eager: true,
  import: 'default',
})
const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]),
)

// All positions are measured on one 1536 x 1024 picture.
// box = [left, top, right, bottom] in that picture, in pixels.
// wide = where the piece moves to on large screens, spread out around the team.
const SCENE = [0, 0, 1536, 1024]

const BALLS = [
  { name: 'ball-1', box: [115, 332, 168, 385], wide: [-205, -90, -145, -30], depth: 26 },
  { name: 'ball-2', box: [480, 111, 519, 150], wide: [150, 175, 195, 220], depth: 14 },
  { name: 'ball-3', box: [1347, 302, 1415, 371], wide: [1330, 262, 1405, 338], depth: 34 },
  { name: 'ball-4', box: [1406, 440, 1437, 471], wide: [2010, 150, 2045, 185], depth: 20 },
]

const BLURRED = [
  { box: [1330, 700, 1480, 850], wide: [1790, 660, 1970, 840], depth: 80 },
  { box: [10, 60, 80, 130], wide: [-560, 560, -440, 680], depth: 55 },
]

const RING = { box: [225, 250, 1343, 792], wide: [-30, 232, 1566, 990] }

/** Position of a box inside its parent box, in %. */
function place([left, top, right, bottom], [pLeft, pTop, pRight, pBottom] = SCENE) {
  const width = pRight - pLeft
  const height = pBottom - pTop
  return {
    left: `${((left - pLeft) / width) * 100}%`,
    top: `${((top - pTop) / height) * 100}%`,
    width: `${((right - left) / width) * 100}%`,
    height: `${((bottom - top) / height) * 100}%`,
  }
}

/** Two positions for one piece; the CSS picks one by screen width. */
function placeBoth(box, wide = box) {
  const small = place(box)
  const large = place(wide)
  return Object.fromEntries(
    Object.keys(small).flatMap((key) => [
      [`--${key}`, small[key]],
      [`--wide-${key}`, large[key]],
    ]),
  )
}

/* People who stand behind the floor are all equally tall: heads and feet at these heights. */
const HEADS = 200
const FEET = 832

function standingBox(width, height) {
  const half = ((FEET - HEADS) * width) / height / 2
  return [SCENE[2] / 2 - half, HEADS, SCENE[2] / 2 + half, FEET]
}

/* picture: { src, alt } of a picture as large as the scene, with its own desk on the floor,
   or { src, alt, width, height } of standing people, who are placed behind the floor. */
export default function StageScene({ picture: { src, alt, width, height } }) {
  const ref = useRef(null)
  useMouseDepth(ref)
  useResting(ref)

  const standing = Boolean(width)
  const box = standing ? standingBox(width, height) : SCENE
  const people = (
    <div className={`${styles.layer} ${styles.front}`} style={{ ...placeBoth(box), '--depth': -4 }}>
      <img className={styles.people} src={src} alt={alt} />
    </div>
  )

  return (
    <div ref={ref} className={styles.scene}>
      <div className={styles.layer} style={{ ...placeBoth(RING.box, RING.wide), '--depth': 5 }}>
        <img className={styles.ring} src={images.ring} alt="" />
        <span className={styles.glint} style={{ maskImage: `url("${images.ring}")` }} />
      </div>

      {BALLS.map(({ name, box, wide, depth }, i) => (
        <div
          key={name}
          className={styles.layer}
          style={{ ...placeBoth(box, wide), '--depth': depth, '--i': i }}
        >
          <img className={styles.ball} src={images[name]} alt="" />
        </div>
      ))}

      {standing && people}
      <div className={styles.floor} />
      {!standing && people}

      {/* Out-of-focus balls close to the camera */}
      {BLURRED.map(({ box, wide, depth }, i) => (
        <div
          key={depth}
          className={`${styles.layer} ${styles.front} ${styles.blurred}`}
          style={{ ...placeBoth(box, wide), '--depth': depth, '--i': i }}
        >
          <img className={styles.ball} src={images['ball-3']} alt="" />
        </div>
      ))}
    </div>
  )
}
