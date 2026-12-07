<template>
  <section id="about" class="section about">
    <div class="container about-grid">
      <div class="about-side">
        <p class="eyebrow">About</p>
        <h2 class="section-title">A short <em>version</em></h2>
        <p class="side-note">Ibadan, Nigeria.<br />Working with teams anywhere.</p>
      </div>

      <div class="about-body">
        <p class="lead reveal reveal-delay-1">
          I'm Noah, a frontend developer with a thing for clean interfaces and Vue 3. I build stuff
          that actually works.
        </p>

        <p class="reveal reveal-delay-2">
          Before I got into development, I worked admin and remote support roles. They taught me how
          to communicate clearly, pay attention to the small stuff, and stay organized when things
          get messy. Those habits carry right over into writing components and wrangling Firebase.
        </p>

        <p class="reveal reveal-delay-3">
          Outside of coding, I'm probably reading about design systems, trying to improve my typing
          speed, or finding a new genre of music to fixate on for the month.
        </p>

        <p class="signature reveal reveal-delay-3">
          Noah
          <span>Ibadan, 2026</span>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: transparent;
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2.5rem, 6vw, 6rem);
}

.about-side {
  align-self: start;
}

.about-side .eyebrow {
  margin-bottom: 1.25rem;
}

.side-note {
  margin-top: 1.25rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  line-height: 1.7;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.about-body {
  max-width: 58ch;
}

.about-body p {
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}

.lead {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  line-height: 1.28;
  letter-spacing: -0.015em;
  color: var(--text-primary) !important;
  margin-bottom: 1.75rem !important;
}

.signature {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.6rem;
  color: var(--text-primary);
}

.signature span {
  font-family: var(--font-mono);
  font-style: normal;
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}

@media (max-width: 860px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
