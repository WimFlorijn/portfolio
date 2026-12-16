<script setup>
const canvas = ref(null)
const { sin, cos, PI } = Math

let dispose
onMounted(() => {
  const el = canvas.value
  const ctx = el.getContext('2d')
  if (!ctx) return

  // The first pass traces the spine, the rest form a diffuse particle ribbon.
  const particles = Array.from({ length: 720 }, (_, i) => ({
    angle: 2 * PI * (i + (i < 180 ? 0 : Math.random())) / 180,
    spread: i < 180 ? 0 : Math.random() * 2 - 1,
    dust: i < 540 ? 0 : (Math.random() - .5) * .65,
    width: .55 + Math.random() * 1.12,
  }))
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const options = { signal: events.signal, passive: true }
  let w, h, radius, frame, pointer
  let last = 0
  let time = 0
  let energy = 0
  let alarm = 0
  let beat = 0
  let wander = 0
  let targetX = 0
  let targetY = 0
  // Positions relative to the resting centre, measured in body radii.
  const body = { x: 0, y: 0, vx: 0, vy: 0 }
  const core = { x: 0, y: 0, vx: 0, vy: 0 }

  function spring(part, x, y, speed, dt) {
    const damping = Math.exp(-speed * 1.45 * dt)
    part.vx = (part.vx + (x - part.x) * speed ** 2 * dt) * damping
    part.vy = (part.vy + (y - part.y) * speed ** 2 * dt) * damping
    part.x += part.vx * dt
    part.y += part.vy * dt
  }

  function draw(dt) {
    if (!radius) return
    wander -= dt
    if (wander <= 0) {
      wander = 1.6 + Math.random() * 3
      targetX = Math.random() * .58 - .36
      targetY = Math.random() * .86 - .43
    }
    const homeX = w - radius * 1.38
    const homeY = h * .49
    const dx = pointer ? (pointer.x - homeX) / radius : 0
    const dy = pointer ? (pointer.y - homeY) / radius : 0
    const distance = Math.hypot(dx - body.x, dy - body.y)
    if (pointer) pointer.age += dt
    const attention = pointer ? Math.min(1, 3 / (1 + distance)) * Math.exp(-Math.max(0, pointer.age - 2)) : 0
    alarm *= Math.exp(-dt * 3)
    energy += (attention - energy) * (1 - Math.exp(-dt * 5))
    time += dt * (1 + energy * .45 + alarm)
    beat += dt * (3.8 + .4 * sin(time * .82) + energy * 1.7 + alarm * 4)
    const thump = Math.max(0, cos(beat)) ** 14 + .48 * Math.max(0, cos(beat - 1.35)) ** 18

    // The nucleus notices movement first. The membrane follows with inertia.
    const gazeX = Math.tanh(dx - body.x)
    const gazeY = Math.tanh(dy - body.y)
    const reach = energy * .42 - alarm * .68
    spring(core, gazeX * reach + .12 * sin(time * 1.6), gazeY * reach + .1 * cos(time * 1.3), 12, dt)
    const approach = energy ** 2 * .48 - alarm * 1.25
    spring(body,
      targetX * (1 - energy) + approach * Math.tanh(dx) + .09 * sin(time),
      targetY * (1 - energy) + approach * Math.tanh(dy) + .1 * cos(time * 1.3),
      3 + alarm * 6, dt)
    const cx = homeX + radius * Math.min(.38, body.x)
    const cy = homeY + radius * body.y
    const nx = cx + radius * core.x
    const ny = cy + radius * core.y
    const size = radius * (.94 + .055 * sin(time * 2) - .23 * alarm)
    ctx.clearRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    ctx.globalAlpha = 1
    const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, size * 1.3)
    glow.addColorStop(0, '#ffdf95ee')
    glow.addColorStop(.045 + thump * .025, '#ffb54170')
    glow.addColorStop(.21, '#ff972023')
    glow.addColorStop(.65, '#ffb53c0c')
    glow.addColorStop(1, '#ffbc4100')
    ctx.fillStyle = glow
    ctx.fillRect(nx - size * 1.3, ny - size * 1.3, size * 2.6, size * 2.6)

    // Tilt each stream in 3D. A moving crest carries light along its strands.
    for (let band = 0; band < 7; band++) {
      const inner = band < 2
      const roll = band * 2.4 + time * (band % 2 ? -.19 : .23)
      const tilt = inner ? .42 * sin(time + band) : .93 + .48 * sin(time * .57 + band * 4)
      const tiltX = cos(tilt + core.y * .55)
      const tiltZ = sin(tilt + core.y * .55)
      const rx = cos(roll + core.x * .7)
      const ry = sin(roll + core.x * .7)
      const orbit = inner ? .23 + band * .115 + .035 * thump : .66 + (band - 2) * .082
      const centerX = inner ? nx : cx + radius * core.x * .28
      const centerY = inner ? ny : cy + radius * core.y * .28
      ctx.fillStyle = band % 2 ? '#ffb458' : '#ffe7ae'
      ctx.strokeStyle = '#ffcb79'
      ctx.lineWidth = .65
      ctx.beginPath()
      for (const { angle, spread, dust, width } of particles) {
        const a = angle + time * (inner ? .78 : .24) + band
        const wave = sin(3 * a + time * 1.3 + band)
        const r = orbit * (1 + spread * (.09 + .07 * wave) + .09 * wave + dust)
        const x = r * cos(a)
        const y = r * sin(a)
        const z = orbit * (.19 * cos(2 * a - time + band) + spread * .08)
        const depth = y * tiltZ + z * tiltX
        const up = y * tiltX - z * tiltZ
        const scale = size / (1 - depth * .19)
        const px = centerX + (x * rx - up * ry) * scale
        const py = centerY + (x * ry + up * rx) * scale
        const pulse = Math.max(0, cos(angle - beat * .8 + band)) ** 24
        const light = (.65 + depth * .34) * (inner ? .64 : .53)
        ctx.globalAlpha = Math.min(1, light * (.76 + pulse + energy * .24))
        const d = width * (1 + .3 * depth + pulse * .85)
        ctx.fillRect(px - d / 2, py - d / 2, d, d)
        if (spread === 0) ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.globalAlpha = .16
      ctx.stroke()
    }

    // Discharges radiate from the nucleus with each contraction.
    ctx.strokeStyle = '#ffda80'
    for (let i = 0; i < 36; i++) {
      const a = i * 2.4 + time * .24
      const length = size * (.43 + .32 * sin(i * 7 + time))
      const flash = Math.max(0, cos(beat - i * 2.7)) ** 12
      ctx.globalAlpha = .055 + .48 * flash
      ctx.beginPath()
      for (let j = 0; j <= 10; j++) {
        const t = j / 10
        const bend = .17 * sin(i + t * 5 + time) + .065 * sin(j * 17 + time * 6 + i)
        ctx.lineTo(nx + t * length * cos(a + bend), ny + t * length * sin(a + bend))
      }
      ctx.stroke()
    }
  }


  function animate(now) {
    if (now - last >= 1000 / 60 - 1) {
      draw(Math.min(.05, (now - last) / 1000))
      last = now
    }
    frame = requestAnimationFrame(animate)
  }

  function restart() {
    cancelAnimationFrame(frame)
    pointer = null
    if (motion.matches) draw(0)
    else frame = requestAnimationFrame(animate)
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio, 2)
    w = el.clientWidth
    h = el.clientHeight
    radius = Math.min(w * .23, h * .31)
    el.width = w * ratio
    el.height = h * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    draw(0)
  }

  const hero = el.parentElement
  function follow(event) {
    if (motion.matches) return
    const bounds = el.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const now = event.timeStamp
    if (pointer && radius) {
      const speed = Math.hypot(x - pointer.x, y - pointer.y) / Math.max(4, now - pointer.now)
      const distance = Math.hypot(x - w + radius * (1.38 - body.x), y - h * .49 - radius * body.y)
      if (distance < radius * 1.6 && speed > .9) alarm = Math.min(1, speed - .9)
    }
    if (event.type === 'pointerdown') alarm = 1
    pointer = { x, y, now, age: 0 }
  }
  hero.addEventListener('pointermove', follow, options)
  hero.addEventListener('pointerdown', follow, options)
  hero.addEventListener('pointerleave', () => { pointer = null }, options)
  motion.addEventListener('change', restart, options)
  const observer = new ResizeObserver(resize)
  observer.observe(el)
  resize()
  restart()
  dispose = () => {
    events.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
  }
})
onBeforeUnmount(() => dispose?.())
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" />
</template>

<style scoped>
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  mask-image: linear-gradient(90deg, #0003 40%, #0005 62%, #000 82%);
}
@media (max-width: 720px) {
  canvas { opacity: .48; }
}
</style>
