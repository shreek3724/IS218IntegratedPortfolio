<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const sections = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' }
]
const showBackToTop = ref(false)
const { frontmatter } = useData()

function onScroll() {
  showBackToTop.value = window.scrollY >= 240
}

function focusSection() {
  const id = window.location.hash.slice(1)
  if (id === 'main' || sections.some(section => section.id === id)) {
    document.getElementById(id)?.focus({ preventScroll: true })
  }
}

function jumpTo(id) {
  const target = document.getElementById(id)
  if (!target) return

  const hash = '#' + id
  if (window.location.hash !== hash) history.pushState(history.state, '', hash)
  target.scrollIntoView()
  target.focus({ preventScroll: true })
}

function followSectionLink(event) {
  if (event.defaultPrevented || event.button !== 0 ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const href = event.target.closest('a[href^="#"]')?.getAttribute('href')
  const id = href?.slice(1)
  if (id !== 'main' && !sections.some(section => section.id === id)) return

  event.preventDefault()
  jumpTo(id)
}

function navigateWithKeys(event) {
  if (!frontmatter.value.landing) return
  const direction = { Enter: 1, ArrowRight: 1, ArrowLeft: -1 }[event.key]
  if (!direction || event.defaultPrevented || event.repeat || event.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.isContentEditable ||
      event.target.closest('a, button, input, select, textarea, summary, [role]')) return

  const current = sections.findIndex(section => '#' + section.id === window.location.hash)
  if (current < 0 && direction < 0) return
  const next = sections[current + direction]
  if (!next) return
  event.preventDefault()
  jumpTo(next.id)
}

function backToTop() {
  history.replaceState(history.state, '', window.location.pathname + window.location.search)
  document.querySelector('#main h1')?.focus({ preventScroll: true })
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  })
}

onMounted(() => {
  onScroll()
  focusSection()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('hashchange', focusSection)
  document.addEventListener('keydown', navigateWithKeys)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('hashchange', focusSection)
  document.removeEventListener('keydown', navigateWithKeys)
})
</script>

<template>
  <div class="landing" @click="followSectionLink">
    <a class="skip-link" href="#main" target="_self">Skip to content</a>
    <header class="landing-shell landing-header">
      <a class="landing-wordmark" :href="withBase('/')">Shree K.</a>
      <nav aria-label="Main navigation">
        <a v-for="section in sections" :key="section.id"
          :href="(frontmatter.landing ? '' : withBase('/')) + '#' + section.id" target="_self">
          {{ section.label }}
        </a>
      </nav>
    </header>
    <main id="main" tabindex="-1">
      <Content />
    </main>
    <button v-if="showBackToTop" class="landing-pill landing-back-top" type="button" @click="backToTop">
      Back to Top <span aria-hidden="true">↑</span>
    </button>
  </div>
</template>
