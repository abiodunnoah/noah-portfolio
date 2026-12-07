<script setup>
import { ref } from 'vue'

const submitted = ref(false)
const submitting = ref(false)
const error = ref('')

const handleSubmit = async (e) => {
  if (submitting.value) return
  error.value = ''
  submitting.value = true
  const form = e.target
  const data = new FormData(form)

  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString(),
    })
    if (res.ok) {
      submitted.value = true
    } else {
      error.value = 'Something went wrong. Try again later.'
    }
  } catch {
    error.value = 'Something went wrong. Try again later.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container">
      <header class="section-head">
        <div class="section-head-left">
          <p class="eyebrow">Contact</p>
          <h2 class="section-title">Let's <em>talk</em></h2>
        </div>
        <p class="section-note">
          Open to full-time and contract work. I usually reply within a day.
        </p>
      </header>

      <div class="contact-grid">
        <div class="contact-side">
          <p class="blurb">
            Have a project, a role, or just a question? Use the form, or email me directly. Either
            reaches me.
          </p>

          <dl class="contact-list">
            <div>
              <dt>Email</dt>
              <dd><a href="mailto:ajaoolasco@gmail.com">ajaoolasco@gmail.com</a></dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a href="tel:+2349036013474">+234 903 601 3474</a></dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Ibadan, Nigeria · WAT (UTC+1)</dd>
            </div>
            <div>
              <dt>Elsewhere</dt>
              <dd class="social">
                <a
                  href="https://www.linkedin.com/in/abiodun-ajao-14644326a"
                  target="_blank"
                  rel="noopener noreferrer"
                  >LinkedIn ↗</a
                >
                <a href="https://github.com/abiodunnoah" target="_blank" rel="noopener noreferrer"
                  >GitHub ↗</a
                >
              </dd>
            </div>
          </dl>
        </div>

        <div class="form-wrap">
          <!-- Netlify contact form -->
          <form
            v-if="!submitted"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            class="contact-form reveal reveal-delay-2"
            @submit.prevent="handleSubmit"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>Don't fill this out if you're human: <input name="bot-field" /></label>
            </p>

            <div class="row">
              <div class="form-group">
                <label for="name">Name</label>
                <input id="name" name="name" type="text" autocomplete="name" required />
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input id="email" name="email" type="email" autocomplete="email" required />
              </div>
            </div>

            <div class="form-group">
              <label for="message">Message</label>
              <textarea id="message" name="message" rows="4" required></textarea>
            </div>

            <div class="form-foot">
              <button type="submit" class="btn primary submit-btn" :disabled="submitting">
                {{ submitting ? 'Sending…' : 'Send message' }}
              </button>
              <p class="fine-print">No newsletter, just a reply.</p>
            </div>

            <p v-if="error" class="form-error" role="alert">{{ error }}</p>
          </form>

          <div v-else class="thanks" role="status">
            <span class="thanks-mark" aria-hidden="true">✓</span>
            <h3>Message sent</h3>
            <p>Thanks for reaching out. I'll get back to you within a day.</p>
            <button class="link" type="button" @click="submitted = false">Send another</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: transparent;
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2.5rem, 6vw, 6rem);
}

.blurb {
  max-width: 34ch;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.contact-list {
  border-top: 1px solid var(--line);
}

.contact-list > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 0.9rem;
  border-bottom: 1px solid var(--line);
}

dt {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}

dd {
  font-size: 0.9375rem;
  color: var(--text-primary);
  text-align: right;
}

dd a {
  border-bottom: 1px solid transparent;
  padding-bottom: 1px;
}

dd a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.social {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}

/* ─── Form ─── */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-group label {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.65rem 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--line-strong);
  border-radius: 0;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 1rem;
  transition: border-color 0.25s var(--ease);
}

.form-group input:focus,
.form-group textarea:focus {
  border-bottom-color: var(--accent);
  outline: none;
}

.form-group textarea {
  resize: vertical;
  min-height: 7rem;
}

.form-foot {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.fine-print {
  font-size: 0.75rem;
  color: var(--text-faint);
}

.form-error {
  color: #ff9b8a;
  font-size: 0.875rem;
}

/* ─── Success ─── */
.thanks {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 2.5rem;
  background: var(--surface);
}

.thanks-mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-bottom: 1.25rem;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 1.1rem;
}

.thanks h3 {
  font-family: var(--font-display);
  font-size: 1.75rem;
  letter-spacing: -0.015em;
  margin-bottom: 0.5rem;
}

.thanks p {
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}

.thanks .link {
  background: none;
  border: none;
  border-bottom: 1px solid var(--line-strong);
  cursor: pointer;
  font-family: var(--font-body);
  padding: 0 0 2px;
}

@media (max-width: 860px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .row {
    grid-template-columns: 1fr;
  }
}
</style>
