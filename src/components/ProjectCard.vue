<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  description: String,
  tech: Array,
  liveLink: String,
  codeLink: String,
  image: String,
})

const initials = computed(() =>
  (props.title || '')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase(),
)
</script>

<template>
  <div class="project-card">
    <div class="image-wrapper">
      <img v-if="image" :src="image" :alt="title" loading="lazy" decoding="async" />
      <div v-else class="image-fallback" aria-hidden="true">
        <span>{{ initials }}</span>
      </div>

      <div class="overlay">
        <div class="links">
          <a
            :href="liveLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn primary"
            v-if="liveLink"
            >Live Demo</a
          >
          <a
            :href="codeLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn secondary"
            v-if="codeLink"
            >View Code</a
          >
        </div>
      </div>
    </div>

    <div class="content">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>

      <div class="tech-list">
        <span v-for="item in tech" :key="item" class="tech-tag">{{ item }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  height: 100%;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
  border-color: var(--primary);
}

.image-wrapper {
  position: relative;
  overflow: hidden;
  height: 220px;
  background: var(--bg-color);
}

.project-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover img {
  transform: scale(1.05);
}

.image-fallback {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #4f46e5 0%, #a855f7 100%);
}

.image-fallback span {
  font-family: var(--font-heading);
  font-size: 3rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
  letter-spacing: 0.05em;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .overlay,
.project-card:focus-within .overlay {
  opacity: 1;
}

.content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

h3 {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
  color: var(--text-primary);
}

p {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.5;
  margin-bottom: 1.5rem;
  flex-grow: 1;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-tag {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-accent);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  font-family: var(--font-body);
}

.links {
  display: flex;
  gap: 1rem;
  transform: translateY(20px);
  transition: transform 0.3s ease;
}

.project-card:hover .links,
.project-card:focus-within .links {
  transform: translateY(0);
}

.btn.primary {
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  background: var(--primary-hover);
  color: #fff;
}

.btn.primary:hover {
  background: #4338ca;
}

.btn.secondary {
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  background: white;
  color: var(--bg-color);
  border: none;
}

.btn.secondary:hover {
  background: var(--text-secondary);
}

/* Touch devices have no hover: keep the project links reachable. */
@media (hover: none) {
  .overlay {
    opacity: 1;
    align-items: flex-end;
    padding-bottom: 1rem;
    background: linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0) 55%);
  }

  .links {
    transform: translateY(0);
  }

  .btn {
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
  }
}
</style>
