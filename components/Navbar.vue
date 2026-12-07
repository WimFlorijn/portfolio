<script setup>
const links = [
  { to: '/', label: 'About' },
  { to: '/portfolio', label: 'Work' },
  { to: '/resume', label: 'Résumé' },
  { to: '/contact', label: 'Contact' },
]
</script>

<template>
  <nav class="navbar" aria-label="Main navigation">
    <ul class="navbar-list">
      <li v-for="link in links" :key="link.to">
        <NuxtLink :to="link.to" class="navbar-link">{{ link.label }}</NuxtLink>
      </li>
    </ul>
  </nav>
</template>
