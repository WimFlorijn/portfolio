<script setup>
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, ScanLine, TextSearch } from '@lucide/vue'

const description = 'I’m Wim Florijn, a machine learning engineer in Apeldoorn. I build tools that make maps, images, and search data easier to use.'
useSeoMeta({ description, ogTitle: 'Wim Florijn · Machine Learning Engineer', ogDescription: description })

const focus = [
  { title: 'Computer vision', detail: 'Teaching computers to read what’s in old maps, photos, and drawings.', icon: ScanLine },
  { title: 'Language & search', detail: 'Making it easier to find answers with the words you’d actually use.', icon: TextSearch },
  { title: 'Market intelligence', detail: 'Finding patterns in what people search for and what changes over time.', icon: ChartNoAxesCombined },
]

const survey = ref(null)
let reducedMotion
let pointerFrame = 0

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  for (const ring of survey.value.querySelectorAll('i')) {
    ring.style.setProperty('--ring-shape-first', randomRingShape())
    ring.style.setProperty('--ring-shape-second', randomRingShape())
  }
})

function randomRingShape() {
  return Array.from({ length: 4 }, () => `${(46 + Math.random() * 4).toFixed(1)}%`).join(' ')
}

function moveSurvey(event) {
  if (event.pointerType !== 'mouse' || reducedMotion?.matches) return

  const { currentTarget, clientX, clientY } = event
  cancelAnimationFrame(pointerFrame)
  pointerFrame = requestAnimationFrame(() => {
    const artwork = survey.value
    const bounds = currentTarget.getBoundingClientRect()
    const size = artwork.offsetWidth
    const dx = clientX - (bounds.left + artwork.offsetLeft + size / 2)
    const dy = clientY - (bounds.top + artwork.offsetTop)
    const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / (size * .72))

    if (!proximity) {
      resetSurvey()
      return
    }

    artwork.style.setProperty('--survey-x', `${dx * proximity * .52}px`)
    artwork.style.setProperty('--survey-y', `${dy * proximity * .52}px`)
  })
}

function resetSurvey() {
  cancelAnimationFrame(pointerFrame)
  survey.value?.removeAttribute('style')
}

onBeforeUnmount(resetSurvey)
</script>

<template>
  <article class="about active">
    <header class="hero" @pointermove.passive="moveSurvey" @pointerleave="resetSurvey" @pointercancel="resetSurvey">
      <div ref="survey" class="hero-survey" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div class="hero-content">
        <p class="eyebrow"><span class="signal" /> Machine Learning Engineer</p>
        <h1>I build AI for<br><em>real-world work.</em></h1>
        <p class="hero-intro">I’m Wim. I build tools that read old maps, find answers in everyday language, and show how markets are changing.</p>
        <div class="action-row">
          <NuxtLink to="/contact" class="action action-gold">Get in touch <ArrowUpRight :size="16" aria-hidden="true" /></NuxtLink>
          <NuxtLink to="/portfolio" class="action action-quiet">See projects <ArrowRight :size="16" aria-hidden="true" /></NuxtLink>
        </div>
      </div>
    </header>

    <section class="page-section" aria-labelledby="focus">
      <div class="section-heading">
        <h2 id="focus" class="h3">What I work on</h2>
        <NuxtLink class="text-link" to="/resume#skills">Skills <ArrowRight :size="15" aria-hidden="true" /></NuxtLink>
      </div>
      <ul class="focus-grid">
        <li v-for="item in focus" :key="item.title" class="focus-card">
          <component :is="item.icon" :size="23" aria-hidden="true" />
          <h3>{{ item.title }}</h3>
          <p>{{ item.detail }}</p>
        </li>
      </ul>
    </section>
  </article>
</template>
