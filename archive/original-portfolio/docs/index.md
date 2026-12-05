---
title: About Me
---

<script setup>
import { withBase } from 'vitepress'
import './.vitepress/theme/home.css'
</script>

<section class="home-hero" aria-labelledby="shree-k">
  <span class="hero-note hero-note-left" aria-hidden="true">♫</span>
  <span class="hero-note hero-note-right" aria-hidden="true">♫</span>
  <p class="home-eyebrow">Hello, I’m</p>
  <h1 id="shree-k">Shree K<span class="hero-period" aria-hidden="true">.</span></h1>
  <p class="home-education">
    <span>HCI Major</span>
    <span class="education-plus" aria-hidden="true">+</span>
    <span class="visually-hidden"> and </span>
    <span>Minor in Industrial Design</span>
  </p>
  <div class="hero-wave" aria-hidden="true">
    <span v-for="(height, index) in [36, 60, 24, 50, 76, 38, 64, 30, 48, 34, 68, 30]" :key="index" :style="{ height: height + '%' }"></span>
  </div>
  <div class="home-links hero-links">
    <a :href="withBase('/projects')" class="portfolio-action lavender-link">Projects</a>
    <a :href="withBase('/contact-resume#contact')" class="portfolio-action peach-link" target="_self">Contact</a>
    <a :href="withBase('/contact-resume#resume')" class="portfolio-action mint-link" target="_self">Resume</a>
  </div>
</section>

<section class="home-about" aria-labelledby="about-me">
  <h2 id="about-me">About Me</h2>
  <div class="home-card-grid">
    <section class="home-card">
      <h3>Who I am &amp; What I Stand For</h3>
      <p>In a world that is constantly racing to be as technologically advanced as possible, I find we are losing sight of who truly technology is for—people. I want to bring human needs and thinking back to design through empathetic, accessible, and intuitive user experiences.</p>
    </section>
    <section class="home-card">
      <h3>What I Demonstrate</h3>
      <p>I am an aspiring accessibility and experience designer who has created a variety of products and projects for different audiences, with excitement and needs in mind, driven by my research and user-testing abilities—using AI technology, physical mediums like 3D printing, wiring, and welding, and digital systems of UI design and coding to bring ideas to life.</p>
    </section>
    <section class="home-card">
      <h3>Future Opportunities &amp; Goals</h3>
      <p>In future opportunities, I look for work that brings together my multidisciplinary nature to create accessible, empathetic, and intuitive digital user experiences—bringing together technology, design, and research for human-centered technological experiences.</p>
    </section>
  </div>
  <div class="home-links about-links">
    <a :href="withBase('/projects')" class="portfolio-action lavender-link">Projects <span aria-hidden="true">→</span></a>
    <a :href="withBase('/contact-resume')" class="portfolio-action dark-link">Contact &amp; Resume <span aria-hidden="true">→</span></a>
  </div>
</section>
