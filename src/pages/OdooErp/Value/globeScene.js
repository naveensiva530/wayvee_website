import { gsap } from 'gsap'
import {
  AmbientLight,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from 'three'
import earth from '@/assets/images/odoo/earth.webp'

const rad = (degrees) => (degrees * Math.PI) / 180

/* A globe that turns a place to the front. It only draws while something moves. */
export async function createGlobe(canvas, places) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  const texture = await new TextureLoader().loadAsync(earth)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8

  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 0.1, 20)
  camera.position.z = 4.3
  const sun = new DirectionalLight('#ffffff', 5)
  sun.position.set(-2, 2, 4)
  scene.add(sun, new AmbientLight('#cdbcff', 4))

  /* "tilt" turns to the latitude, the ball inside it to the longitude. */
  const tilt = new Group()
  const ball = new Mesh(new SphereGeometry(1, 72, 48), new MeshLambertMaterial({ map: texture }))
  const dot = new SphereGeometry(0.016, 12, 12)
  const white = new MeshBasicMaterial({ color: '#ffffff' })
  for (const { lat, lon } of places) {
    const mark = new Mesh(dot, white)
    mark.position.set(
      Math.cos(rad(lat)) * Math.cos(rad(lon)),
      Math.sin(rad(lat)),
      -Math.cos(rad(lat)) * Math.sin(rad(lon)),
    )
    ball.add(mark)
  }
  tilt.add(ball)
  scene.add(tilt)

  const draw = () => renderer.render(scene, camera)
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
      const goal = -Math.PI / 2 - rad(lon)
      const full = Math.PI * 2
      /* The shorter way round */
      const step = ((((goal - ball.rotation.y + Math.PI) % full) + full) % full) - Math.PI
      const move = { duration: seconds, ease: 'power2.inOut', overwrite: true }
      gsap.to(tilt.rotation, { x: rad(lat), ...move })
      gsap.to(ball.rotation, { y: ball.rotation.y + step, ...move, onUpdate: draw, onComplete: draw })
    },
    dispose() {
      gsap.killTweensOf([tilt.rotation, ball.rotation])
      watcher.disconnect()
      texture.dispose()
      ball.geometry.dispose()
      ball.material.dispose()
      dot.dispose()
      white.dispose()
      renderer.dispose()
    },
  }
}
