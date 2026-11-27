<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, withBase } from 'vitepress'

const navigation = [
  { label: 'About Me', href: '/', page: '/' },
  { label: 'Projects', href: '/projects', page: '/projects' },
  { label: 'Contact', href: '/contact-resume#contact', page: '/contact-resume', section: 'contact' },
  { label: 'Resume', href: '/contact-resume#resume', page: '/contact-resume', section: 'resume' }
]

const route = useRoute()
const fragment = ref('')
const currentPage = computed(() => {
  const path = route.path.slice(withBase('/').length)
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

onMounted(() => {
  syncFragment()
  window.addEventListener('hashchange', syncFragment)
})
onUnmounted(() => window.removeEventListener('hashchange', syncFragment))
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
  <main id="main" tabindex="-1" class="site-main">
    <Content />
  </main>
  <footer class="site-footer">
    <div class="site-footer-inner">
      <span><span class="music-note" aria-hidden="true">♫</span> Designed with care &amp; good tunes.</span>
      <span>Shree K · Portfolio</span>
    </div>
  </footer>
</template>
