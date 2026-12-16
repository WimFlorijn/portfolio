<script setup>
const canvas = ref(null)
const { sin, cos, PI } = Math
const size = 440

// Local coordinates point up, with the rim of the bell at y = 0.
function draw(ctx, phase, interest) {
  const pulse = (1 + sin(phase)) / 2
  const width = 55 - 13 * pulse
  const height = 48 + 12 * pulse
  const glow = ctx.createRadialGradient(0, -18, 0, 0, -18, 105)
  glow.addColorStop(0, '#fff0ad99')
  glow.addColorStop(.35, '#ffb84038')
  glow.addColorStop(1, '#ffac3100')
  ctx.fillStyle = glow
  ctx.fillRect(-110, -125, 220, 220)

  // Each filament carries the contraction wave down its length.
  const silk = ctx.createLinearGradient(0, 0, 0, 176)
  silk.addColorStop(0, '#ffe4a6')
  silk.addColorStop(.55, '#ffc469aa')
  silk.addColorStop(1, '#ffb84900')
  ctx.strokeStyle = silk
  for (let i = 0; i < 29; i++) {
    const spread = sin(i * 2.4)
    const length = 116 + 39 * cos(i * 4) + 22 * (1 - Math.abs(spread))
    ctx.globalAlpha = .35 + .25 * cos(i * 7) + interest * .2
    ctx.lineWidth = i % 4 ? .8 : 1.8
    ctx.beginPath()
    for (let y = -15; y < length; y += 2) {
      const t = y / length
      const wave = phase - y * .049
      const flare = 30 - 7 * sin(wave) + 9 * sin(wave + i) + interest * 14
      const x = spread * flare * (1 - .5 * t) + t * (24 * sin(wave * .65) + 12 * cos(i + wave))
      ctx.lineTo(x, y)
      if ((y + i * 7) % 47 === 0) {
        ctx.fillStyle = '#ffe4a6'
        ctx.fillRect(x - 1, y, 2, 2)
      }
    }
    ctx.stroke()
  }

  ctx.globalAlpha = 1
  const bell = ctx.createLinearGradient(0, -height, 0, 10)
  bell.addColorStop(0, '#fff4bdab')
  bell.addColorStop(.46, '#ffb54730')
  bell.addColorStop(1, '#ffb84580')
  ctx.fillStyle = bell
  ctx.strokeStyle = '#ffe6ad'
  ctx.lineWidth = 1.25
  ctx.beginPath()
  ctx.moveTo(-width, 0)
  ctx.bezierCurveTo(-width, -height * 1.36, width, -height * 1.36, width, 0)
  for (let i = 1; i <= 16; i++) {
    const a = i * PI / 16
    ctx.quadraticCurveTo(width * cos(a - PI / 32), 16 * sin(a), width * cos(a), 10 * sin(a))
  }
  ctx.fill()
  ctx.stroke()

  ctx.lineWidth = .85
  for (let i = 0; i <= 32; i++) {
    const a = i * PI / 16
    const x = width * cos(a)
    ctx.globalAlpha = i < 16 ? .62 : .22
    ctx.beginPath()
    ctx.moveTo(0, -height)
    ctx.bezierCurveTo(.72 * x, -height * .94, .88 * x, -height * .6, x, 10 * sin(a))
    ctx.stroke()
    ctx.fillStyle = '#fff6cb'
    ctx.beginPath()
    ctx.arc(.91 * x, -8 + 11 * sin(a), 1.4 + .7 * sin(i + phase), 0, 2 * PI)
    ctx.fill()
  }
}

let dispose
onMounted(() => {
  const el = canvas.value
  const ctx = el.getContext('2d')
  if (!ctx) return

  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const options = { signal: events.signal, passive: true }
  let x, y, scale, frame, last
  let heading = -.55
  let time = 0
  let phase = 0
  let pointer

  function resize() {
    scale = Math.min(1.12, innerWidth / 720 + .08, innerHeight / 450)
    const ratio = Math.min(devicePixelRatio, 2)
    el.width = el.height = Math.round(size * ratio * scale)
    el.style.width = el.style.height = size * scale + 'px'
    if (x === undefined || motion.matches) {
      const hero = el.closest('article').querySelector('.hero').getBoundingClientRect()
      x = hero.right - hero.width * .15
      y = Math.max(70, Math.min(innerHeight - 70, hero.top + hero.height * .4))
    }
    restart()
  }

  function animate(now) {
    const dt = Math.min(.05, (now - last) / 1000)
    last = now
    time += dt
    const interest = pointer ? Math.max(0, Math.min(1, (pointer.until - now) / 900)) : 0
    phase += dt * (2.65 + interest * 1.65)
    let tx = innerWidth * (.5 + .37 * cos(time * .31 + .9))
    let ty = innerHeight * (.49 + .32 * sin(time * .47 - 1.3))
    if (interest) {
      tx += (pointer.x - tx) * interest
      ty += (pointer.y - ty) * interest
    }

    const turn = Math.atan2(ty - y, tx - x) + PI / 2 - heading
    heading += Math.atan2(sin(turn), cos(turn)) * dt * (2 + interest * 2)
    const distance = Math.hypot(tx - x, ty - y)
    const speed = Math.min(85 * scale + 300 * interest, Math.max(0, distance - 44 * scale) * 2)
    const step = speed * dt * (1 + .55 * cos(phase)) * Math.max(0, cos(turn))
    const margin = 60 * scale
    x = Math.max(margin, Math.min(innerWidth - margin, x + step * sin(heading)))
    y = Math.max(margin, Math.min(innerHeight - margin, y - step * cos(heading)))

    ctx.resetTransform()
    ctx.clearRect(0, 0, el.width, el.height)
    ctx.translate(el.width / 2, el.height / 2)
    ctx.scale(el.width / size, el.width / size)
    ctx.rotate(heading + .09 * sin(phase))
    draw(ctx, phase, interest)
    el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    if (!motion.matches) frame = requestAnimationFrame(animate)
  }

  function restart() {
    cancelAnimationFrame(frame)
    last = performance.now()
    animate(last)
  }

  function follow(event) {
    pointer = { x: event.clientX, y: event.clientY, until: performance.now() + 2300 }
  }

  window.addEventListener('pointermove', follow, options)
  window.addEventListener('pointerdown', follow, options)
  window.addEventListener('resize', resize, options)
  motion.addEventListener('change', restart, options)
  resize()
  dispose = () => {
    events.abort()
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
  position: fixed;
  inset: 0 auto auto 0;
  z-index: 4;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: .72;
}
@media (max-width: 720px) {
  canvas { opacity: .48; }
}
</style>
