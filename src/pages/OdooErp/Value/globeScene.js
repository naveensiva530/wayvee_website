import { gsap } from 'gsap'
import {
  AmbientLight,
  Curve,
  DirectionalLight,
  Group,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import earth from '@/assets/images/odoo/earth.webp'
import { createPlane } from './plane'

const rad = (degrees) => (degrees * Math.PI) / 180

/* The point of a place on a ball with radius 1 */
const spot = ({ lat, lon }) =>
  new Vector3(
    Math.cos(rad(lat)) * Math.cos(rad(lon)),
    Math.sin(rad(lat)),
    -Math.cos(rad(lat)) * Math.sin(rad(lon)),
  )

/* The shortest way over the ground, lifted into the air between the two places. */
class Route extends Curve {
  constructor(from, to, startHeight) {
    super()
    this.from = from
    this.angle = from.angleTo(to)
    this.side = new Vector3().crossVectors(from, to).cross(from).normalize()
    this.startHeight = startHeight
    this.top = 0.06 + 0.04 * this.angle
  }

  /* The trail is measured like the flight, so that it always ends at the plane. */
  getUtoTmapping(u) {
    return u
  }

  ground(t) {
    const turn = this.angle * t
    return this.from.clone().multiplyScalar(Math.cos(turn)).addScaledVector(this.side, Math.sin(turn))
  }

  height(t) {
    return this.startHeight * (1 - t) + this.top * Math.sin(Math.PI * t)
  }

  getPoint(t) {
    return this.ground(t).multiplyScalar(1.006 + this.height(t))
  }
}

/* The canvas is 1.3 times as wide as the globe's place, so that the plane is not cut at the edge. */
const VIEW = (2 * Math.atan(1.3 * Math.tan(rad(14))) * 180) / Math.PI
const TRAIL = { steps: 120, sides: 6 }
const PLANE_SIZE = 0.34

/* A globe that turns a place to the front while a plane flies there. It only draws while something
   moves. "onFly" is told when the plane leaves (true) and when it has landed (false). */
export async function createGlobe(canvas, places, onFly) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  const texture = await new TextureLoader().loadAsync(earth)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8

  const scene = new Scene()
  const camera = new PerspectiveCamera(VIEW, 1, 0.1, 20)
  camera.position.z = 4.3
  const sun = new DirectionalLight('#ffffff', 5)
  sun.position.set(-2, 2, 4)
  scene.add(sun, new AmbientLight('#cdbcff', 4))

  /* "tilt" turns to the latitude, the ball inside it to the longitude. */
  const tilt = new Group()
  const ball = new Mesh(new SphereGeometry(1, 72, 48), new MeshLambertMaterial({ map: texture }))
  const dot = new SphereGeometry(0.016, 12, 12)
  const white = new MeshBasicMaterial({ color: '#ffffff' })
  for (const place of places) {
    const mark = new Mesh(dot, white)
    mark.position.copy(spot(place))
    ball.add(mark)
  }
  tilt.add(ball)
  scene.add(tilt)

  /* Plane, shadow and trail belong to the ball, so they turn with it and pass behind it. */
  const { plane, shadow, dispose: disposePlane } = createPlane()
  const trail = new Mesh(undefined, new MeshBasicMaterial({ color: '#d9c6ff' }))
  for (const part of [plane, shadow, trail]) {
    part.visible = false
    ball.add(part)
  }
  const flight = { t: 1, tail: 1, route: null, startSize: 0 }
  let here = null

  const sizeAt = (t) => Math.min(1, flight.startSize + t * 7, (1 - t) * 7)

  const placePlane = () => {
    const { t, tail, route } = flight
    if (!route) return
    const flying = t < 1
    plane.visible = flying
    shadow.visible = flying
    if (flying) {
      const up = route.ground(t)
      const ahead = route.getPoint(t + 0.005).sub(route.getPoint(t - 0.005)).normalize()
      const right = new Vector3().crossVectors(ahead, up).normalize()
      const size = PLANE_SIZE * Math.max(0.001, sizeAt(t))
      plane.position.copy(route.getPoint(t))
      plane.quaternion.setFromRotationMatrix(
        new Matrix4().makeBasis(ahead, new Vector3().crossVectors(right, ahead), right),
      )
      plane.rotateX(0.55 * Math.sin(Math.PI * 2 * t))
      plane.scale.setScalar(size)
      shadow.position.copy(up).multiplyScalar(1.006)
      shadow.quaternion.setFromRotationMatrix(
        new Matrix4().makeBasis(new Vector3().crossVectors(up, right), up, right),
      )
      shadow.scale.set(size, size * 0.01, size)
    }
    const first = Math.round(tail * TRAIL.steps)
    const last = Math.floor(t * TRAIL.steps)
    trail.visible = last > first
    trail.geometry.setDrawRange(first * TRAIL.sides * 6, Math.max(0, last - first) * TRAIL.sides * 6)
  }

  const draw = () => {
    placePlane()
    renderer.render(scene, camera)
  }

  const fly = (to, seconds) => {
    const flying = flight.route && flight.t < 1
    const from = flying ? flight.route.ground(flight.t) : here
    here = to
    gsap.killTweensOf(flight)
    if (!from || !seconds || from.angleTo(to) < 0.001) {
      Object.assign(flight, { t: 1, tail: 1 })
      onFly(false)
      return
    }
    /* A new choice in mid-air: the plane turns off from where it is. */
    const startHeight = flying ? flight.route.height(flight.t) : 0
    const startSize = flying ? sizeAt(flight.t) : 0
    Object.assign(flight, { t: 0, tail: 0, route: new Route(from, to, startHeight), startSize })
    trail.geometry.dispose()
    trail.geometry = new TubeGeometry(flight.route, TRAIL.steps, 0.0065, TRAIL.sides)
    onFly(true)
    gsap.to(flight, { t: 1, duration: seconds, ease: 'sine.inOut', onUpdate: draw, onComplete: () => onFly(false) })
    gsap.to(flight, { tail: 1, duration: 0.6, delay: seconds, ease: 'power1.in', onUpdate: draw, onComplete: draw })
  }

  const watcher = new ResizeObserver(() => {
    const size = canvas.clientWidth
    if (!size) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(size, size, false)
    draw()
  })
  watcher.observe(canvas)

  return {
    show({ lat, lon }, seconds) {
      fly(spot({ lat, lon }), seconds)
      const goal = -Math.PI / 2 - rad(lon)
      const full = Math.PI * 2
      /* The shorter way round */
      const step = ((((goal - ball.rotation.y + Math.PI) % full) + full) % full) - Math.PI
      const move = { duration: seconds, ease: 'power2.inOut', overwrite: true }
      gsap.to(tilt.rotation, { x: rad(lat), ...move })
      gsap.to(ball.rotation, { y: ball.rotation.y + step, ...move, onUpdate: draw, onComplete: draw })
    },
    dispose() {
      gsap.killTweensOf([tilt.rotation, ball.rotation, flight])
      watcher.disconnect()
      texture.dispose()
      ball.geometry.dispose()
      ball.material.dispose()
      dot.dispose()
      disposePlane()
      trail.geometry.dispose()
      trail.material.dispose()
      white.dispose()
      renderer.dispose()
    },
  }
}
