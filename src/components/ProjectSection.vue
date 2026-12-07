<script setup>
import { computed, ref } from 'vue'
import ProjectCard from './ProjectCard.vue'
import { projects } from '@/data/projects'

const showAll = ref(false)

const featuredCount = computed(() => projects.filter((project) => project.featured).length)
const hiddenCount = computed(() => projects.length - featuredCount.value)
</script>

<template>
  <section class="projects" id="projects">
    <div class="container">
      <h2 class="section-title reveal">Featured Projects</h2>

      <div class="projects-grid">
        <ProjectCard
          v-for="(project, i) in projects"
          :key="project.title"
          :title="project.title"
          :description="project.description"
          :tech="project.tech"
          :live-link="project.liveLink"
          :code-link="project.codeLink"
          :image="project.image"
          :class="[
            'reveal',
            `reveal-delay-${(i % 4) + 1}`,
            { 'is-hidden': !showAll && !project.featured },
          ]"
        />
      </div>

      <div v-if="hiddenCount" class="projects-more reveal reveal-delay-2">
        <button class="btn secondary" :aria-expanded="showAll" @click="showAll = !showAll">
          {{ showAll ? 'Show fewer projects' : `Show all ${projects.length} projects` }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding: 6rem 0;
  background: var(--bg-color);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
}

.projects-grid :deep(.is-hidden) {
  display: none;
}

.projects-more {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}

.projects-more .btn {
  padding: 0.9rem 2rem;
}

@media (max-width: 768px) {
  .projects-more .btn {
    width: 100%;
  }
}
</style>
