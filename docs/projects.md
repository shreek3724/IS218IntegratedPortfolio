---
title: Projects
---

<script setup>
import { withBase } from 'vitepress'
import './.vitepress/theme/projects.css'
</script>

<div class="projects-intro">
  <p class="project-label">Selected work</p>
  <h1>Projects</h1>
  <span class="projects-note" aria-hidden="true">♫</span>
</div>

<nav class="project-jumps" aria-label="Case studies">
  <a href="#individual-project" target="_self">Art Restoration Game</a>
  <a href="#group-project" target="_self">Customer Project</a>
</nav>

<section class="project-study" aria-labelledby="individual-project">
  <p class="project-badge">Individual Project</p>
  <h2 id="individual-project" tabindex="-1">Art Conservation &amp; Restoration Experience</h2>
  <p class="project-attribution">Individual Project Case Study with AI/ Starter Assistance</p>

  <div class="project-cards">
    <section class="project-card">
      <h3>What It Is</h3>
      <p>The project is a game to simulate the art conservation process in a relaxing environment. Users will be given a damaged painting and need to logically use clues to create solutions to use on the correct parts of the painting—restoring the painting layer by layer.</p>
    </section>
    <section class="project-card">
      <h3>Built So Far</h3>
      <p>So far, the first working demo, or "slice," is in progress. The game plans have been made, including its UI, the data flow, game logic, and standard gameplay loop, among others.</p>
    </section>
    <section class="project-card">
      <h3>Learning</h3>
      <ul>
        <li>The process of spec-driven development.</li>
        <li>How to construct data flows and game mechanic flows.</li>
        <li>How to design gameplay loops and game logic.</li>
      </ul>
    </section>
  </div>

  <section class="project-evidence" aria-label="Individual project links and progress">
    <div>
      <p class="project-label">Links &amp; Progress</p>
      <h3>Check it Out</h3>
      <div class="project-status">
        <h4>Honest Status</h4>
        <p>The first slice is in planning. The next step is to build it.</p>
      </div>
    </div>
    <dl class="project-evidence-list">
      <div><dt>GitHub Repo</dt><dd><a href="https://github.com/shreek3724/IS218CreativeGameSlice2">Art restoration repository</a></dd></div>
      <div><dt>Working First Slice Demo</dt><dd><a href="https://shreek3724.github.io/IS218CreativeGameSlice2/">Demo from the original portfolio</a></dd></div>
      <div><dt>Checks &amp; Tests</dt><dd><a href="https://github.com/shreek3724/IS218CreativeGameSlice2/actions/runs/44396434131/job/135127455493">Art restoration check job</a><a href="https://github.com/shreek3724/IS218CreativeGameSlice2/actions/runs/44396434131">Art restoration workflow run</a></dd></div>
    </dl>
  </section>

  <section class="project-preview">
    <h3>Game Preview</h3>
    <img :src="withBase('/game-preview.png')" alt="Golden Valley mid-gameplay with one canvas cell cleared and the solvent mixture ready" width="2002" height="1476" loading="lazy">
  </section>
</section>

<section class="project-study" aria-labelledby="group-project">
  <p class="project-badge">Customer Project</p>
  <h2 id="group-project" tabindex="-1">Bench &amp; Bolt · Repair Inquiry Queue</h2>
  <p class="project-attribution">Group Project Case Study with AI/ Starter Assistance</p>

  <div class="project-cards">
    <section class="project-card">
      <h3>Summary</h3>
      <p>Building a customer queue intake for a business in need of a way to track their customers, orders and repairs easily and conveniently.</p>
    </section>
    <section class="project-card">
      <h3>My Responsibilities</h3>
      <p>Coordinator queue: decide what the coordinator sees · build queue page from Dhruvi's records · connect intake → queue · test submit-to-queue path (S2)</p>
    </section>
    <section class="project-card">
      <h3>Teammate Responsibilities</h3>
      <p>Ann (Anya): Intake form: decide what the coordinator enters and how errors show · build form + submission route using validate_inquiry · test a valid submission and a blank problem (S1) &amp; Dhruvi: SQLite storage: define what's saved · save/retrieve, assign ID, set initial status · test retrieval after restart (S2)</p>
    </section>
  </div>

  <section class="project-evidence" aria-label="Group project links and progress">
    <div>
      <p class="project-label">Links &amp; Progress</p>
      <h3>Check it Out</h3>
      <div class="project-status">
        <h4>Honest Status</h4>
        <p>Project responsibilities have been decided between team members, and research work has been completed, along with a record and a spec document. First working slice will be worked on.</p>
      </div>
    </div>
    <dl class="project-evidence-list">
      <div><dt>GitHub Repo</dt><dd><a href="https://github.com/apink634/is218-bench-bolt">Bench &amp; Bolt repository</a></dd></div>
      <div><dt>Working First Slice Demo</dt><dd>TBD - Will be added</dd></div>
      <div><dt>Checks, Tests &amp; Issues</dt><dd><a href="https://github.com/apink634/is218-bench-bolt/actions/runs/44225587827">Bench &amp; Bolt workflow run</a></dd></div>
    </dl>
  </section>
</section>
