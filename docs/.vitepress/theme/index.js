import { h } from 'vue'
import { useData } from 'vitepress'
import Layout from './Layout.vue'
import LandingLayout from './LandingLayout.vue'
import './style.css'
import './landing.css'

export default {
  Layout: {
    setup() {
      const { frontmatter } = useData()
      return () => h(frontmatter.value.landing ? LandingLayout : Layout)
    }
  }
}
