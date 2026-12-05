import { h } from 'vue'
import { useData } from 'vitepress'
import Layout from './Layout.vue'
import LandingLayout from './LandingLayout.vue'
import './style.css'
import './landing.css'
import './art-conservator.css'
import './bench-bolts.css'
import './cli-calculator.css'

export default {
  Layout: {
    setup() {
      const { frontmatter } = useData()
      return () => h(frontmatter.value.landing || frontmatter.value.portfolio ? LandingLayout : Layout)
    }
  }
}
