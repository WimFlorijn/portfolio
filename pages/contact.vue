<script setup>
import { ArrowUpRight, Send } from '@lucide/vue'
import { profile } from '~/data/profile'

useSeoMeta({ title: 'Contact', description: 'Get in touch with Wim Florijn by email, LinkedIn, or the contact form.' })

const status = ref('idle')

async function submitForm(event) {
  if (status.value === 'sending') return
  const form = event.currentTarget
  status.value = 'sending'
  try {
    const { sendForm } = await import('@emailjs/browser')
    await sendForm('service_ceiuds3', 'template_8uo5z3g', form, { publicKey: 'P-W7S2Z7ORBfSZdOo' })
    form.reset()
    status.value = 'sent'
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <article class="contact active">
    <header class="page-header">
      <h1 class="h2 article-title">Contact</h1>
      <p>Have an idea or something you’d like to work on together? Drop me a line.</p>
      <div class="action-row">
        <a :href="`mailto:${profile.email}`" class="action action-quiet">Email me <ArrowUpRight :size="16" aria-hidden="true" /></a>
        <a :href="profile.linkedIn" class="action action-quiet">LinkedIn <ArrowUpRight :size="16" aria-hidden="true" /></a>
      </div>
    </header>

    <section class="page-section contact-form" aria-labelledby="message-title">
      <div class="section-heading"><h2 id="message-title" class="h3">Send a message</h2></div>
      <form class="form" :aria-busy="status === 'sending'" @submit.prevent="submitForm">
        <div class="input-wrapper">
          <label for="contact-name">Name
            <input id="contact-name" type="text" name="name" class="form-input" autocomplete="name" required>
          </label>
          <label for="contact-email">Email
            <input id="contact-email" type="email" name="email" class="form-input" autocomplete="email" required>
          </label>
        </div>
        <label for="contact-message">Message
          <textarea id="contact-message" name="message" class="form-input" rows="5" required />
        </label>
        <button type="submit" class="action action-gold" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending…' : 'Send message' }} <Send :size="17" aria-hidden="true" />
        </button>
      </form>
      <p class="form-status" role="status">
        <template v-if="status === 'sent'">Message sent. Thanks for getting in touch.</template>
        <template v-else-if="status === 'error'">Your message couldn’t be sent. Please try again or email me directly.</template>
      </p>
    </section>
  </article>
</template>
