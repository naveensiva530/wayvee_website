import {
  CapsuleGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Shape,
} from 'three'

/* A flat, slightly thick part drawn from its corners, [forward, sideways]. */
const plate = (corners, depth) => {
  const shape = new Shape()
  corners.forEach(([x, y], index) => (index ? shape.lineTo(x, y) : shape.moveTo(x, y)))
  return new ExtrudeGeometry(shape, { depth, bevelEnabled: false })
}

/* A small passenger plane, one unit long. The nose points to +x, the top to +y.
   "shadow" is the same plane pressed flat, to lie on the ground below it. */
export function createPlane() {
  const body = new MeshLambertMaterial({ color: '#bdbacf' })
  const accent = new MeshLambertMaterial({ color: '#7028e0' })
  const dark = new MeshBasicMaterial({ color: '#050a2c', transparent: true, opacity: 0.4, depthWrite: false })

  const fuselage = new CapsuleGeometry(0.062, 0.86, 8, 20).rotateZ(-Math.PI / 2)
  const wings = [
    [0.16, 0],
    [-0.13, 0.48],
    [-0.21, 0.48],
    [-0.08, 0],
    [-0.21, -0.48],
    [-0.13, -0.48],
  ]
  const wing = plate(wings, 0.018).rotateX(Math.PI / 2).translate(0, -0.012, 0)
  const tailWing = plate(
    wings.map(([x, y]) => [x * 0.42 - 0.38, y * 0.4]),
    0.014,
  )
    .rotateX(Math.PI / 2)
    .translate(0, 0.03, 0)
  const fin = plate(
    [
      [-0.27, 0.04],
      [-0.42, 0.25],
      [-0.5, 0.25],
      [-0.45, 0.04],
    ],
    0.018,
  ).translate(0, 0, -0.009)
  const engine = new CylinderGeometry(0.03, 0.024, 0.13, 14).rotateZ(-Math.PI / 2)
  const engines = [engine.clone().translate(0.05, -0.05, 0.17), engine.translate(0.05, -0.05, -0.17)]

  const plane = new Group()
  const shadow = new Group()
  for (const part of [fuselage, wing, tailWing]) {
    plane.add(new Mesh(part, body))
  }
  for (const part of [fin, ...engines]) plane.add(new Mesh(part, accent))
  for (const part of [fuselage, wing, tailWing]) shadow.add(new Mesh(part, dark))

  return {
    plane,
    shadow,
    dispose() {
      for (const thing of [fuselage, wing, tailWing, fin, ...engines, body, accent, dark]) thing.dispose()
    },
  }
}
