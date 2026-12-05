---
title: Shree K. · Portfolio
landing: true
---

<script setup>
import { withBase } from 'vitepress'
import featured from './assets/art-conservator/gameplay.png'
import artConservator from './assets/landing/art-conservator.png'
import benchBolts from './assets/landing/bench-bolts.png'
import calculator from './assets/landing/cli-calculator.png'

const artConservatorPath = '/art-conservator'
const benchBoltsPath = '/bench-bolts'
const artGame = 'https://shreek3724.github.io/IS218IntegratedGame/'
const projects = [
  {
    title: 'Art Conservator',
    description: 'I wanted to build a game that introduces a new field of work, while engaging the mind in a low-stress, cozy environment- inviting learning & arts at the same time.',
    image: artConservator,
    alt: 'Golden Valley gameplay shows a painting grid and the tools used to restore it.',
    style: 'art',
    href: artConservatorPath
  },
  {
    title: 'Bench & Bolts',
    description: 'Bench Bolt helps customers submit and track repair requests, while employees manage repairs and keep statuses up to date.',
    image: benchBolts,
    alt: 'The Bench & Bolts dashboard lists repair requests and their statuses.',
    style: 'bench',
    href: benchBoltsPath
  },
  {
    title: 'CLI Calculator',
    description: 'A command-line for basic math functions, to learn OOP principles.',
    image: calculator,
    alt: 'An illustrated calculator beside a terminal showing the result of adding 12 and 8.',
    style: 'calculator',
    href: '/cli-calculator'
  }
]

const newIssue = 'https://github.com/shreek3724/IS218IntegratedPortfolio/issues/new'
const linkedin = 'https://www.linkedin.com/in/shreejitha-kanduri-36054b28a/'
const messageUrl = newIssue + '?' + new URLSearchParams({
  title: 'Portfolio message',
  body: 'Hi Shree,\n\n<!-- Write your message here. This issue is public, so please leave out personal contact information. -->'
})
const requestUrl = newIssue + '?' + new URLSearchParams({
  title: 'Portfolio request',
  body: 'Hi Shree, I’d like to request a copy of your portfolio and résumé.\n\nReason for the request (optional):\n\nPlease keep personal contact information out of this public issue.'
})
const skills = [
  ['▣', 'CSS & HTML'], ['✎', 'Adobe Creative Suite'], ['⚙', 'Solidworks'],
  ['◿', 'Fusion & CAD'], ['❋', 'Figma'], ['⌕', 'UX Design & Research'], ['▤', 'UI Design']
]
</script>

<section class="landing-shell landing-hero" aria-labelledby="landing-title">
  <div class="landing-intro">
    <p class="landing-kicker">Hello, I’m a creative!</p>
    <h1 id="landing-title" tabindex="-1">Hey, I’m Shree!</h1>
    <p>I’m a designer aspiring to bring focus back to people in our tech-driven world, through intuitive, empathetic, and inclusive design- Integrating AI into workflows, bringing focus to innovation and design</p>
    <a class="landing-pill landing-all-projects" href="#work" target="_self">All Projects <span aria-hidden="true">→</span></a>
  </div>
  <section class="landing-featured" aria-labelledby="featured-art-title">
    <a class="landing-game-window" :href="withBase(artConservatorPath)" aria-label="View featured Art Conservator case study">
      <span class="landing-window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <img :src="featured" width="976" height="617" alt="Art Conservator gameplay showing the Golden Valley painting and conservation tools.">
    </a>
    <svg class="landing-featured-flower" viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="30" r="28" fill="var(--pink)" />
      <path fill="none" d="M30 30c-10-2-15-10-11-13s10 4 11 13c1-9 7-16 11-13s-1 11-11 13c9-5 17-4 17 0s-8 5-17 0c9 4 15 11 11 14s-10-4-11-14c-1 10-7 17-11 14s2-10 11-14c-9 5-17 4-17 0s8-5 17 0Z" />
      <circle cx="30" cy="30" r="2.6" fill="var(--pink)" />
    </svg>
    <span class="landing-featured-spark" aria-hidden="true"></span>
    <svg class="landing-featured-arrow" viewBox="0 0 176 84" aria-hidden="true">
      <path fill="var(--lavender)" d="M4 57 47 7q5-6 7 1l5 23c35-14 78-8 108 14q10 8 2 21l-3 4q-5 7-12 2c-26-18-56-22-87-14l5 20q1 5-4 3L5 65q-6-2-1-8Z" />
    </svg>
    <div class="landing-featured-copy">
      <h2 id="featured-art-title">Art <br>Conservator</h2>
      <p>Follow notes and hints to mix solutions, and restore paintings just as real conservators and restoration artists do!</p>
    </div>
    <a class="landing-pill landing-game-action" :href="artGame" target="_self">Try the Game! <span aria-hidden="true">→</span></a>
  </section>
