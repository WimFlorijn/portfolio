<script setup>
import { ArrowUpRight, X } from '@lucide/vue'
import { categories, projects } from '~/data/projects'

useSeoMeta({
  title: 'Work',
  description: 'Explore Wim Florijn’s work in computer vision, chatbots, and market intelligence.',
})

const route = useRoute()
const router = useRouter()
const category = ref('')
const mounted = ref(false)
const dialog = ref(null)
const heading = ref(null)
const activeProject = computed(() => mounted.value ? projects.find(project => project.slug === route.query.project) : undefined)
const visibleProjects = computed(() => category.value
  ? projects.filter(project => project.category === category.value)
  : projects)
let trigger

function selectProject(project, event) {
  trigger = event.currentTarget
  return router.replace({ query: { ...route.query, project: project.slug } })
}

function syncDialog() {
  if (activeProject.value && !dialog.value.open) dialog.value.showModal()
  if (!activeProject.value && dialog.value.open) dialog.value.close()
}

function clearProject() {
  if (route.query.project === undefined) return
  const query = { ...route.query }
  delete query.project
  return router.replace({ query })
}

function restoreFocus() {
  if (activeProject.value) clearProject()
  if (trigger?.isConnected) trigger.focus()
  else heading.value?.focus()
  trigger = undefined
}

onMounted(() => { mounted.value = true })
watch(activeProject, syncDialog, { flush: 'post' })
</script>

<template>
  <article class="portfolio active">
    <header class="page-header">
      <h1 ref="heading" class="h2 article-title" tabindex="-1">Work</h1>
      <p>From reading old maps to making sense of what people search for.</p>
    </header>

    <section aria-label="Projects">
      <div class="project-filters" role="group" aria-label="Filter projects">
        <button type="button" class="filter-chip" :aria-pressed="!category" @click="category = ''">All</button>
        <button v-for="item in categories" :key="item" type="button" class="filter-chip"
                :aria-pressed="category === item" @click="category = item">{{ item }}</button>
      </div>
      <p class="visually-hidden" role="status">{{ visibleProjects.length }} projects</p>

      <ul class="work-grid project-grid">
        <li v-for="project in visibleProjects" :key="project.slug">
          <button type="button" class="work-card" aria-haspopup="dialog" @click="selectProject(project, $event)">
            <span class="work-image">
              <img :src="project.image" alt="" width="960" height="480" loading="lazy" decoding="async">
              <span class="work-arrow"><ArrowUpRight :size="20" aria-hidden="true" /></span>
            </span>
            <span class="work-copy">
              <span class="work-meta">{{ project.organization ? `${project.organization} · ` : '' }}{{ project.category }}</span>
              <strong>{{ project.title }}</strong>
            </span>
          </button>
        </li>
      </ul>
    </section>

    <dialog ref="dialog" class="project-dialog" aria-labelledby="project-title" @close="restoreFocus"
            @click.self="clearProject">
      <div v-if="activeProject" class="dialog-panel">
        <button type="button" class="dialog-close" aria-label="Close project" autofocus @click="clearProject">
          <X :size="20" aria-hidden="true" />
        </button>
        <img :src="activeProject.image" alt="" width="960" height="480" class="dialog-image">
        <div class="dialog-copy">
          <p class="work-meta">{{ activeProject.category }}</p>
          <h2 id="project-title" class="h3">{{ activeProject.title }}</h2>
          <p>{{ activeProject.summary }}</p>
          <a v-if="activeProject.url" :href="activeProject.url" class="action action-gold">Visit project <ArrowUpRight :size="17" aria-hidden="true" /></a>
        </div>
      </div>
    </dialog>
  </article>
</template>
