<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const activeSection = ref('hero')
const toggleRef = ref(null)
const navLinksRef = ref(null)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

const closeMenu = () => {
  if (!isMenuOpen.value) return
  isMenuOpen.value = false
  document.body.style.overflow = ''
}

// Move focus into the drawer when it opens and back to the toggle when it closes.
watch(
  isMenuOpen,
  (open) => {
    if (open) {
      navLinksRef.value?.focus({ preventScroll: true })
    } else if (navLinksRef.value?.contains(document.activeElement)) {
      toggleRef.value?.focus({ preventScroll: true })
    }
  },
  { flush: 'post' },
)

const scrollToSection = (id) => {
  closeMenu()
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const onKeydown = (e) => {
  if (e.key === 'Escape' && isMenuOpen.value) closeMenu()
}

let sectionObserver

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('keydown', onKeydown)

  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      })
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
  )

  document.querySelectorAll('main section[id]').forEach((section) => {
    sectionObserver.observe(section)
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', onKeydown)
  sectionObserver?.disconnect()
  document.body.style.overflow = ''
})
</script>

<template>
  <nav :class="['navbar', { scrolled: isScrolled }]" aria-label="Primary">
    <div class="container nav-content">
      <span class="logo-text">Noah<span class="logo-dot">.</span></span>

      <button
        ref="toggleRef"
        class="hamburger"
        :class="{ open: isMenuOpen }"
        @click="toggleMenu"
        aria-label="Toggle navigation"
        aria-controls="primary-nav"
        :aria-expanded="isMenuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul
        id="primary-nav"
        ref="navLinksRef"
        class="nav-links"
        :class="{ open: isMenuOpen }"
        tabindex="-1"
        aria-label="Site sections"
      >
        <li>
          <a
            href="#hero"
            :class="{ active: activeSection === 'hero' }"
            :aria-current="activeSection === 'hero' ? 'true' : undefined"
            @click.prevent="scrollToSection('hero')"
            >Home</a
          >
        </li>
        <li>
          <a
            href="#skills"
            :class="{ active: activeSection === 'skills' }"
            :aria-current="activeSection === 'skills' ? 'true' : undefined"
            @click.prevent="scrollToSection('skills')"
            >Skills</a
          >
        </li>
        <li>
          <a
            href="#projects"
            :class="{ active: activeSection === 'projects' }"
            :aria-current="activeSection === 'projects' ? 'true' : undefined"
            @click.prevent="scrollToSection('projects')"
            >Projects</a
          >
        </li>
        <li>
          <a
            href="#about"
            :class="{ active: activeSection === 'about' }"
            :aria-current="activeSection === 'about' ? 'true' : undefined"
            @click.prevent="scrollToSection('about')"
            >About</a
          >
        </li>
        <li>
          <a
            href="#contact"
            :class="{ active: activeSection === 'contact' }"
            :aria-current="activeSection === 'contact' ? 'true' : undefined"
            @click.prevent="scrollToSection('contact')"
            >Contact</a
          >
        </li>
      </ul>
    </div>

    <div v-if="isMenuOpen" class="backdrop" aria-hidden="true" @click="closeMenu"></div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--nav-height);
  z-index: 1000;
  transition:
    background-color 0.3s var(--ease),
    border-color 0.3s var(--ease);
  background: transparent;
  border-bottom: 1px solid transparent;
  display: flex;
  align-items: center;
}

.navbar.scrolled {
  background: rgba(11, 11, 12, 0.78);
  backdrop-filter: blur(14px) saturate(140%);
  border-bottom-color: var(--line);
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-text {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-style: italic;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  cursor: default;
}

.logo-dot {
  color: var(--accent);
  font-style: normal;
}

/* ─── Desktop nav ─── */
.nav-links {
  display: flex;
  gap: 1.9rem;
}

.nav-links a {
  font-weight: 500;
  color: var(--text-secondary);
  font-size: 0.875rem;
  letter-spacing: -0.005em;
  position: relative;
}

.nav-links a:hover {
  color: var(--text-primary);
}

.nav-links a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 1px;
  bottom: -5px;
  left: 0;
  background: var(--accent);
  transition: width 0.3s var(--ease);
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-links a.active {
  color: var(--text-primary);
}

.nav-links a.active::after {
  width: 100%;
}

/* ─── Hamburger ─── */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 1100;
  padding: 0;
}

.hamburger span {
  display: block;
  width: 100%;
  height: 2.5px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: all 0.3s ease;
  transform-origin: center;
}

.hamburger.open span:nth-child(1) {
  transform: translateY(7.5px) rotate(45deg);
}

.hamburger.open span:nth-child(2) {
  opacity: 0;
}

.hamburger.open span:nth-child(3) {
  transform: translateY(-7.5px) rotate(-45deg);
}

/* ─── Mobile menu ─── */
.backdrop {
  display: none;
}

@media (max-width: 768px) {
  .hamburger {
    display: flex;
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: 0;
    width: min(360px, 88vw);
    height: 100vh;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    gap: 0;
    padding: 5.5rem 1.75rem 2rem;
    background: #0f0f11;
    border-left: 1px solid var(--line);
    transform: translateX(100%);
    visibility: hidden;
    /* Hide only after the slide-out finishes, but show immediately on open. */
    transition:
      transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0s linear 0.35s;
    z-index: 1050;
    overflow-y: auto;
  }

  .nav-links.open {
    transform: translateX(0);
    visibility: visible;
    transition:
      transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0s;
  }

  .nav-links li {
    border-bottom: 1px solid var(--line);
  }

  .nav-links a {
    display: block;
    padding: 1rem 0;
    font-family: var(--font-display);
    font-size: 1.9rem;
    line-height: 1.1;
    letter-spacing: -0.01em;
    color: var(--text-secondary);
  }

  .nav-links a::after {
    display: none;
  }

  .nav-links a.active {
    color: var(--accent);
  }

  .nav-links a:focus-visible {
    outline: 1px solid var(--accent);
    outline-offset: -1px;
  }

  .nav-links:focus,
  .nav-links:focus-visible {
    outline: none;
  }

  .backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.65);
    z-index: 1040;
  }
}
</style>
