---
title: Art Conservator
portfolio: true
---

<script setup>
import { withBase } from 'vitepress'
import gameplay from './assets/art-conservator/gameplay.png'
import mixture from './assets/art-conservator/solvent-mixture.png'
import solution from './assets/art-conservator/apply-solution.png'
import painting from './assets/art-conservator/restored-painting.png'

const game = 'https://shreek3724.github.io/IS218IntegratedGame/'
const repository = 'https://github.com/shreek3724/IS218IntegratedGame'
const tests = repository + '/blob/main/TEST-RESULTS.md'
const spec = repository + '/blob/main/SPECV4-Submission.md'
const feedback = repository + '/issues/7'

const steps = [
  { title: 'Read a Note & Make a Solution', image: mixture, alt: 'Solvent mixture controls set water to 70%, oil to 30%, and acid to 0%.' },
  { title: 'Apply the Solution', image: solution, alt: 'One highlighted square in the painting grid is selected for treatment.' },
  { title: 'Restore the Painting', image: painting, alt: 'The restored Golden Valley painting shows green hills, a winding river, and a house.' }
]
</script>

<article class="art-study">
  <div class="landing-shell art-intro">
    <p class="landing-kicker">Art Conservator / Individual Project</p>
    <h1 tabindex="-1">Art Conservator</h1>
    <div class="art-actions">
      <a class="landing-pill art-dark" :href="game" target="_self">Try it out <span aria-hidden="true">→</span></a>
      <a class="landing-pill" :href="repository">See the code <span aria-hidden="true">→</span></a>
      <a class="landing-pill art-yellow" :href="tests">See the Tests <span aria-hidden="true">→</span></a>
    </div>
    <div class="art-intro-grid">
      <section aria-labelledby="art-overview">
        <h2 id="art-overview">Experience a new field of work while revealing beautiful artwork.</h2>
        <p>I wanted to build a game that introduces a new field of work, while engaging the mind in a low-stress, cozy environment- inviting learning &amp; arts at the same time.</p>
        <p>Players receive notes, create and apply solutions to the correct areas based on them to slowly restore a painting layer by layer- ensuring no mistakes are made to retain painting-integrity-points.</p>
        <p>Players can see their history, and past gameplay stats, like painting integrity, and skips used.</p>
      </section>
      <section aria-labelledby="art-process">
        <h2 id="art-process">The Process</h2>
        <p>I designed and described the game play, game logic, UI, and idea, while consulting with AI to conduct research on appropriate technologies and data management</p>
        <p>This then resulted in a spec that was built phase by phase to create a browser-based, easy-to-access game.</p>
        <p>I took feedback from peers who tested the game, to make improvements along the way.</p>
        <a class="landing-pill art-small-action" :href="spec">See the Spec <span aria-hidden="true">→</span></a>
      </section>
    </div>
    <figure class="art-preview">
      <figcaption class="landing-kicker">01 / Gameplay</figcaption>
      <img :src="gameplay" width="976" height="617"
        alt="Art Conservator gameplay with the Golden Valley painting, restoration progress, treatment notes, and tools.">
    </figure>
  </div>

  <section class="landing-shell art-build" aria-labelledby="art-build">
    <p class="landing-kicker">02 / What I Built</p>
    <h2 id="art-build">Gameplay &amp; Build</h2>
    <div class="art-steps">
      <figure v-for="step in steps" :key="step.title" class="art-step">
        <img :src="step.image" :alt="step.alt" width="341" height="231" loading="lazy">
        <figcaption>{{ step.title }}</figcaption>
      </figure>
    </div>
    <section class="art-stack" aria-label="Under the hood">
      <p class="landing-kicker">Under the Hood</p>
      <div class="art-stack-grid">
        <div>
          <h3>My Role</h3>
          <p>Decide the game logic, game-play loop, game mechanics, and UI design, and making changes based on user feedback.</p>
          <p>Consulted with AI to implement the game, the tech stack, data flow, tests and building a final spec.</p>
        </div>
        <div>
          <h3>Tools &amp; Stack</h3>
          <p>SvelteKit and TypeScript for the browser game, HTML Canvas for the painting, and GitHub Pages for hosting.</p>
        </div>
        <div>
          <h3>Tests</h3>
          <ul>
            <li><strong>Game rules:</strong> <code>npm run test:unit</code> runs Vitest checks for moves, scoring, and layer progression.</li>
            <li><strong>Browser and accessibility:</strong> <code>npm run test:e2e</code> checks gameplay and saved history with Playwright. <code>npm run test:a11y</code> runs Axe accessibility checks.</li>
          </ul>
        </div>
      </div>
    </section>
  </section>

  <section class="art-feedback" aria-labelledby="art-feedback">
    <div class="landing-shell">
      <p class="landing-kicker">03 / Feedback &amp; Changes</p>
      <h2 id="art-feedback">Listen. Refine.<br>Make it better.</h2>
      <div class="art-feedback-grid">
        <div>
          <h3>Feedback</h3>
          <p class="art-feedback-label">01 / Player Feedback</p>
          <ul>
            <li>The tutorial close button was hard to find, and restoration progress was hard to read.</li>
            <li>UI needed updates to improve game play.</li>
            <li>Button-clicking mechanic distracted from the game-play experience.</li>
          </ul>
        </div>
        <div>
          <h3>Change Made</h3>
          <p class="art-feedback-label">01 / Response</p>
          <p>I moved the close button to the top right, made the layer objective more prominent, and added a green-to-red integrity bar, improved UI location and sizing, and added a double-click to apply solvent, instead of relying on the button.</p>
        </div>
        <div>
          <h3>Matching Closed Issue &amp; Successful Retry</h3>
          <a class="landing-pill art-small-action" :href="feedback">Closed issue #7 <span aria-hidden="true">→</span></a>
          <p>They were able to successfully use the double click mechanic and updated UI to have a more smooth and satisfying gameplay experience.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="art-explore" aria-labelledby="art-explore">
    <div class="landing-shell art-explore-inner">
      <div>
        <p class="landing-kicker">Keep Exploring</p>
        <h2 id="art-explore">There’s more to explore.</h2>
        <a class="landing-pill" :href="withBase('/#work')" target="_self">
          See more projects <span aria-hidden="true">→</span>
        </a>
      </div>
      <p>Return to my portfolio and explore the other projects.</p>
    </div>
  </section>
</article>
