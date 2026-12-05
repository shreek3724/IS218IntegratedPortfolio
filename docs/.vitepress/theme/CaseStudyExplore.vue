<script setup>
import { withBase } from 'vitepress'
</script>

<template>
  <section class="case-explore" aria-labelledby="case-explore-title">
    <div class="landing-shell case-explore-inner">
      <div>
        <p class="landing-kicker">Keep Exploring</p>
        <h2 id="case-explore-title">There’s more to explore.</h2>
        <a class="landing-pill" :href="withBase('/#work')" target="_self">
          See more projects <span aria-hidden="true">→</span>
        </a>
      </div>
      <p>Return to my portfolio and explore the other projects.</p>
    </div>
  </section>
</template>

<style scoped>
.case-explore { background: var(--lavender); }

.case-explore-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 18rem);
  align-items: center;
  gap: 1.5rem;
  padding-block: clamp(2.5rem, 4vw, 4rem);
  font-size: clamp(1rem, 1.45vw, 1.2rem);
}

.case-explore .landing-kicker { text-transform: uppercase; }

.case-explore h2 {
  margin-block: .4em .45em;
  font: 700 clamp(2.2rem, 4.2vw, 4.15rem)/1.03 Georgia, serif;
  letter-spacing: -.045em;
}

.case-explore .landing-pill { background: var(--paper); border: var(--edge); }

@media (max-width: 760px) {
  .case-explore-inner { grid-template-columns: minmax(0, 1fr); }
}
</style>
