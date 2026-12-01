'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export interface DentalScene3DProps {
  variant?: 'landing' | 'links'
}

// Polynomial smooth minimum for organic anatomical blending
function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

// Smooth maximum for organic carving (occlusal fossa, grooves, furcation)
function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k)
}

function sdSphere(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  r: number
): number {
  const dx = px - cx
  const dy = py - cy
  const dz = pz - cz
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r
}

function sdRoundedBox(
  px: number,
  py: number,
  pz: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const qx = Math.abs(px) - bx
  const qy = Math.abs(py) - by
  const qz = Math.abs(pz) - bz
  const mx = Math.max(qx, 0)
  const my = Math.max(qy, 0)
  const mz = Math.max(qz, 0)
  return (
    Math.sqrt(mx * mx + my * my + mz * mz) +
    Math.min(Math.max(qx, Math.max(qy, qz)), 0) -
    r
  )
}

function sdTaperedCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r1: number,
  r2: number
): number {
  const bax = bx - ax
  const bay = by - ay
  const baz = bz - az
  const pax = px - ax
  const pay = py - ay
  const paz = pz - az
  const baDot = bax * bax + bay * bay + baz * baz
  const h = Math.min(
    Math.max((pax * bax + pay * bay + paz * baz) / baDot, 0),
    1
  )
  const dx = pax - bax * h
  const dy = pay - bay * h
  const dz = paz - baz * h
  const r = r1 + (r2 - r1) * h
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r
}

// Signed Distance Field for an Anatomical 3D Molar Tooth
function molarSDF(x: number, y: number, z: number): number {
  const neckFactor = Math.exp(-Math.pow((y + 0.08) * 2.2, 2)) * 0.12
  const wx = x * (1 + neckFactor)
  const wz = z * (1 + neckFactor)

  // 1. Main Crown Body
  let d = sdRoundedBox(wx, y - 0.56, wz, 0.52, 0.34, 0.44, 0.36)

  // 2. Cervical Trunk
  const trunk = sdRoundedBox(wx, y - 0.06, wz, 0.38, 0.24, 0.32, 0.26)
  d = smin(d, trunk, 0.18)

  // 3. Four Anatomical Occlusal Cusps
  const cuspRadius = 0.42
  const cuspY = 0.84
  const cuspX = 0.42
  const cuspZ = 0.34

  d = smin(d, sdSphere(wx, y, wz, cuspX, cuspY, cuspZ, cuspRadius), 0.2)
  d = smin(d, sdSphere(wx, y, wz, -cuspX, cuspY, cuspZ, cuspRadius), 0.2)
  d = smin(d, sdSphere(wx, y, wz, cuspX, cuspY, -cuspZ, cuspRadius), 0.2)
  d = smin(d, sdSphere(wx, y, wz, -cuspX, cuspY, -cuspZ, cuspRadius), 0.2)

  // 4. Central Occlusal Fossa & Developmental Cross Grooves
  const centralPit = sdSphere(wx, y, wz, 0, 1.38, 0, 0.44)
  d = smax(d, -centralPit, 0.14)

  const grooveX = sdTaperedCapsule(wx, y, wz, -0.65, 1.22, 0, 0.65, 1.22, 0, 0.15, 0.15)
  const grooveZ = sdTaperedCapsule(wx, y, wz, 0, 1.22, -0.52, 0, 1.22, 0.52, 0.15, 0.15)
  d = smax(d, -grooveX, 0.08)
  d = smax(d, -grooveZ, 0.08)

  // 5. Two Curved Anatomical Molar Roots
  const leftRootUpper = sdTaperedCapsule(x, y, z, -0.32, -0.05, 0.0, -0.48, -0.84, -0.04, 0.31, 0.2)
  const leftRootLower = sdTaperedCapsule(x, y, z, -0.48, -0.84, -0.04, -0.28, -1.52, -0.1, 0.2, 0.06)
  const leftRoot = smin(leftRootUpper, leftRootLower, 0.12)

  const rightRootUpper = sdTaperedCapsule(x, y, z, 0.32, -0.05, 0.0, 0.46, -0.84, 0.04, 0.31, 0.2)
  const rightRootLower = sdTaperedCapsule(x, y, z, 0.46, -0.84, 0.04, 0.26, -1.48, 0.1, 0.2, 0.06)
  const rightRoot = smin(rightRootUpper, rightRootLower, 0.12)

  d = smin(d, leftRoot, 0.18)
  d = smin(d, rightRoot, 0.18)

  // Furcation arch
  const furcation = sdSphere(x, y, z, 0, -0.78, 0, 0.25)
  d = smax(d, -furcation, 0.08)

  return d
}

