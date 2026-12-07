<template>
  <section id="skills" class="section skills">
    <div class="container">
      <header class="section-head">
        <div class="section-head-left">
          <p class="eyebrow">Toolkit</p>
          <h2 class="section-title">Skills &amp; <em>tech</em></h2>
        </div>
        <p class="section-note">
          What I reach for most days, not everything I have ever opened once.
        </p>
      </header>

      <div class="skills-grid">
        <div class="skill-group reveal reveal-delay-1">
          <h3><span class="num">01</span>Frontend</h3>
          <ul>
            <li>Vue 3</li>
            <li>Pinia</li>
            <li>Vue Router</li>
            <li>JavaScript (ES6+)</li>
            <li>HTML5 &amp; CSS3</li>
            <li>Tailwind CSS</li>
          </ul>
        </div>

        <div class="skill-group reveal reveal-delay-2">
          <h3><span class="num">02</span>Backend &amp; tools</h3>
          <ul>
            <li>Firebase Auth</li>
            <li>Firestore</li>
            <li>Node.js</li>
            <li>Git &amp; GitHub</li>
            <li>REST APIs</li>
          </ul>
        </div>

        <div class="skill-group reveal reveal-delay-3">
          <h3><span class="num">03</span>Ways of working</h3>
          <ul>
            <li>Responsive design</li>
            <li>Component architecture</li>
            <li>Agile / Scrum</li>
            <li>Debugging</li>
            <li>VS Code</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  background: transparent;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(2rem, 4vw, 4rem);
}

.skill-group h3 {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 0.75rem;
}

.num {
  color: var(--accent);
}

.skill-group li {
  padding-block: 0.7rem;
  border-top: 1px solid var(--line);
  font-size: 0.9375rem;
  color: var(--text-secondary);
  transition: color 0.25s var(--ease);
}

.skill-group li:last-child {
  border-bottom: 1px solid var(--line);
}

.skill-group li:hover {
  color: var(--text-primary);
}

@media (max-width: 800px) {
  .skills-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
</style>
