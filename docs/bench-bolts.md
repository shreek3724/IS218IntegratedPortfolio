---
title: Bench & Bolts
portfolio: true
---

<script setup>
import CaseStudyExplore from './.vitepress/theme/CaseStudyExplore.vue'
import overview from './assets/bench-bolts/earnings-overview.png'
import customer from './assets/bench-bolts/customer-view.png'
import employee from './assets/bench-bolts/employee-view.png'
import request from './assets/bench-bolts/request-details.png'
import status from './assets/bench-bolts/status-validation.png'

const demo = 'https://apink634.github.io/is218-bench-bolt/'
const repo = 'https://github.com/apink634/is218-bench-bolt'
const revision = 'e5660a21323fcb1d40e6412c97a1f1f420675514'
const source = repo + '/blob/' + revision
const tests = source + '/TEST-RESULTS.md'
const feedback = repo + '/issues/20'

const contributions = [
  {
    title: 'Demo Sign-In',
    description: 'I built the logic that checks demo credentials, assigns the customer or employee role, and saves the session.',
    file: 'AuthService.ts',
    href: source + '/src/lib/services/AuthService.ts'
  },
  {
    title: 'Repair Request Validation',
    description: 'I added checks for required fields, valid email and phone formats, and supported repair and payment options before a request is saved.',
    file: 'RequestValidator.ts',
    href: source + '/src/lib/domain/RequestValidator.ts'
  },
  {
    title: 'Editing & Status rules',
    description: "I made requests editable only while they're Requested and prevented employees from skipping straight to Complete.",
    file: 'RequestService.ts',
    href: source + '/src/lib/services/RequestService.ts'
  }
]

const workflow = [
  {
    label: '02 / Customer View', title: 'Customer view', image: customer,
    alt: 'The customer dashboard lists past repair requests and their current statuses.',
    description: 'Submit repair requests and follow their progress, and make edits before status changes to “in-progress.”'
  },
  {
    label: '03 / Employee View', title: 'Employee view', image: employee,
    alt: 'The employee dashboard shows open repairs, status filters, and actions to advance a repair.',
    description: 'Manage incoming repair requests and keep their statuses up to date.'
  },
  {
    label: '04 / Repair Request Form', title: 'Repair Request Form', image: request,
    alt: 'Repair request details group the customer, price, payment type, and repair information.',
    description: 'Employees can see the details, and work efficiently.'
  },
  {
    label: '05 / Status Update', title: 'Status update', image: status,
    alt: 'An invalid action dialog tells the employee to move the request to In Progress first.',
    description: 'Editing requests and changing statuses follow explicit workflow rules- orders must go from requested, to in-progress, then to completed- ensuring no work falls through the cracks.'
  }
]
</script>

