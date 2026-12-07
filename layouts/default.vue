<script setup>
import { profile } from '~/data/profile'

useHead({
  titleTemplate: title => title ? `${title} | ${profile.name}` : `${profile.name} | ${profile.role}`,
})
useSeoMeta({
  ogType: 'website',
  ogSiteName: profile.name,
  ogImage: 'https://wimflorijn.nl/images/my-profile-picture.webp',
  twitterCard: 'summary',
})
</script>

<template>
  <a class="skip-link" href="#page-content">Skip to content</a>
  <div class="site-shell">
    <Sidebar />
    <div class="main-content">
      <Navbar />
      <main id="page-content" tabindex="-1">
        <slot />
      </main>
    </div>
  </div>
</template>
