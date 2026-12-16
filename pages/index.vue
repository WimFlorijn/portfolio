<script setup>
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, ScanLine, TextSearch } from '@lucide/vue'

const description = 'I’m Wim Florijn, a machine learning engineer in Apeldoorn. I build tools that make maps, images, and search data easier to use.'
useSeoMeta({ description, ogTitle: 'Wim Florijn · Machine Learning Engineer', ogDescription: description })

const focus = [
  { title: 'Computer vision', detail: 'Teaching computers to read what’s in old maps, photos, and drawings.', icon: ScanLine },
  { title: 'Language & search', detail: 'Making it easier to find answers with the words you’d actually use.', icon: TextSearch },
  { title: 'Market intelligence', detail: 'Finding patterns in what people search for and what changes over time.', icon: ChartNoAxesCombined },
]
</script>

<template>
  <article class="about active">
    <header class="hero">
      <NeuralBackground />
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
