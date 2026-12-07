<script setup>
import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from '@lucide/vue'
import { credentials, education, experience, profile, publications, skillGroups } from '~/data/profile'

useSeoMeta({
  title: 'Résumé',
  description: 'Wim Florijn’s experience at Kadaster and Trendata, education at the University of Twente, skills, certifications, and publications.',
})

const timelines = [
  { title: 'Experience', items: experience, icon: BriefcaseBusiness },
  { title: 'Education', items: education, icon: GraduationCap },
]
</script>

<template>
  <article class="resume active">
    <header class="page-header">
      <h1 class="h2 article-title">Résumé</h1>
      <p>My work, what I’ve learned, and what I use along the way.</p>
    </header>

    <section v-for="timeline in timelines" :key="timeline.title" class="timeline page-section">
      <div class="title-wrapper">
        <div class="icon-box"><component :is="timeline.icon" :size="21" aria-hidden="true" /></div>
        <h2 class="h3">{{ timeline.title }}</h2>
      </div>
      <ol class="timeline-list">
        <li v-for="item in timeline.items" :key="item.role" class="timeline-item">
          <h3 class="h4 timeline-item-title">{{ item.organization }}</h3>
          <p class="timeline-role">{{ item.role }}</p>
          <span>{{ item.period }}</span>
          <p v-if="item.summary" class="timeline-text">{{ item.summary }}</p>
        </li>
      </ol>
    </section>

    <section id="skills" class="page-section" aria-labelledby="skills-title">
      <div class="section-heading">
        <h2 id="skills-title" class="h3">Skills</h2>
        <a :href="profile.linkedIn" class="text-link">LinkedIn <ArrowUpRight :size="15" aria-hidden="true" /></a>
      </div>
      <div class="skills-panel">
        <div v-for="group in skillGroups" :key="group.title">
          <h3>{{ group.title }}</h3>
          <ul class="skill-chips">
            <li v-for="skill in group.items" :key="skill">{{ skill }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="page-section" aria-labelledby="credentials">
      <div class="section-heading"><h2 id="credentials" class="h3">Certifications & courses</h2></div>
      <ul class="detail-list">
        <li v-for="credential in credentials" :key="credential.title" class="detail-row">
          <div><h3>{{ credential.title }}</h3><p>{{ credential.issuer }}</p></div>
        </li>
      </ul>
    </section>

    <section id="publications" class="page-section" aria-labelledby="publications-title">
      <div class="section-heading"><h2 id="publications-title" class="h3">Publications</h2></div>
      <ul class="detail-list">
        <li v-for="publication in publications" :key="publication.title">
          <a :href="publication.url" class="detail-row detail-link">
            <div>
              <p class="work-meta">{{ publication.issuer }}</p>
              <h3>{{ publication.title }}</h3>
              <p>{{ publication.summary }}</p>
            </div>
            <ArrowUpRight :size="19" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </section>
  </article>
</template>
