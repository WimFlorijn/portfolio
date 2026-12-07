<script setup>
import { ChevronDown, Code2, Mail, MapPin, SquareArrowOutUpRight } from '@lucide/vue'
import { profile } from '~/data/profile'

const expanded = ref(false)

const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'LinkedIn', value: profile.name, href: profile.linkedIn, icon: SquareArrowOutUpRight },
  { label: 'GitHub', value: 'WimFlorijn', href: profile.github, icon: Code2 },
  { label: 'Based in', value: profile.location, icon: MapPin },
]
</script>

<template>
  <aside class="sidebar" :class="{ active: expanded }" aria-label="Profile">
    <div class="sidebar-content">
      <div class="sidebar-info">
        <figure class="avatar-box">
          <img src="/images/my-profile-picture.webp" alt="Wim Florijn" width="360" height="360"
               fetchpriority="high">
        </figure>

        <div class="info-content">
          <NuxtLink to="/" class="name">{{ profile.name }}</NuxtLink>
          <p class="title">{{ profile.role }}</p>
        </div>

        <button type="button" class="info_more-btn" aria-controls="profile-contacts" :aria-expanded="expanded"
                :aria-label="expanded ? 'Hide contacts' : 'Show contacts'" @click="expanded = !expanded">
          <span>{{ expanded ? 'Hide contacts' : 'Show contacts' }}</span>
          <ChevronDown :size="16" aria-hidden="true" />
        </button>
      </div>

      <div id="profile-contacts" class="sidebar-info_more">
        <div class="separator" />
        <ul class="contacts-list">
          <li v-for="contact in contacts" :key="contact.label" class="contact-item">
            <div class="icon-box"><component :is="contact.icon" :size="17" aria-hidden="true" /></div>
            <div class="contact-info">
              <p class="contact-title">{{ contact.label }}</p>
              <a v-if="contact.href" :href="contact.href" class="contact-link">{{ contact.value }}</a>
              <address v-else>{{ contact.value }}</address>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </aside>
</template>
