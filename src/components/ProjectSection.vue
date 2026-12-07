<script setup>
import { computed, ref } from 'vue'
import ProjectCard from './ProjectCard.vue'
import { projects } from '@/data/projects'

const showAll = ref(false)

const featured = computed(() => projects.filter((project) => project.featured))
const rest = computed(() => projects.filter((project) => !project.featured))
const hiddenCount = computed(() => rest.value.length)
</script>

<template>
  <section id="projects" class="section projects">
    <div class="container">
      <header class="section-head">
        <div class="section-head-left">
          <p class="eyebrow">Selected work</p>
          <h2 class="section-title">Things I have <em>shipped</em></h2>
        </div>
        <p class="section-note">
          Nine projects, each one live or readable. Screenshots are real, taken from the running
          app.
        </p>
      </header>

      <div class="projects-grid">
        <ProjectCard
          v-for="(project, i) in featured"
          :key="project.title"
          :title="project.title"
          :description="project.description"
          :tech="project.tech"
          :live-link="project.liveLink"
          :code-link="project.codeLink"
          :image="project.image"
          :index="i + 1"
          :class="['reveal', `reveal-delay-${(i % 2) + 1}`]"
        />
      </div>

      <div v-show="showAll" id="more-projects" class="more-list">
        <div v-for="(project, i) in rest" :key="project.title" class="more-row">
          <span class="more-index">{{ String(featured.length + i + 1).padStart(2, '0') }}</span>

          <div class="more-main">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
          </div>

          <span class="more-tech">{{ project.tech.slice(0, 3).join(' / ') }}</span>

          <div class="more-links">
            <a
              v-if="project.liveLink"
              :href="project.liveLink"
              target="_blank"
              rel="noopener noreferrer"
              >Live ↗</a
            >
            <a
              v-if="project.codeLink"
              :href="project.codeLink"
              target="_blank"
              rel="noopener noreferrer"
              >Code ↗</a
            >
          </div>
        </div>
      </div>

      <div v-if="hiddenCount" class="more-action">
        <button
          class="more-toggle"
          :aria-expanded="showAll"
          aria-controls="more-projects"
          @click="showAll = !showAll"
        >
          {{ showAll ? 'Show less' : `Show ${hiddenCount} more projects` }}
          <svg
            class="chev"
            :class="{ up: showAll }"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  background: transparent;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2.25rem, 4vw, 3.5rem) clamp(1.5rem, 3vw, 2.75rem);
}

.more-list {
  margin-top: clamp(2.5rem, 5vw, 4rem);
  border-top: 1px solid var(--line);
}

.more-row {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr) auto auto;
  align-items: baseline;
  gap: 1.5rem;
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--line);
}

.more-index,
.more-tech {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.06em;
  color: var(--text-faint);
}

.more-tech {
  white-space: nowrap;
}

.more-main h3 {
  font-family: var(--font-display);
  font-size: 1.35rem;
  line-height: 1.15;
  letter-spacing: -0.015em;
}

.more-main p {
  margin-top: 0.35rem;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-secondary);
  max-width: 60ch;
}

.more-links {
  display: flex;
  gap: 1rem;
}

.more-links a {
  font-size: 0.8125rem;
  color: var(--text-primary);
  border-bottom: 1px solid var(--line-strong);
  padding-bottom: 1px;
  white-space: nowrap;
}

.more-links a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.more-action {
  display: flex;
  justify-content: center;
  margin-top: 2.5rem;
}

.more-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.2rem;
  background: transparent;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    color 0.25s var(--ease),
    border-color 0.25s var(--ease);
}

.more-toggle:hover {
  color: var(--text-primary);
  border-color: var(--text-faint);
}

.chev {
  transition: transform 0.3s var(--ease);
}

.chev.up {
  transform: rotate(180deg);
}

@media (max-width: 900px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }

  .more-row {
    grid-template-columns: 2.5rem minmax(0, 1fr);
    gap: 0.5rem 1rem;
  }

  .more-tech,
  .more-links {
    grid-column: 2;
  }

  .more-tech {
    display: none;
  }
}
</style>
