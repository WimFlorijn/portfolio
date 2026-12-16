<script setup>
const canvas = ref(null)
let dispose

onMounted(() => {
  const el = canvas.value
  const ctx = el.getContext('2d')
  if (!ctx) return

  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const options = { signal: events.signal, passive: true }
  let layers, frame, pointer
  let last = 0

  function resize() {
    const ratio = Math.min(devicePixelRatio, 2)
    const w = el.clientWidth
    const h = el.clientHeight
    el.width = w * ratio
    el.height = h * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.fillStyle = ctx.strokeStyle = '#ffda80'

    // Stagger the layers so signals fan out to neighbouring neurons.
    const count = Math.ceil(w / 86)
    layers = Array.from({ length: count + 1 }, (_, i) =>
      Array.from({ length: Math.ceil(h / 68) + 1 }, (_, j) => ({
        baseX: (i + .16 * Math.sin(j * 2 + i)) * w / count,
        baseY: (j + (i % 2) * .5) * 68,
        phase: i * 1.7 + j * 2.4,
      })))
    draw(0)
  }

  function draw(t) {
    ctx.clearRect(0, 0, el.clientWidth, el.clientHeight)
    layers.forEach((layer, i) => {
      layer.forEach((node, j) => {
        const { baseX, baseY, phase } = node
        const x = baseX + 12 * Math.sin(.35 * t + phase)
        const y = baseY + 15 * Math.cos(.43 * t + phase)
        const proximity = pointer ? Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 155) : 0
        const wave = Math.max(0, Math.cos(t * 1.2 - i + j * .6)) ** 8
        node.x = x
        node.y = y
        node.light = .3 * wave + .7 * proximity

        if (i) {
          for (let k = j - 1; k <= j + 1; k++) {
            const prev = layers[i - 1][k]
            if (!prev) continue
            ctx.globalAlpha = .105 + .18 * (node.light + prev.light)
            ctx.beginPath()
            ctx.moveTo(prev.x, prev.y)
            ctx.lineTo(x, y)
            ctx.stroke()
          }
        }
        ctx.globalAlpha = .32 + .55 * node.light
        ctx.beginPath()
        ctx.arc(x, y, 1.9 + node.light * 1.6, 0, Math.PI * 2)
        ctx.fill()
      })
    })
  }

  function animate(now) {
    if (now - last >= 40) {
      draw(now / 1000)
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

  el.parentElement.addEventListener('pointermove', event => {
    if (motion.matches) return
    const bounds = el.getBoundingClientRect()
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
  }, options)
  el.parentElement.addEventListener('pointerleave', () => { pointer = null }, options)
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
  border-radius: inherit;
  z-index: -1;
  pointer-events: none;
  mask-image: radial-gradient(ellipse 75% 65% at 91% 30%, #000b, #0002 80%, #0001);
}
@media (max-width: 720px) {
  canvas { opacity: .58; }
}
</style>
