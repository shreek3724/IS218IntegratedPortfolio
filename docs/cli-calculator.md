---
title: CLI Calculator
portfolio: true
---

<script setup>
import CaseStudyExplore from './.vitepress/theme/CaseStudyExplore.vue'
import terminal from './assets/cli-calculator/terminal-example.png'

const repo = 'https://github.com/shreek3724/IS218DesignPatternsStatsCalculator'
const revision = '9feb336522d4471f2aec8f240cea9235ccfb0d56'
const source = repo + '/blob/' + revision + '/calculator/'
const tests = repo + '/tree/' + revision + '/tests'
const responsibilities = [
  {
    title: 'Read input',
    description: 'Read the number and operation inputs needed to do a calculation.',
    method: 'prepare_command()',
    file: 'cli.py'
  },
  {
    title: 'Validate & retry',
    description: 'Reject invalid number or operation inputs and ask the user to re-enter them.',
    method: 'numeric_values()',
    file: 'validation.py'
  },
  {
    title: 'Choose an operation',
    description: 'Select addition, subtraction, multiplication, or division.',
    method: 'CalculationFactory.create()',
    file: 'factory.py'
  },
  {
    title: 'Protect history',
    description: 'Keep rejected attempts out of the calculation history.',
    method: 'CalculatorSession.calculate()',
    file: 'session.py'
  }
]
</script>

<article class="cli-study">
  <div class="landing-shell cli-intro">
    <div>
      <p class="landing-kicker">Project 03 / Command-Line Tool / OOP</p>
      <h1 tabindex="-1">CLI Calculator</h1>
      <p>A command-line calculator for addition, subtraction, multiplication and division, with a history of valid calculations during the current session. Invalid number or operation inputs are rejected and requested again, without adding to history.</p>
      <ul class="cli-operations" aria-label="Basic operations">
        <li>+ Add</li>
        <li>− Subtract</li>
        <li>× Multiply</li>
        <li>÷ Divide</li>
      </ul>
      <div class="cli-actions">
        <a class="landing-pill" :href="repo">See the code <span aria-hidden="true">→</span></a>
        <a class="landing-pill cli-yellow" :href="tests">See the Tests <span aria-hidden="true">→</span></a>
        <a class="landing-pill cli-dark" href="#try-it-out" target="_self">Try it out <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <figure class="cli-terminal">
      <figcaption class="landing-kicker">01 / Complete Input-to-Result Capture</figcaption>
      <img :src="terminal" width="549" height="263" alt="Terminal showing the command add 12 8 and the result 20.0000.">
    </figure>
  </div>

  <section class="landing-shell cli-try" aria-labelledby="try-it-out">
    <p class="landing-kicker">02 / Try It Out</p>
    <h2 id="try-it-out" tabindex="-1">Try it Out</h2>
    <div class="cli-setup">
      <h3>Local Setup &amp; Run</h3>
      <div class="cli-setup-grid">
        <section aria-labelledby="cli-requirements">
          <h4 id="cli-requirements">Requirements</h4>
          <p>Python 3.12, pip, and Git. Python 3.12 is a suggested setup version.</p>
          <a class="cli-source" :href="repo">View repository</a>
        </section>
        <section aria-labelledby="cli-setup">
          <h4 id="cli-setup">01 / Set Up</h4>
          <p>Clone the repo, and from the repo folder, run:</p>
          <pre><code>python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt</code></pre>
        </section>
        <section aria-labelledby="cli-run">
          <h4 id="cli-run">02 / Run</h4>
          <p>Once set up is complete, run <code>python -m calculator</code> from the repo folder with your virtual environment activated.</p>
          <p>For basic math, enter the operation followed by two numbers, such as <code>add 12 8</code>.</p>
          <p>Exit by inputting <code>exit</code>.</p>
        </section>
      </div>
    </div>
    <aside class="cli-example" aria-labelledby="cli-example">
      <h3 id="cli-example" class="landing-kicker">Example Run</h3>
      <div class="cli-example-values">
        <code>&gt; add 12 8</code>
        <samp>Result: 20.0000</samp>
      </div>
      <p>Illustrative arithmetic example, not an executed check.</p>
      <p>Verified with Python 3.12.</p>
    </aside>
  </section>

  <section class="cli-build" aria-labelledby="cli-build">
    <div class="landing-shell">
      <p class="landing-kicker">03 / What I Built · My OOP Thinking</p>
      <div class="cli-build-heading">
        <h2 id="cli-build">Small tool.<br>Clear responsibilities.</h2>
        <p>Read numbers and an operation, validate the input, choose the calculation and keep rejected attempts out of history.</p>
      </div>
      <div class="cli-responsibilities">
        <section v-for="item in responsibilities" :key="item.file" class="cli-card">
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <a class="cli-source" :href="source + item.file">{{ item.method }}</a>
        </section>
      </div>
    </div>
  </section>

  <CaseStudyExplore />
</article>
