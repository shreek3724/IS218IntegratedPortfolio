<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter, withBase } from 'vitepress'

const navigation = [
  { label: 'About Me', href: '/', page: '/' },
  { label: 'Projects', href: '/projects', page: '/projects' },
  { label: 'Contact', href: '/contact-resume#contact', page: '/contact-resume', section: 'contact' },
  { label: 'Resume', href: '/contact-resume#resume', page: '/contact-resume', section: 'resume' }
]

const router = useRouter()
const main = ref(null)
const fragment = ref('')
const showBackToTop = ref(false)
const currentPage = computed(() => {
  const path = router.route.path.slice(withBase('/').length)
  return '/' + path.replace(/\.html$/, '').replace(/\/$/, '')
})

function syncFragment() {
  fragment.value = window.location.hash
}

function currentLocation(item) {
  if (currentPage.value !== item.page) return undefined
  if (!item.section) return 'page'
  const contact = ['#contact', '#contact-links'].includes(fragment.value)
  return item.section === (contact ? 'contact' : 'resume') ? 'location' : undefined
}

function syncScroll() {
  showBackToTop.value = window.scrollY >= 240
}

function focusHeading(hash = '') {
  const heading = hash ? document.getElementById(hash.slice(1)) : main.value.querySelector('h1')
  if (!heading) return
  heading.tabIndex = -1
  heading.focus({ preventScroll: true })
}

async function navigateWithKeys(event) {
  const direction = { Enter: 1, ArrowRight: 1, ArrowLeft: -1 }[event.key]
  if (!direction || event.defaultPrevented || event.repeat || event.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.isContentEditable ||
      event.target.closest('a, button, input, select, textarea, summary, [tabindex]:not(h1, h2, main), [role]')) return

  const index = navigation.findIndex(currentLocation)
  const destination = navigation[index + direction]
  if (index < 0 || !destination) return

  event.preventDefault()
  await router.go(withBase(destination.href))
  syncFragment()
  focusHeading(fragment.value)
}

function backToTop() {
  focusHeading()
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  })
}

onMounted(() => {
  syncFragment()
  syncScroll()
  window.addEventListener('hashchange', syncFragment)
  window.addEventListener('popstate', syncFragment)
  window.addEventListener('scroll', syncScroll, { passive: true })
  document.addEventListener('keydown', navigateWithKeys)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', syncFragment)
  window.removeEventListener('popstate', syncFragment)
  window.removeEventListener('scroll', syncScroll)
  document.removeEventListener('keydown', navigateWithKeys)
})
</script>

<template>
  <a class="skip-link" href="#main" target="_self">Skip to content</a>
  <header class="site-header">
    <div class="site-header-inner">
      <a class="wordmark" :href="withBase('/')"><strong>Portfolio</strong>Home<span aria-hidden="true"></span></a>
      <nav aria-label="Main navigation">
        <a v-for="item in navigation" :key="item.href" :href="withBase(item.href)" target="_self"
          :aria-current="currentLocation(item)">{{ item.label }}</a>
      </nav>
    </div>
  </header>
  <main id="main" ref="main" tabindex="-1" class="site-main">
    <Content />
  </main>
  <footer class="site-footer">
    <div class="site-footer-inner">
      <span><span class="music-note" aria-hidden="true">♫</span> Designed with care &amp; good tunes.</span>
      <span>Shree K · Portfolio</span>
    </div>
  </footer>
  <button v-if="showBackToTop" type="button" class="portfolio-action lavender-link back-to-top" @click="backToTop">
    Back to Top <span aria-hidden="true">↑</span>
  </button>
</template>
