import { useRef } from 'react'
import useMouseDepth from '@/hooks/useMouseDepth'
import styles from './HeroScene.module.css'

const files = import.meta.glob('@/assets/images/hero/*.webp', {
  eager: true,
  import: 'default',
})
const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]),
)

// Every piece was cut from one 1536 x 1024 picture.
// box = [left, top, right, bottom] in that picture, in pixels.
// wide = where the piece moves to on large screens, spread out around the team.
const SCENE = [0, 0, 1536, 1024]

const BALLS = [
  { name: 'ball-1', box: [115, 332, 168, 385], wide: [-205, -90, -145, -30], depth: 26 },
  { name: 'ball-2', box: [480, 111, 519, 150], wide: [150, 175, 195, 220], depth: 14 },
  { name: 'ball-3', box: [1347, 302, 1415, 371], wide: [1330, 130, 1405, 206], depth: 34 },
  { name: 'ball-4', box: [1406, 440, 1437, 471], wide: [2010, 150, 2045, 185], depth: 20 },
]

const BLURRED = [
  { box: [1330, 700, 1480, 850], wide: [1790, 660, 1970, 840], depth: 80 },
  { box: [10, 60, 80, 130], wide: [-560, 560, -440, 680], depth: 55 },
]

const RING = { box: [225, 250, 1343, 792], wide: [-90, 95, 1626, 927] }

const CARDS = [
  {
    name: 'card-chart',
    box: [202, 180, 537, 467],
    wide: [-400, 110, 36, 483],
    depth: 14,
    parts: [
      { name: 'bar-1', box: [240, 373, 306, 446], effect: 'grow' },
      { name: 'bar-2', box: [281, 354, 352, 439], effect: 'grow' },
      { name: 'bar-3', box: [324, 330, 399, 433], effect: 'grow' },
      { name: 'bar-4', box: [368, 296, 448, 425], effect: 'grow' },
      { name: 'bar-5', box: [414, 254, 499, 422], effect: 'grow' },
      { name: 'arrow', box: [249, 208, 465, 374], effect: 'draw' },
    ],
  },
  {
    name: 'card-cloud',
    box: [590, 44, 856, 268],
    wide: [1575, -170, 1894, 99],
    depth: 9,
    parts: [{ name: 'cloud', box: [613, 80, 826, 243], effect: 'pop' }],
  },
  {
    name: 'card-report',
    box: [951, 115, 1301, 350],
    wide: [1470, 225, 1925, 531],
    depth: 14,
    parts: [
      { name: 'donut', box: [978, 149, 1144, 320], effect: 'spin' },
      { name: 'line-1', box: [1140, 195, 1271, 243], effect: 'draw' },
      { name: 'line-2', box: [1138, 225, 1268, 274], effect: 'draw' },
      { name: 'line-3', box: [1135, 256, 1241, 304], effect: 'draw' },
    ],
  },
]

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

export default function HeroScene() {
  const ref = useRef(null)
  useMouseDepth(ref)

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

      {CARDS.map(({ name, box, wide, depth, parts }, i) => (
        <div
          key={name}
          className={styles.layer}
          style={{
            ...placeBoth(box, wide),
            '--depth': depth,
            '--i': i,
            '--from': i === 0 ? '130%' : '-130%',
          }}
        >
          <div className={styles.cardEnter}>
            <div className={styles.cardTilt}>
              <div className={styles.cardFloat}>
                <img className={styles.glass} src={images[name]} alt="" />
                {parts.map((part, j) => (
                  <div
                    key={part.name}
                    className={styles.part}
                    style={{ ...place(part.box, box), '--j': j }}
                  >
                    <img className={styles[part.effect]} src={images[part.name]} alt="" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className={styles.floor} />

      <div
        className={`${styles.layer} ${styles.front}`}
        style={{ ...placeBoth(SCENE), '--depth': -4 }}
      >
        <img
          className={styles.people}
          src={images.people}
          alt="Three colleagues working together at a laptop"
        />
      </div>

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