</section>

<section class="landing-shell landing-work" aria-labelledby="work">
  <p class="landing-kicker">Selected Projects - 2026</p>
  <div class="landing-work-heading">
    <h2 id="work" tabindex="-1">Recent &amp;<br>Selected Work</h2>
    <p>A small selection of work made with care, curiosity, and probably too much coffee.</p>
  </div>
  <div class="landing-projects">
    <article v-for="(project, index) in projects" :key="project.title"
      class="landing-project" :class="'landing-project-' + project.style">
      <span class="landing-project-number" aria-hidden="true">0{{ index + 1 }}</span>
      <component :is="project.href ? 'a' : 'div'" class="landing-project-image"
        :href="project.href ? withBase(project.href) : undefined"
        :aria-label="project.href ? 'View ' + project.title + ' case study' : undefined">
        <img :src="project.image" :alt="project.alt" loading="lazy">
      </component>
      <div class="landing-project-copy">
        <h3>{{ project.title }}</h3>
        <div class="landing-project-summary">
          <p>{{ project.description }}</p>
          <a v-if="project.href" class="landing-arrow" :href="withBase(project.href)" :aria-label="'View ' + project.title">→</a>
          <span v-else class="landing-arrow" aria-hidden="true">→</span>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="landing-about" aria-labelledby="about">
  <div class="landing-shell landing-about-inner">
    <p class="landing-kicker">About Me &amp; Contact</p>
    <div class="landing-about-grid">
      <div>
        <h2 id="about" tabindex="-1">Designing for People</h2>
        <p class="landing-serif">Join Me &amp; Learn More</p>
        <p>I'm Shree, an HCI &amp; Industrial Design student &amp; designer aspiring to put people back at the heart of UX through intuitive, empathetic and inclusive design. In a world so focused on technological innovation, I'm focused on the people it is meant for.</p>
      </div>
      <aside class="landing-mission" aria-labelledby="mission">
        <p class="landing-kicker">01 / My Mission</p>
        <h3 id="mission">Make technology<br>feel more human.</h3>
        <p>To bring empathy, intuition and inclusion into the way we design for a tech-driven world.</p>
      </aside>
    </div>
    <div class="landing-about-grid landing-details">
      <div>
        <p class="landing-kicker">02 / Skills &amp; Technologies</p>
        <h3>Skills</h3>
        <ul class="landing-skills">
          <li v-for="[icon, label] in skills" :key="label"><span aria-hidden="true">{{ icon }}</span>{{ label }}</li>
        </ul>
      </div>
      <section class="landing-contact" aria-labelledby="contact">
        <p class="landing-kicker">03 / Contact Me</p>
        <h2 id="contact" tabindex="-1">Let’s connect.</h2>
        <div class="landing-contact-grid">
          <div>
            <p>Have a project in mind, a question,<br class="landing-desktop-break"> or a good idea to share? Say hello.</p>
            <a class="landing-request" :href="requestUrl">Contact me for my Resume!</a>
          </div>
          <div class="landing-socials">
            <a :href="linkedin">LinkedIn <span aria-hidden="true">→</span></a>
            <a :href="messageUrl">GitHub <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </div>
  </div>
</section>
