<script setup>
defineProps({ error: { type: Object, required: true } })
</script>

<template>
  <NuxtLayout>
    <article class="active">
      <header class="page-header">
        <h1 class="h2 article-title">{{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}</h1>
        <p>Head back to the homepage to pick up where you left off.</p>
      </header>
      <button type="button" class="action action-gold" @click="clearError({ redirect: '/' })">Back to home</button>
    </article>
  </NuxtLayout>
</template>