<article class="bench-study">
  <div class="landing-shell bench-intro">
    <p class="landing-kicker">Project 02 / Team Project / Customer Studio Problem Solving</p>
    <div class="bench-split bench-intro-grid">
      <div>
        <h1 tabindex="-1">Bench &amp; Bolts</h1>
        <p class="bench-tagline">A clearer path from<br>repair request to ready.</p>
        <div class="bench-actions">
          <a class="landing-pill bench-demo" :href="demo" target="_self">Try it out <span aria-hidden="true">→</span></a>
          <a class="landing-pill" :href="repo">See the code <span aria-hidden="true">→</span></a>
          <a class="landing-pill bench-tests-link" :href="tests">See the Tests <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="bench-intro-copy">
        <p>Bench Bolt helps customers submit and track repair requests, while employees manage repairs and keep statuses up to date.</p>
        <div>
          <p class="landing-kicker">Why We Built It</p>
          <p>Our team built it to give a small business, its customers and its employees one clear repair management workflow- keeping focus on the fixes that count.</p>
        </div>
      </div>
    </div>
    <figure class="bench-figure bench-overview">
      <figcaption class="landing-kicker">01 / Bench Bolt App Overview</figcaption>
      <img :src="overview" width="1132" height="538" alt="The owner’s earnings dashboard shows totals, a monthly trend, a repair-type breakdown, and earnings by payment method.">
    </figure>
  </div>

  <section class="bench-band bench-contributions" aria-labelledby="bench-contribution">
    <div class="landing-shell">
      <p class="landing-kicker">01 / My Contribution</p>
      <div class="bench-split bench-section-heading">
        <div>
          <h2 id="bench-contribution">My Contribution:<br>Set Up &amp; Core Logic</h2>
          <div class="bench-prs">
            <strong>My PRs:</strong>
            <a class="landing-pill" :href="repo + '/pull/7'">Phase 1 <span aria-hidden="true">→</span></a>
            <a class="landing-pill" :href="repo + '/pull/9'">Phase 2 <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="bench-planning">
          <p>Done through preliminary SPEC design, and project planning with AI Consulting for implementation &amp; technical aspects. In my code, I set up the SvelteKit project and automated checks, then built and tested the core repair workflow, and system logic. I also designed the UI in Figma, and my team incorporated the design into the SPEC, implemented it, and pushed the code.</p>
          <a :href="repo + '/blob/main/BuildSpec.md'">See the SPEC &amp; Planning <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="bench-contribution-grid">
        <section v-for="contribution in contributions" :key="contribution.title" class="bench-card">
          <h3>{{ contribution.title }}</h3>
          <p>{{ contribution.description }}</p>
          <a class="bench-file" :href="contribution.href">{{ contribution.file }}</a>
        </section>
      </div>
    </div>
  </section>

  <section class="landing-shell bench-workflow" aria-labelledby="bench-workflow">
    <p class="landing-kicker">02 / The Repair Workflow</p>
    <div class="bench-split bench-section-heading">
      <h2 id="bench-workflow">One workflow.<br>Two points of view.</h2>
      <p>Customers submit requests. Employees manage repairs and keep statuses moving, while tracking their earnings and request information.</p>
    </div>
    <div class="bench-workflow-grid">
      <section v-for="step in workflow" :key="step.label">
        <figure class="bench-figure">
          <figcaption class="landing-kicker">{{ step.label }}</figcaption>
          <img :src="step.image" :alt="step.alt" width="543" height="290" loading="lazy">
        </figure>
        <h3>{{ step.title }}</h3>
        <p>{{ step.description }}</p>
      </section>
    </div>
  </section>

  <section class="bench-band bench-proof" aria-labelledby="bench-proof">
    <div class="landing-shell">
      <p class="landing-kicker">03 / Proof It Works</p>
      <div class="bench-split bench-section-heading">
        <h2 id="bench-proof">Proof it works.</h2>
        <div>
          <p><strong>npm run verify</strong> ran the full suite before a push, along with linting, type checking, and a production build.</p>
          <p>See the results in <a :href="tests">TEST-RESULTS.md</a></p>
        </div>
      </div>
      <div class="bench-proof-grid">
        <section class="bench-card">
          <h3>Phase 1 — Browser and accessibility tests.</h3>
          <p>Playwright opened the starter homepage and checked that its heading appeared. Axe scanned the page for accessibility issues.</p>
          <a class="bench-file" :href="source + '/tests/a11y/pages.spec.ts'">View browser accessibility test <span aria-hidden="true">→</span></a>
        </section>
        <section class="bench-card">
          <h3>Phase 2 — Unit tests</h3>
          <p>Vitest fed sample data into the app logic and checked the results: repair prices added up, invalid forms were rejected, requests saved with tracking numbers, status changes couldn't skip steps, and earnings counted only completed jobs. We also checked that incorrect demo sign-ins were rejected.</p>
          <a class="bench-file" :href="tests + '#L594'">View unit test results <span aria-hidden="true">→</span></a>
        </section>
      </div>
    </div>
  </section>

  <section class="bench-band bench-feedback" aria-labelledby="bench-feedback">
    <div class="landing-shell">
      <p class="landing-kicker">04 / Feedback &amp; Changes</p>
      <h2 id="bench-feedback">Feedback into fixes.</h2>
      <div class="bench-feedback-grid">
        <section>
          <h3>Feedback</h3>
          <p>The repair workflow worked, but the <strong>Requests</strong> information was crowded and needed visual adjustment for better usability.</p>
        </section>
        <section>
          <h3>What Changed</h3>
          <p>We grouped related information through a new UI screen I designed for the employee details page and removed the empty action area for completed repairs, while improving how request information was presented.</p>
        </section>
        <section>
          <h3>How We Verified It</h3>
          <p>We ensured all regular tests and CI checks ran as usual, and had our peer retest and re-review the design.</p>
        </section>
        <section>
          <h3>Closed GitHub Issue &amp; Successful Retry</h3>
          <a class="landing-pill" :href="feedback">Issue #20 <span aria-hidden="true">→</span></a>
        </section>
      </div>
    </div>
  </section>

  <CaseStudyExplore />
</article>