function molarGradient(x: number, y: number, z: number): [number, number, number] {
  const eps = 0.0025
  const dx = molarSDF(x + eps, y, z) - molarSDF(x - eps, y, z)
  const dy = molarSDF(x, y + eps, z) - molarSDF(x, y - eps, z)
  const dz = molarSDF(x, y, z + eps) - molarSDF(x, y, z - eps)
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1
  return [dx / len, dy / len, dz / len]
}

// Smooth manifold 3D BufferGeometry using Surface Nets
function createAnatomicalToothGeometry(): THREE.BufferGeometry {
  const nx = 44
  const ny = 52
  const nz = 40

  const minX = -1.35
  const maxX = 1.35
  const minY = -1.78
  const maxY = 1.42
  const minZ = -1.2
  const maxZ = 1.2

  const dx = (maxX - minX) / (nx - 1)
  const dy = (maxY - minY) / (ny - 1)
  const dz = (maxZ - minZ) / (nz - 1)

  const field = new Float32Array(nx * ny * nz)
  const idx = (ix: number, iy: number, iz: number) => (iz * ny + iy) * nx + ix

  for (let iz = 0; iz < nz; iz++) {
    const z = minZ + iz * dz
    for (let iy = 0; iy < ny; iy++) {
      const y = minY + iy * dy
      for (let ix = 0; ix < nx; ix++) {
        const x = minX + ix * dx
        field[idx(ix, iy, iz)] = molarSDF(x, y, z)
      }
    }
  }

  const cellVertexIndex = new Int32Array(nx * ny * nz).fill(-1)
  const positions: number[] = []
  const normals: number[] = []

  const cornerOffsets = [
    [0, 0, 0],
    [1, 0, 0],
    [0, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
    [1, 0, 1],
    [0, 1, 1],
    [1, 1, 1],
  ]

  const cubeEdges = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [0, 2],
    [1, 3],
    [4, 6],
    [5, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ]

  for (let iz = 0; iz < nz - 1; iz++) {
    for (let iy = 0; iy < ny - 1; iy++) {
      for (let ix = 0; ix < nx - 1; ix++) {
        let mask = 0
        const vals = new Float32Array(8)
        for (let c = 0; c < 8; c++) {
          const [ox, oy, oz] = cornerOffsets[c]
          const v = field[idx(ix + ox, iy + oy, iz + oz)]
          vals[c] = v
          if (v < 0) mask |= 1 << c
        }

        if (mask === 0 || mask === 255) continue

        let sx = 0
        let sy = 0
        let sz = 0
        let crossings = 0

        for (let e = 0; e < 12; e++) {
          const [a, b] = cubeEdges[e]
          const va = vals[a]
          const vb = vals[b]
          if ((va < 0) !== (vb < 0)) {
            const t = va / (va - vb)
            const [ax, ay, az] = cornerOffsets[a]
            const [bx, by, bz] = cornerOffsets[b]
            sx += ax + (bx - ax) * t
            sy += ay + (by - ay) * t
            sz += az + (bz - az) * t
            crossings++
          }
        }

        let vx = minX + (ix + sx / crossings) * dx
        let vy = minY + (iy + sy / crossings) * dy
        let vz = minZ + (iz + sz / crossings) * dz

        for (let step = 0; step < 2; step++) {
          const f = molarSDF(vx, vy, vz)
          const [gx, gy, gz] = molarGradient(vx, vy, vz)
          vx -= f * gx * 0.65
          vy -= f * gy * 0.65
          vz -= f * gz * 0.65
        }

        const [nxv, nyv, nzv] = molarGradient(vx, vy, vz)
        const vId = positions.length / 3
        cellVertexIndex[idx(ix, iy, iz)] = vId
        positions.push(vx, vy, vz)
        normals.push(nxv, nyv, nzv)
      }
    }
  }

  const indices: number[] = []
  const emitQuad = (
    c00: number,
    c10: number,
    c11: number,
    c01: number,
    flip: boolean
  ) => {
    if (c00 < 0 || c10 < 0 || c11 < 0 || c01 < 0) return
    if (!flip) {
      indices.push(c00, c10, c11, c00, c11, c01)
    } else {
      indices.push(c00, c11, c10, c00, c01, c11)
    }
  }

  for (let iz = 1; iz < nz - 1; iz++) {
    for (let iy = 1; iy < ny - 1; iy++) {
      for (let ix = 1; ix < nx - 1; ix++) {
        const v0 = field[idx(ix, iy, iz)] < 0

        if (ix < nx - 1) {
          const v1 = field[idx(ix + 1, iy, iz)] < 0
          if (v0 !== v1) {
            emitQuad(
              cellVertexIndex[idx(ix, iy - 1, iz - 1)],
              cellVertexIndex[idx(ix, iy, iz - 1)],
              cellVertexIndex[idx(ix, iy, iz)],
              cellVertexIndex[idx(ix, iy - 1, iz)],
              !v0
            )
          }
        }

        if (iy < ny - 1) {
          const v1 = field[idx(ix, iy + 1, iz)] < 0
          if (v0 !== v1) {
            emitQuad(
              cellVertexIndex[idx(ix - 1, iy, iz - 1)],
              cellVertexIndex[idx(ix - 1, iy, iz)],
              cellVertexIndex[idx(ix, iy, iz)],
              cellVertexIndex[idx(ix, iy, iz - 1)],
              !v0
            )
          }
        }

        if (iz < nz - 1) {
          const v1 = field[idx(ix, iy, iz + 1)] < 0
          if (v0 !== v1) {
            emitQuad(
              cellVertexIndex[idx(ix - 1, iy - 1, iz)],
              cellVertexIndex[idx(ix, iy - 1, iz)],
              cellVertexIndex[idx(ix, iy, iz)],
              cellVertexIndex[idx(ix - 1, iy, iz)],
              !v0
            )
          }
        }
      }
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geometry.setIndex(indices)
  geometry.computeBoundingSphere()
  return geometry
}

interface OrbitingCharm {
  mesh: THREE.Mesh
  radius: number
  speed: number
  phase: number
  inclination: number
  verticalAmp: number
  baseScale: number
  spinSpeed: number
}

// Jaleco Joy + Champagne Gold Palette for playful colorful accents
const JALECO_PALETTE = [
  0xd4af37, // Ouro
  0xf4df9e, // Ouro Champagne
  0xff6b9d, // Rosa Chiclete
  0xffd166, // Amarelo Solar
  0x4cc9f0, // Azul Celeste
  0x38e4ae, // Menta Lúdica
  0xb388ff, // Lavanda Sonho
]

export default function DentalScene3D({
  variant = 'landing',
}: DentalScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isSupported, setIsSupported] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    try {
      const testCanvas = document.createElement('canvas')
      const gl =
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl')
      if (!gl) {
        setIsSupported(false)
        return
      }
    } catch {
      setIsSupported(false)
      return
    }

    const width = window.innerWidth
    const height = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0, 9.2)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)

    const masterGroup = new THREE.Group()
    scene.add(masterGroup)

    // 1. Pearlescent Iridescent 3D Anatomical Molar Tooth
    const toothGeometry = createAnatomicalToothGeometry()
    const toothMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xfffdf8),
      emissive: new THREE.Color(0x281c0e),
      emissiveIntensity: 0.16,
      roughness: 0.14,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.48,
      iridescenceIOR: 1.36,
      iridescenceThicknessRange: [140, 420],
      sheen: 0.72,
      sheenColor: new THREE.Color(0xf4df9e),
      reflectivity: 0.95,
    })

    const toothMesh = new THREE.Mesh(toothGeometry, toothMaterial)
    toothMesh.scale.setScalar(1.1)
    masterGroup.add(toothMesh)

    // 2. Luxury Gold & Rose-Gold Orbital Rings
    const goldRingMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xd4af37),
      metalness: 0.94,
      roughness: 0.18,
      emissive: new THREE.Color(0x7e5f1b),
      emissiveIntensity: 0.28,
    })

    const champagneRingMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xf4df9e),
      metalness: 0.9,
      roughness: 0.22,
      emissive: new THREE.Color(0x8c6d23),
      emissiveIntensity: 0.22,
    })

    const roseAccentRingMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xff6b9d),
      metalness: 0.72,
      roughness: 0.24,
      emissive: new THREE.Color(0x9b2852),
      emissiveIntensity: 0.28,
      transparent: true,
      opacity: 0.78,
    })

    const ringGeometry1 = new THREE.TorusGeometry(2.34, 0.025, 16, 120)
    const ringMesh1 = new THREE.Mesh(ringGeometry1, goldRingMaterial)
    ringMesh1.rotation.x = Math.PI / 2.7
    ringMesh1.rotation.y = 0.28
    masterGroup.add(ringMesh1)

    const ringGeometry2 = new THREE.TorusGeometry(2.74, 0.016, 16, 120)
    const ringMesh2 = new THREE.Mesh(ringGeometry2, champagneRingMaterial)
    ringMesh2.rotation.y = Math.PI / 3.4
    ringMesh2.rotation.x = -Math.PI / 4.8
    masterGroup.add(ringMesh2)

    const ringGeometry3 = new THREE.TorusGeometry(2.04, 0.013, 14, 100)
    const ringMesh3 = new THREE.Mesh(ringGeometry3, roseAccentRingMaterial)
    ringMesh3.rotation.x = -Math.PI / 2.2
    ringMesh3.rotation.y = -0.5
    masterGroup.add(ringMesh3)

    // 3. Playful Orbiting 3D Sparkle Charms (Stars/Diamonds & Confetti Spheres in Jaleco Colors)
    const charmStarGeo = new THREE.OctahedronGeometry(0.11, 0)
    const charmSphereGeo = new THREE.SphereGeometry(0.075, 16, 16)
    const charmMaterials: THREE.MeshStandardMaterial[] = JALECO_PALETTE.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(hex),
          emissive: new THREE.Color(hex),
          emissiveIntensity: 0.42,
          metalness: 0.55,
          roughness: 0.22,
        })
    )

    const charms: OrbitingCharm[] = []
    const charmCount = 26
    for (let i = 0; i < charmCount; i++) {
      const mat = charmMaterials[i % charmMaterials.length]
      const geo = i % 2 === 0 ? charmStarGeo : charmSphereGeo
      const mesh = new THREE.Mesh(geo, mat)
      const baseScale = 0.65 + (i % 4) * 0.22
      mesh.scale.setScalar(baseScale)
      masterGroup.add(mesh)

      charms.push({
        mesh,
        radius: 2.0 + (i % 5) * 0.34,
        speed: (i % 2 === 0 ? 1 : -1) * (0.38 + (i % 6) * 0.1),
        phase: (i / charmCount) * Math.PI * 2,
        inclination: ((i % 7) - 3) * 0.32,
        verticalAmp: 0.55 + (i % 4) * 0.28,
        baseScale,
        spinSpeed: 1.4 + (i % 5) * 0.45,
      })
    }

    // 4. Multi-Colored + Golden Twinkling Stardust Particles
    const particleCount = 110
    const particleGeometry = new THREE.BufferGeometry()
    const particlePositions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)
    const tempColor = new THREE.Color()

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.1 + Math.random() * 2.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      particlePositions[i * 3 + 2] = radius * Math.cos(phi)

      const colorHex = JALECO_PALETTE[i % JALECO_PALETTE.length]
      tempColor.setHex(colorHex)
      particleColors[i * 3] = tempColor.r
      particleColors[i * 3 + 1] = tempColor.g
      particleColors[i * 3 + 2] = tempColor.b
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    )
    particleGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(particleColors, 3)
    )

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    masterGroup.add(particles)

    // 5. Studio Lighting with Animated Colorful Rim Accents
    const ambientLight = new THREE.AmbientLight(0xfff6e8, 1.35)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(5, 7, 6)
    scene.add(keyLight)

    const goldRimLight = new THREE.DirectionalLight(0xd4af37, 2.8)
    goldRimLight.position.set(-5, -3, -4)
    scene.add(goldRimLight)

    const coralJoyLight = new THREE.PointLight(0xff6b9d, 2.6, 18)
    coralJoyLight.position.set(3.2, -2.2, 3.6)
    scene.add(coralJoyLight)

    const skyJoyLight = new THREE.PointLight(0x4cc9f0, 2.4, 18)
    skyJoyLight.position.set(-3.4, 2.8, 3.4)
    scene.add(skyJoyLight)

    // Interactive State (Mouse + Scroll + Playful Click Spin Boost)
    let targetMouseX = 0
    let targetMouseY = 0
    let currentMouseX = 0
    let currentMouseY = 0
    let targetScroll = 0
    let currentScroll = 0
    let spinBoostVelocity = 0
    let extraSpinAngle = 0
    let bounceBoost = 0

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const handleMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }

    const handleClick = () => {
      if (prefersReducedMotion) return
      spinBoostVelocity = Math.min(spinBoostVelocity + 0.14, 0.28)
      bounceBoost = 1
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('click', handleClick, { passive: true })
    handleScroll()

    let animationFrameId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const elapsed = clock.getElapsedTime()
      const isDesktop = window.innerWidth >= 1024

      currentMouseX += (targetMouseX - currentMouseX) * 0.07
      currentMouseY += (targetMouseY - currentMouseY) * 0.07
      currentScroll += (targetScroll - currentScroll) * 0.08

      // Smoothly decay click celebration boost
      extraSpinAngle += spinBoostVelocity
      spinBoostVelocity *= 0.94
      bounceBoost *= 0.92

      if (variant === 'landing' && isDesktop) {
        const baseOffsetX = Math.cos(currentScroll * Math.PI * 1.55) * 2.2
        const baseOffsetY = 0.12 + Math.sin(currentScroll * Math.PI * 2.1) * 0.38
        masterGroup.position.x = baseOffsetX + currentMouseX * 0.34
        masterGroup.position.y = baseOffsetY - currentMouseY * 0.26
        masterGroup.position.z = -Math.sin(currentScroll * Math.PI) * 1.05
        masterGroup.scale.setScalar(1.04 - currentScroll * 0.12)
      } else {
        masterGroup.position.x = currentMouseX * 0.24
        masterGroup.position.y = 0.22 - currentMouseY * 0.18
        masterGroup.position.z = -1.1
        masterGroup.scale.setScalar(isDesktop ? 0.98 : 0.78)
      }

      if (!prefersReducedMotion) {
        // Lively elastic bobbing + joyful gentle breathing
        const bob =
          Math.sin(elapsed * 1.9) * 0.17 +
          Math.sin(elapsed * 3.8) * 0.03 +
          Math.sin(bounceBoost * Math.PI) * 0.22
        toothMesh.position.y = bob

        const breath = 1.1 + Math.sin(elapsed * 2.4) * 0.03 + bounceBoost * 0.08
        toothMesh.scale.set(
          breath,
          breath + Math.sin(elapsed * 2.4 + 0.6) * 0.02,
          breath
        )

        // Playful active tilt & spin
        masterGroup.rotation.y =
          elapsed * 0.42 +
          extraSpinAngle +
          currentScroll * Math.PI * 2.4 +
          currentMouseX * 0.75
        masterGroup.rotation.x =
          0.12 +
          Math.sin(elapsed * 1.1) * 0.12 +
          currentMouseY * 0.42 +
          currentScroll * 0.24
        masterGroup.rotation.z =
          Math.sin(elapsed * 1.4) * 0.1 +
          Math.sin(currentScroll * Math.PI * 1.5) * 0.14

        // Dynamic counter-rotating rings
        ringMesh1.rotation.z = elapsed * 0.55
        ringMesh1.rotation.x = Math.PI / 2.7 + Math.sin(elapsed * 0.8) * 0.16
        ringMesh2.rotation.z = -elapsed * 0.42
        ringMesh2.rotation.y = Math.PI / 3.4 + Math.cos(elapsed * 0.7) * 0.18
        ringMesh3.rotation.z = elapsed * 0.78
        ringMesh3.rotation.y = -0.5 + Math.sin(elapsed * 1.1) * 0.24

        // Orbiting playful Jaleco charms
        for (let i = 0; i < charms.length; i++) {
          const c = charms[i]
          const angle = elapsed * c.speed + c.phase
          const r = c.radius + Math.sin(elapsed * 1.6 + c.phase) * 0.16
          c.mesh.position.set(
            Math.cos(angle) * r,
            Math.sin(angle * 1.3 + c.phase) * c.verticalAmp,
            Math.sin(angle) * r * Math.cos(c.inclination)
          )
          c.mesh.rotation.x = elapsed * c.spinSpeed
          c.mesh.rotation.y = elapsed * c.spinSpeed * 1.2
          const pulse = c.baseScale * (0.82 + Math.sin(elapsed * 3.1 + c.phase) * 0.28)
          c.mesh.scale.setScalar(pulse)
        }

        // Swirling colorful stardust
        particles.rotation.y = -elapsed * 0.22
        particles.rotation.x = Math.sin(elapsed * 0.4) * 0.14

        // Softly orbiting colorful rim lights
        coralJoyLight.position.x = Math.cos(elapsed * 0.9) * 4.2
        coralJoyLight.position.y = Math.sin(elapsed * 0.7) * 3.0
        skyJoyLight.position.x = Math.cos(elapsed * 0.9 + Math.PI) * 4.2
        skyJoyLight.position.y = Math.sin(elapsed * 0.7 + 1.2) * 3.0
      }

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('click', handleClick)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      renderer.dispose()
      toothGeometry.dispose()
      toothMaterial.dispose()
      ringGeometry1.dispose()
      ringGeometry2.dispose()
      ringGeometry3.dispose()
      goldRingMaterial.dispose()
      champagneRingMaterial.dispose()
      roseAccentRingMaterial.dispose()
      charmStarGeo.dispose()
      charmSphereGeo.dispose()
      charmMaterials.forEach((m) => m.dispose())
      particleGeometry.dispose()
      particleMaterial.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [variant])

  if (!isSupported) return null

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    />
  )
}
