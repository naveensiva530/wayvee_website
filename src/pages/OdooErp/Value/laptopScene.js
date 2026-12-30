import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { drawDashboard, loadMenuIcons, SCREEN } from './dashboard'

/* The laptop, in scene units. */
const WIDTH = 3.2
const DEPTH = 2.15
const BASE_HEIGHT = 0.1
const LID_HEIGHT = 0.05
const CORNER = 0.14
const OPEN_ANGLE = (108 * Math.PI) / 180

/* Seconds */
const LID_TIME = 1.5
const SCREEN_START = 0.9
const SCREEN_TIME = 1.3
const END = SCREEN_START + SCREEN_TIME

/* A flat slab with round corners and a small polished edge. Lies on the ground (y = 0). */
function slab(width, depth, height, corner, bevel = 0.012) {
  const x = width / 2 - bevel
  const y = depth / 2 - bevel
  const shape = new Shape()
  shape.moveTo(-x + corner, -y)
  shape.lineTo(x - corner, -y)
  shape.absarc(x - corner, -y + corner, corner, -Math.PI / 2, 0)
  shape.lineTo(x, y - corner)
  shape.absarc(x - corner, y - corner, corner, 0, Math.PI / 2)
  shape.lineTo(-x + corner, y)
  shape.absarc(-x + corner, y - corner, corner, Math.PI / 2, Math.PI)
  shape.lineTo(-x, -y + corner)
  shape.absarc(-x + corner, -y + corner, corner, Math.PI, Math.PI * 1.5)
  const geometry = new ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  })
  geometry.rotateX(-Math.PI / 2)
  geometry.translate(0, bevel, 0)
  return geometry
}

/* Five rows of keys and a bottom row with the space bar: [centre x, centre z, width]. */
function keyPlaces(width, depth) {
  const gap = 0.028
  const rowDepth = depth / 6
  const places = []
  for (let row = 0; row < 6; row++) {
    const units =
      row === 5 ? [1, 1, 1, 1.25, 5.25, 1.25, 1, 1, 1] : row % 2 ? [1.6, ...Array(12).fill(1)] : [...Array(12).fill(1), 1.6]
    const unit = width / units.reduce((sum, size) => sum + size)
    let left = -width / 2
    for (const size of units) {
      places.push([left + (size * unit) / 2, (row + 0.5) * rowDepth - depth / 2, size * unit - gap])
      left += size * unit
    }
  }
  return { places, keyDepth: rowDepth - gap }
}

/* A soft dark spot, so the laptop stands on the ground instead of floating. */
function groundTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(128, 128, 20, 128, 128, 128)
  gradient.addColorStop(0, 'rgb(8 24 112 / 0.42)')
  gradient.addColorStop(0.55, 'rgb(8 24 112 / 0.16)')
  gradient.addColorStop(1, 'rgb(8 24 112 / 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 256, 256)
  return new CanvasTexture(canvas)
}

function buildLaptop(screenTexture) {
  const metal = new MeshStandardMaterial({ color: '#c4c8d4', metalness: 1, roughness: 0.34 })
  const dark = new MeshStandardMaterial({ color: '#15161c', metalness: 0.4, roughness: 0.55 })
  const keyMaterial = new MeshStandardMaterial({ color: '#101117', metalness: 0, roughness: 0.75 })
  /* Not lit, because glass seen straight from the front would reflect white. */
  const glass = new MeshBasicMaterial({ color: '#0b0c12' })
  const laptop = new Group()

  const base = new Mesh(slab(WIDTH, DEPTH, BASE_HEIGHT, CORNER), metal)
  laptop.add(base)

  /* Keyboard: a dark tray with one key geometry, stretched to each key's width. */
  const trayWidth = 2.76
  const trayDepth = 1.02
  const trayZ = -0.38
  const tray = new Mesh(slab(trayWidth + 0.06, trayDepth + 0.05, 0.01, 0.05, 0.002), dark)
  tray.position.set(0, BASE_HEIGHT - 0.004, trayZ)
  laptop.add(tray)

  const { places, keyDepth } = keyPlaces(trayWidth, trayDepth)
  const keyWidth = 0.18
  const keys = new InstancedMesh(
    new RoundedBoxGeometry(keyWidth, 0.022, keyDepth, 3, 0.01),
    keyMaterial,
    places.length,
  )
  const matrix = new Matrix4()
  places.forEach(([x, z, width], index) => {
    matrix.makeScale(width / keyWidth, 1, 1).setPosition(x, BASE_HEIGHT + 0.014, z + trayZ)
    keys.setMatrixAt(index, matrix)
  })
  laptop.add(keys)

  const trackpad = new Mesh(
    slab(1.15, 0.68, 0.006, 0.05, 0.002),
    new MeshStandardMaterial({ color: '#aeb3c2', metalness: 0.9, roughness: 0.24 }),
  )
  trackpad.position.set(0, BASE_HEIGHT + 0.001, 0.62)
  laptop.add(trackpad)

  /* The place to put a finger and lift the lid. */
  const notch = new Mesh(new RoundedBoxGeometry(0.5, 0.03, 0.03, 3, 0.012), dark)
  notch.position.set(0, BASE_HEIGHT - 0.012, DEPTH / 2 - 0.008)
  laptop.add(notch)

  const hinge = new Mesh(new CylinderGeometry(0.045, 0.045, WIDTH * 0.8, 24), dark)
  hinge.rotation.z = Math.PI / 2
  hinge.position.set(0, BASE_HEIGHT, -DEPTH / 2 + 0.03)
  laptop.add(hinge)

  /* The lid turns around the hinge. Closed, it lies on the base with its screen facing down. */
  const lid = new Group()
  lid.position.set(0, BASE_HEIGHT + 0.012, -DEPTH / 2 + 0.03)
  const shell = new Mesh(slab(WIDTH, DEPTH - 0.03, LID_HEIGHT, CORNER), metal)
  shell.position.set(0, 0.02, DEPTH / 2 - 0.03)
  lid.add(shell)

  const face = new Mesh(slab(WIDTH - 0.07, DEPTH - 0.1, 0.008, CORNER - 0.03, 0.002), glass)
  face.position.set(0, 0.014, DEPTH / 2 - 0.03)
  lid.add(face)

  const displayWidth = WIDTH - 0.2
  const display = new Mesh(
    new PlaneGeometry(displayWidth, (displayWidth * SCREEN.height) / SCREEN.width),
    new MeshBasicMaterial({ map: screenTexture, toneMapped: false }),
  )
  display.rotation.x = Math.PI / 2
  display.position.set(0, 0.012, DEPTH / 2 - 0.02)
  lid.add(display)
  laptop.add(lid)

  return { laptop, lid }
}

