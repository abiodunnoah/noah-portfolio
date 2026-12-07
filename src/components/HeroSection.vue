<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const now = ref(new Date())
let timer

const clock = computed(() =>
  new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Lagos',
  }).format(now.value),
)

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 30000)
})

onUnmounted(() => {
  window.clearInterval(timer)
})
</script>

<template>
  <section id="hero" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">Frontend developer, Ibadan</p>

        <h1>
          Ajao
          <em>Abiodun</em>
        </h1>

        <p class="aka">Everyone calls me Noah.</p>

        <p class="lede">
          I design and build web interfaces with Vue 3, Pinia and Firebase. Nine projects in
          production, from a savings-circle platform to an AI tool finder. I care about the boring
          parts: fast loads, clear states, and pages that hold up on a slow connection.
        </p>

        <div class="buttons">
          <a href="#projects" class="btn primary">View projects</a>
          <a
            href="/Ajao%20Abiodun%20N.%20-%20Resume.pdf"
            class="btn secondary"
            target="_blank"
            rel="noopener noreferrer"
            >Download CV</a
          >
        </div>

        <p class="status">
          <span class="dot" aria-hidden="true"></span>
          Open to work. Replies within a day.
        </p>
      </div>

      <aside class="now-card reveal revealed" aria-label="What I'm working on now">
        <div class="now-head">
          <span class="mono">Now</span>
          <span class="live"><span class="dot" aria-hidden="true"></span>live</span>
        </div>

        <h2>Job Tracker</h2>
        <p class="now-desc">
          A Kanban board for job applications, with drag-and-drop stages and Firebase sync.
        </p>

        <dl>
          <div>
            <dt>Based</dt>
            <dd>Ibadan, Nigeria</dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd>{{ clock }} WAT</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>Vue 3 · Pinia · Firebase</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Open to full-time or contract</dd>
          </div>
        </dl>

        <a class="link" href="#projects">See the work <span aria-hidden="true">↗</span></a>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-block: calc(var(--nav-height) + clamp(3rem, 7vw, 6rem)) clamp(4rem, 8vw, 7rem);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: center;
}

.hero-copy {
  max-width: 40ch;
}

.eyebrow {
  margin-bottom: 1.5rem;
}

h1 {
  font-family: var(--font-display);
  font-size: clamp(3.6rem, 8.4vw, 6.4rem);
  line-height: 0.88;
  letter-spacing: -0.035em;
  margin-bottom: 1rem;
}

h1 em {
  display: block;
  font-style: italic;
  font-weight: 400;
  color: var(--text-secondary);
}

.aka {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  letter-spacing: 0.02em;
  color: var(--text-faint);
  margin-bottom: 1.75rem;
}

.lede {
  max-width: 46ch;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.75rem;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: var(--text-faint);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
  flex: none;
}

/* ─── Now card ─── */
.now-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: clamp(1.25rem, 2vw, 1.75rem);
}

.now-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.mono {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.live {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.live .dot {
  width: 5px;
  height: 5px;
  box-shadow: none;
}

.now-card h2 {
  font-family: var(--font-display);
  font-size: 1.75rem;
  line-height: 1;
  letter-spacing: -0.02em;
  margin-bottom: 0.6rem;
}

.now-desc {
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

dl {
  border-top: 1px solid var(--line);
  margin-bottom: 1.5rem;
}

dl > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.65rem;
  border-bottom: 1px solid var(--line);
}

dt {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
}

dd {
  font-size: 0.875rem;
  color: var(--text-primary);
  text-align: right;
}

@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero-copy {
    max-width: none;
  }

  .now-card {
    max-width: 32rem;
  }
}

@media (max-width: 480px) {
  h1 {
    font-size: clamp(3rem, 15vw, 4rem);
  }

  .buttons .btn {
    flex: 1 1 auto;
  }
}
</style>
