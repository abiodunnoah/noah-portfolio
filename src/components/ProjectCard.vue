<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  description: String,
  tech: Array,
  liveLink: String,
  codeLink: String,
  image: String,
  index: Number,
})

const initials = computed(() =>
  (props.title || '')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase(),
)

const indexLabel = computed(() => (props.index ? String(props.index).padStart(2, '0') : ''))
</script>

<template>
  <article class="project-card">
    <component
      :is="liveLink || codeLink ? 'a' : 'div'"
      :href="liveLink || codeLink || undefined"
      :target="liveLink || codeLink ? '_blank' : undefined"
      :rel="liveLink || codeLink ? 'noopener noreferrer' : undefined"
      class="cover"
      :aria-label="liveLink || codeLink ? `${title} (opens in a new tab)` : undefined"
    >
      <img v-if="image" :src="image" :alt="title" loading="lazy" decoding="async" />
      <div v-else class="fallback" aria-hidden="true">{{ initials }}</div>
    </component>

    <div class="body">
      <div class="head">
        <h3>{{ title }}</h3>
        <span v-if="indexLabel" class="index">{{ indexLabel }}</span>
      </div>

      <p>{{ description }}</p>

      <div class="foot">
        <ul class="tech" :aria-label="`Built with ${tech?.join(', ')}`">
          <li v-for="item in tech" :key="item">{{ item }}</li>
        </ul>

        <div class="links">
          <a v-if="liveLink" :href="liveLink" target="_blank" rel="noopener noreferrer">Live ↗</a>
          <a v-if="codeLink" :href="codeLink" target="_blank" rel="noopener noreferrer">Code ↗</a>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.cover {
  display: block;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
  background: var(--surface-2);
  transition: border-color 0.3s var(--ease);
}

.cover:hover {
  border-color: var(--line-strong);
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease);
}

.cover:hover img {
  transform: scale(1.025);
}

.fallback {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: linear-gradient(140deg, #1b1a17, #2a2418);
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 2.5rem;
  letter-spacing: 0.04em;
}

.body {
  padding-top: 1rem;
}

.head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

h3 {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.2vw, 1.75rem);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--text-primary);
}

.index {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--text-faint);
  letter-spacing: 0.08em;
}

p {
  margin: 0.5rem 0 0.9rem;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--text-secondary);
  max-width: 52ch;
}

.foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.02em;
  color: var(--text-faint);
}

.tech li + li::before {
  content: '·';
  margin-right: 0.75rem;
  color: var(--line-strong);
}

.links {
  display: flex;
  gap: 1.1rem;
  margin-left: auto;
}

.links a {
  font-size: 0.8125rem;
  color: var(--text-primary);
  border-bottom: 1px solid var(--line-strong);
  padding-bottom: 1px;
  white-space: nowrap;
}

.links a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

@media (max-width: 560px) {
  .foot {
    flex-direction: column;
    align-items: flex-start;
  }

  .links {
    margin-left: 0;
  }
}
</style>