const easeOut = (time) => 1 - (1 - Math.min(1, Math.max(0, time))) ** 3

/* Builds the 3D laptop in the canvas. Returns the functions to open it and to clean up. */
export async function createLaptopScene(canvas, { still }) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    /* Without a graphics card this would make the page slow, so it fails instead. */
    failIfMajorPerformanceCaveat: true,
  })
  /* At least 1.25, for smooth edges on normal screens. */
  renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.25), 2))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new Scene()
  const generator = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  scene.environment = generator.fromScene(room, 0.03).texture
  room.dispose()
  generator.dispose()
  const light = new DirectionalLight('#ffffff', 1.6)
  light.position.set(-3, 5, 4)
  scene.add(light)

  const camera = new PerspectiveCamera(26, 1, 0.1, 50)
  camera.position.set(0, 2.2, 6.9)
  camera.lookAt(0, 0.8, 0)

  /* The screen is drawn at twice its size, so it stays sharp. */
  const drawing = document.createElement('canvas')
  drawing.width = SCREEN.width * 2
  drawing.height = SCREEN.height * 2
  const context = drawing.getContext('2d')
  context.scale(2, 2)
  const texture = new CanvasTexture(drawing)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
  const icons = await loadMenuIcons()
  drawDashboard(context, icons, 0)

  const { laptop, lid } = buildLaptop(texture)
  scene.add(laptop)

  const ground = new Mesh(
    new PlaneGeometry(3.9, 2.9),
    new MeshBasicMaterial({ map: groundTexture(), transparent: true, depthWrite: false }),
  )
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.01
  scene.add(ground)

  let openedAt = null
  let drawn = 0
  let visible = false

  const draw = (now) => {
    const time = openedAt === null ? 0 : still ? END : (now - openedAt) / 1000
    lid.rotation.x = -OPEN_ANGLE * easeOut(time / LID_TIME)

    const progress = Math.min(1, Math.max(0, (time - SCREEN_START) / SCREEN_TIME))
    if (progress !== drawn) {
      drawn = progress
      drawDashboard(context, icons, progress)
      texture.needsUpdate = true
    }
    renderer.render(scene, camera)
    if (time >= END) renderer.setAnimationLoop(null)
  }

  /* Only draws while the laptop is opening and on the screen. */
  const update = () => renderer.setAnimationLoop(visible && openedAt !== null ? draw : null)

  const resize = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = canvas
    if (!clientWidth || !clientHeight) return
    renderer.setSize(clientWidth, clientHeight, false)
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
    draw(performance.now())
  })
  resize.observe(canvas)

  const sight = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting
    update()
  })
  sight.observe(canvas)

  return {
    open() {
      if (openedAt !== null) return
      openedAt = performance.now()
      update()
    },
    dispose() {
      renderer.setAnimationLoop(null)
      resize.disconnect()
      sight.disconnect()
      scene.traverse((object) => {
        object.geometry?.dispose()
        object.material?.map?.dispose()
        object.material?.dispose()
      })
      scene.environment.dispose()
      renderer.dispose()
    },
  }
}
