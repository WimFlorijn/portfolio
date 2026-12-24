<script setup>
import { ArrowRight, ArrowUpRight, Compass, Lightbulb, Route } from '@lucide/vue'

const description = 'I’m Wim Florijn, an AI consultant in Apeldoorn. I work with tools that make maps, images, and search data easier to use.'
useSeoMeta({ description, ogTitle: 'Wim Florijn · AI Consultant', ogDescription: description })

const focus = [
  { title: 'AI strategy', detail: 'Helping organizations decide where AI is worth using, and where it isn’t.', icon: Compass },
  { title: 'Solution design', detail: 'Turning a practical problem into a clear plan for data and AI.', icon: Lightbulb },
  { title: 'From idea to use', detail: 'Guiding AI projects from a first experiment to something people use every day.', icon: Route },
]
</script>

<template>
  <article class="about active">
    <header class="hero">
      <NeuralBackground />
      <div class="hero-content">
        <p class="eyebrow"><span class="signal" /> AI Consultant</p>
        <h1>I use AI for<br><em>real-world work.</em></h1>
        <p class="hero-intro">I’m Wim. I work with tools that read old maps, find answers in everyday language, and show how markets are changing.</p>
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
