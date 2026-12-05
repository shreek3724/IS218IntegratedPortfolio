# Website checks

## Revamp test results

Add one row for every automated test and manual check, including reruns. Record the date and time with the time zone and mark each result **Pass** or **Fail**. Resolve failures and record passing reruns before advancing to the next development phase. [RevampSpec](RevampSpec.md#test-results-and-phase-completion)

| Date and time (with time zone) | Phase | Test or check | Environment | Pass or Fail | Notes |
| --- | --- | --- | --- | --- | --- |
| 2026-12-05 01:42 EST | Archive baseline | Production build via npm | Local shell | Fail | npm is unavailable on PATH. Retrying with the installed VitePress CLI. |
| 2026-12-05 01:42 EST | Archive baseline | Production build via VitePress CLI | Bundled Node.js 24 | Fail | macOS rejected the native Rollup module signature. |
| 2026-12-05 01:43 EST | Archive baseline | Production build via npm | Node.js 22 | Pass | Built all site pages. |
| 2026-12-05 01:43 EST | Archive baseline | Keyboard shortcuts and native link activation | Node.js 22, sandboxed | Fail | Preview server could not bind (EPERM). |
| 2026-12-05 01:44 EST | Archive baseline | Keyboard shortcuts and native link activation | Node.js 22, local preview | Fail | Default Playwright Chromium executable was missing. |
| 2026-12-05 01:44 EST | Archive baseline | Keyboard shortcuts and native link activation | Node.js 22, cached Chromium via BROWSER_BIN | Pass | Passed on rerun. |
| 2026-12-05 01:43 EST | Archive baseline | Back to Top styling and keyboard focus | Node.js 22, sandboxed | Fail | Preview server could not bind (EPERM). |
| 2026-12-05 01:44 EST | Archive baseline | Back to Top styling and keyboard focus | Node.js 22, local preview | Fail | Default Playwright Chromium executable was missing. |
| 2026-12-05 01:44 EST | Archive baseline | Back to Top styling and keyboard focus | Node.js 22, cached Chromium via BROWSER_BIN | Pass | Passed on rerun. |
| 2026-12-05 01:43 EST | Archive baseline | Back to Top mobile fit and reduced motion | Node.js 22, sandboxed | Fail | Preview server could not bind (EPERM). |
| 2026-12-05 01:44 EST | Archive baseline | Back to Top mobile fit and reduced motion | Node.js 22, local preview | Fail | Default Playwright Chromium executable was missing. |
| 2026-12-05 01:44 EST | Archive baseline | Back to Top mobile fit and reduced motion | Node.js 22, cached Chromium via BROWSER_BIN | Pass | Passed on rerun. |

| 2026-12-05 01:44 EST | Archive baseline | Archive snapshot matches latest old-site commit | Local Git | Pass | All 24 tracked files match `0fa2b45` byte for byte. |
| 2026-12-05 01:54 EST | Landing page | Production build | Node.js 22 / local Chromium | Pass | Initial landing build succeeded. |
| 2026-12-05 01:56 EST | Landing page | Production build | Node.js 22 / local Chromium | Pass | Build succeeded after visual refinements. |
| 2026-12-05 01:56 EST | Landing page | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Section targets received focus. |
| 2026-12-05 01:56 EST | Landing page | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Fail | Button was 2px taller than the primary action because of its border. |
| 2026-12-05 01:56 EST | Landing page | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Touch activation and instant scrolling worked. |
| 2026-12-05 01:56 EST | Landing page | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Skip link, header, and contact controls passed. |
| 2026-12-05 01:56 EST | Landing page | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | No overflow at 390px and 320px. |
| 2026-12-05 01:56 EST | Landing page | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Artwork loaded and URLs matched. |
| 2026-12-05 01:57 EST | Landing page | Production build | Node.js 22 | Pass | Built all pages. |
| 2026-12-05 01:57 EST | Landing page | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:57 EST | Landing page | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:57 EST | Landing page | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:57 EST | Landing page | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:57 EST | Landing page | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:57 EST | Landing page | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:58 EST | Landing page | Production build | Node.js 22 | Pass | Built all pages. |
| 2026-12-05 01:58 EST | Landing page | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Fail | Focus shifted away from the primary link between keyboard actions. |
| 2026-12-05 01:58 EST | Landing page | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:58 EST | Landing page | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:58 EST | Landing page | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:58 EST | Landing page | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:58 EST | Landing page | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Passed on rerun. |
| 2026-12-05 01:59 EST | Landing page | Production build | Node.js 22 | Pass | Built all pages after the keyboard focus fix. |
| 2026-12-05 01:59 EST | Landing page | Keyboard shortcuts and native navigation | Local Chromium | Pass | Regression rerun 1. |
| 2026-12-05 01:59 EST | Landing page | Back to Top styling and keyboard focus | Local Chromium | Pass | Regression rerun 1. |
| 2026-12-05 01:59 EST | Landing page | Back to Top mobile fit and reduced motion | Local Chromium | Pass | Regression rerun 1. |
| 2026-12-05 01:59 EST | Landing page | Tab order and visible focus | Local Chromium | Pass | Regression rerun 1. |
| 2026-12-05 01:59 EST | Landing page | Mobile viewport fit and touch navigation | Local Chromium | Pass | Regression rerun 1. |
| 2026-12-05 01:59 EST | Landing page | Assets and contact destinations | Local Chromium | Pass | Regression rerun 1. |
| 2026-12-05 01:59 EST | Landing page | Keyboard shortcuts and native navigation | Local Chromium | Pass | Regression rerun 2. |
| 2026-12-05 01:59 EST | Landing page | Back to Top styling and keyboard focus | Local Chromium | Pass | Regression rerun 2. |
| 2026-12-05 01:59 EST | Landing page | Back to Top mobile fit and reduced motion | Local Chromium | Pass | Regression rerun 2. |
| 2026-12-05 01:59 EST | Landing page | Tab order and visible focus | Local Chromium | Pass | Regression rerun 2. |
| 2026-12-05 01:59 EST | Landing page | Mobile viewport fit and touch navigation | Local Chromium | Pass | Regression rerun 2. |
| 2026-12-05 01:59 EST | Landing page | Assets and contact destinations | Local Chromium | Pass | Regression rerun 2. |
| 2026-12-05 01:59 EST | Landing page | Desktop axe-core scan | Local Chromium at 1298px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 01:59 EST | Landing page | Mobile axe-core scan | Local Chromium at 390px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 01:59 EST | Landing page | Desktop visual review | Local Chromium at 1298px | Pass | Compared with the supplied frame. Browser typography and small decorative icons differ. |
| 2026-12-05 01:59 EST | Landing page | Mobile visual review | Local Chromium at 390px | Pass | Reviewed single-column cards, text wrapping, and stacked contact links. |

| 2026-12-05 02:01 EST | Landing page | Production build and deployment | GitHub Actions | Pass | Build and deploy jobs both succeeded in run `47491793402`. |
| 2026-12-05 02:01 EST | Landing page | Published homepage and link targets | GitHub Pages | Pass | Existing URL served the new homepage with the expected section anchors, GitHub profile, LinkedIn profile, and prefilled issue URL. |
| 2026-12-05 02:03 EST | GitHub contact update | Production build | Node.js 22 / local Chromium | Pass | Passed. |
| 2026-12-05 02:03 EST | GitHub contact update | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Passed. |
| 2026-12-05 02:03 EST | GitHub contact update | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Passed. |
| 2026-12-05 02:03 EST | GitHub contact update | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Passed. |
| 2026-12-05 02:03 EST | GitHub contact update | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Passed. |
| 2026-12-05 02:03 EST | GitHub contact update | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Passed. |
| 2026-12-05 02:03 EST | GitHub contact update | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Checked the prefilled GitHub message and separate résumé request destinations. |
| 2026-12-05 02:04 EST | GitHub contact update | Deployment and published issue links | GitHub Pages | Pass | Run `47492113858` succeeded. The published message and résumé links contain their respective prefilled titles and bodies. |
| 2026-12-05 02:09 EST | Art Conservator | Initial production build | Node.js 22 | Pass | Landing page and case-study route generated. |
| 2026-12-05 02:10 EST | Art Conservator | Production rebuild | Node.js 22 | Pass | Built after linking the featured image. |
| 2026-12-05 02:10 EST | Art Conservator | Final production build | Node.js 22 | Pass | Verified deployable output after the last link edit. |
| 2026-12-05 02:10 EST | Art Conservator | Keyboard shortcuts and native navigation | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Back to Top styling and keyboard focus | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Back to Top mobile fit and reduced motion | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Tab order and visible focus | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Mobile viewport fit and touch navigation | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Assets and contact destinations | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Art Conservator landing links and return navigation | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Art Conservator mobile fit, loaded artwork, and evidence link focus | Local Chromium | Pass | Initial browser run. |
| 2026-12-05 02:10 EST | Art Conservator | Keyboard shortcuts and native navigation | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Back to Top styling and keyboard focus | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Back to Top mobile fit and reduced motion | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Tab order and visible focus | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Mobile viewport fit and touch navigation | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Assets and contact destinations | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Art Conservator landing links and return navigation | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Art Conservator mobile fit, loaded artwork, and evidence link focus | Local Chromium | Pass | Browser rerun with both images linked. |
| 2026-12-05 02:10 EST | Art Conservator | Desktop accessibility scan | axe-core / Chromium at 1298px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 02:10 EST | Art Conservator | Mobile accessibility scan | axe-core / Chromium at 390px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 02:10 EST | Art Conservator | Desktop visual review | Local Chromium at 1298px | Pass | Compared against the Final Screens export. Browser typography and wrapping differ. |
| 2026-12-05 02:10 EST | Art Conservator | Mobile visual review | Local Chromium at 390px | Pass | Reviewed single-column overview, gameplay cards, and feedback. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Production build | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Art Conservator landing links and return navigation | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Art Conservator mobile fit, evidence links, and See more projects | Node.js 22 / local Chromium | Pass | See more projects returned keyboard focus to Selected Work. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Desktop axe-core scan at 1298px | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Mobile axe-core scan at 390px | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Desktop visual review | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |
| 2026-12-05 02:12 EST | Art Conservator explore section | Mobile visual review | Node.js 22 / local Chromium | Pass | Verified after adding the return-to-projects section. |

| 2026-12-05 02:14 EST | Art Conservator | Production build and deployment | GitHub Actions | Pass | Build and deploy succeeded in run `47492958654`. |
| 2026-12-05 02:14 EST | Art Conservator | Published case study and navigation | GitHub Pages | Pass | Verified the direct URL, both landing images and the card arrow, return links, and all five evidence destinations in the published HTML. |
| 2026-12-05 02:17 EST | Art Conservator demo fix | Production build for reproduction | Node.js 22 | Pass | Built the original link behavior for the regression test. |
| 2026-12-05 02:17 EST | Art Conservator demo fix | Try it out navigates to the game | Chromium on the shared GitHub Pages origin | Fail | VitePress intercepted the click, so no document navigation reached the game. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Production build | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Art Conservator landing links and return navigation | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Art Conservator mobile fit and evidence navigation | Node.js 22 / local Chromium | Pass | Passed after the navigation fix. |
| 2026-12-05 02:18 EST | Art Conservator demo fix | Try it out navigates to the game | Node.js 22 / local Chromium | Pass | Click made a document navigation to the exact game URL. |

| 2026-12-05 02:19 EST | Art Conservator demo fix | Production build and deployment | GitHub Actions | Pass | Build and deploy succeeded in run `47493407367`. |
| 2026-12-05 02:19 EST | Art Conservator demo fix | Live Try it out click | GitHub Pages / Chromium | Pass | Clicking the deployed button opened the exact game URL in the same tab with HTTP 200. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Production build | Node.js 22 | Pass | Built the reordered case-study page. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Keyboard shortcuts and native navigation | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Back to Top styling and keyboard focus | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Back to Top mobile fit and reduced motion | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Tab order and visible focus | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Mobile viewport fit and touch navigation | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Assets and contact destinations | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Art Conservator landing links and intro reading order | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Art Conservator mobile fit and evidence navigation | Local Chromium | Pass | Browser run 1 passed. |
| 2026-12-05 02:26 EST | Art Conservator intro reorder | Try it out navigates to the game | Local Chromium | Fail | Test setup expected the demo button to require scrolling. The button is now near the top. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Keyboard shortcuts and native navigation | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Back to Top styling and keyboard focus | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Back to Top mobile fit and reduced motion | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Tab order and visible focus | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Mobile viewport fit and touch navigation | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Assets and contact destinations | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Art Conservator landing links and intro reading order | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Art Conservator mobile fit and evidence navigation | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Try it out navigates to the game | Local Chromium | Pass | Browser run 2 passed. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Desktop axe-core scan | Chromium at 1298px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Mobile axe-core scan | Chromium at 390px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Desktop visual review | Chromium at 1298px | Pass | Title, actions, overview and process appear before the gameplay screenshot. |
| 2026-12-05 02:27 EST | Art Conservator intro reorder | Mobile visual review | Chromium at 390px | Pass | Stacked intro and buttons precede the gameplay screenshot. |

| 2026-12-05 02:29 EST | Art Conservator intro reorder | Production build and deployment | GitHub Actions | Pass | Build and deploy succeeded in run `47494261008`. |
| 2026-12-05 02:29 EST | Art Conservator intro reorder | Published reading order | GitHub Pages | Pass | Verified the title, actions, overview, and process come before the gameplay screenshot and What I Built. |
| 2026-12-05 02:34 EST | Bench & Bolts | Production build | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Art Conservator landing links and intro reading order | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Art Conservator mobile fit and evidence navigation | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Art Conservator demo navigation on the shared host | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Bench & Bolts landing entry links and Selected Work return | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Bench & Bolts mobile fit, evidence focus, and demo activation | Node.js 22 / local Chromium | Pass | Run 1 passed. |
| 2026-12-05 02:34 EST | Bench & Bolts | Desktop axe-core scan | Chromium at 1298px | Fail | Two evidence links had accessible names that did not include the visible label. |
| 2026-12-05 02:34 EST | Bench & Bolts | Mobile axe-core scan | Chromium at 390px | Fail | Two evidence links had accessible names that did not include the visible label. |
| 2026-12-05 02:35 EST | Bench & Bolts | Production build | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Art Conservator landing links and intro reading order | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Art Conservator mobile fit and evidence navigation | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Art Conservator demo navigation on the shared host | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Bench & Bolts landing entry links and Selected Work return | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Bench & Bolts mobile fit, evidence focus, and demo activation | Node.js 22 / local Chromium | Pass | Run 2 passed. |
| 2026-12-05 02:35 EST | Bench & Bolts | Desktop axe-core scan | Chromium at 1298px | Pass | No WCAG 2.0 or 2.1 A/AA violations after matching the visible evidence labels. |
| 2026-12-05 02:35 EST | Bench & Bolts | Mobile axe-core scan | Chromium at 390px | Pass | No WCAG 2.0 or 2.1 A/AA violations after matching the visible evidence labels. |
| 2026-12-05 02:34 EST | Bench & Bolts | Desktop visual review | Chromium at 1298px | Pass | Compared the layout, panels, and artwork with the Final Screens frame. |
| 2026-12-05 02:34 EST | Bench & Bolts | Mobile visual review | Chromium at 390px | Pass | Reviewed stacked content, workflow panels, and link placement. |
| 2026-12-05 02:35 EST | Bench & Bolts | Game demo URL | Public GitHub Pages | Pass | Demo endpoint returned HTTP 200. |

| 2026-12-05 02:37 EST | Bench & Bolts | Production build and deployment | GitHub Actions | Pass | Build and deploy succeeded in run `47494923016`. |
| 2026-12-05 02:37 EST | Bench & Bolts | Live case-study navigation and demo | GitHub Pages / Chromium | Pass | Clicked both project images and the arrow, returned through See more projects, and opened the demo with Try it out. The live demo returned HTTP 200. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Production build | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Art Conservator landing links and intro reading order | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Art Conservator mobile fit and evidence navigation | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Art Conservator demo navigation on the shared host | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Bench & Bolts landing links and exact case-study title | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |
| 2026-12-05 02:41 EST | Bench & Bolts title | Bench & Bolts mobile fit, evidence focus, and demo activation | Node.js 22 / local Chromium | Pass | Verified after updating the case-study heading. |

| 2026-12-05 02:42 EST | Bench & Bolts title | Deployment and published heading | GitHub Pages | Pass | Run `47495320460` succeeded. The live main heading reads Bench & Bolts. |
| 2026-12-05 02:48 EST | CLI Calculator | Calculator project pytest suite | Python 3.12.14, source commit `9feb336` | Pass | All 41 project tests passed. |
| 2026-12-05 02:48 EST | CLI Calculator | Calculator example and rejected input | Python 3.12.14, source commit `9feb336` | Pass | `add 12 8` returned `20.0000`; invalid input was rejected and excluded from history. |
| 2026-12-05 02:52 EST | CLI Calculator | Production build | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Keyboard shortcuts and native navigation | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Back to Top styling and keyboard focus | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Back to Top mobile fit and reduced motion | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Tab order and visible focus | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Mobile viewport fit and touch navigation | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Assets and contact destinations | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Art Conservator landing links and intro reading order | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Art Conservator mobile fit and evidence navigation | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Art Conservator demo navigation on the shared host | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Bench & Bolts landing links and case-study title | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Bench & Bolts mobile fit, evidence focus, and demo activation | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | CLI Calculator landing image, arrow, and Selected Work return | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | CLI Calculator setup anchor, evidence links, keyboard focus, and mobile fit | Node.js 22 / local Chromium | Pass | Verified with the CLI Calculator case study included. |
| 2026-12-05 02:52 EST | CLI Calculator | Desktop axe-core scan | Chromium at 1298px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 02:52 EST | CLI Calculator | Mobile axe-core scan | Chromium at 390px | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 02:52 EST | CLI Calculator | Desktop visual review | Chromium at 1298px | Pass | Compared with the Final Screens frame, including the approved example and notes. |
| 2026-12-05 02:52 EST | CLI Calculator | Mobile visual review | Chromium at 390px | Pass | Reviewed the stacked setup, example, and source cards. |

| 2026-12-05 02:54 EST | CLI Calculator | Production build and deployment | GitHub Actions | Pass | Build and deploy succeeded in run `47496333467`. |
| 2026-12-05 02:54 EST | CLI Calculator | Published case-study navigation and example | GitHub Pages / Chromium | Pass | Clicked the landing image and arrow, verified focus at Try it Out and both example notes, opened the code and tests, and returned to Selected Work. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Production build | Node.js 22 | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Keyboard shortcuts | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Back to Top styling and focus | Chromium | Fail | The shorter hero did not trigger Back to Top at the test’s previous scroll target. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Back to Top mobile and reduced motion | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Tab order and visible focus | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Mobile landing fit and touch | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Landing assets and contact links | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Art Conservator entry and reading order | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Art Conservator mobile and evidence links | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Shared-host game navigation | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Bench & Bolts entry links | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Bench & Bolts mobile, PRs, and demo | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | CLI Calculator entry links | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | CLI Calculator mobile setup | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:34 EST | Peer feedback #13 | Featured game navigation and title clearance | Chromium | Pass | Initial issue #13 implementation. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Production build | Node.js 22 | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Keyboard shortcuts | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Back to Top styling and focus | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Back to Top mobile and reduced motion | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Tab order and visible focus | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Mobile landing fit and touch | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Landing assets and contact links | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Art Conservator entry and reading order | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Art Conservator mobile and evidence links | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Shared-host game navigation | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Bench & Bolts entry links | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Bench & Bolts mobile, PRs, and demo | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | CLI Calculator entry links | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | CLI Calculator mobile setup | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Featured game navigation and title clearance | Chromium | Pass | Issue #13 rerun. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Production build | Node.js 22 | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Keyboard shortcuts | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Back to Top styling and focus | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Back to Top mobile and reduced motion | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Tab order and visible focus | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Mobile landing fit and touch | Chromium | Fail | Decorative orbit extended 3px beyond the phone viewport. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Landing assets and contact links | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Art Conservator entry and reading order | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Art Conservator mobile and evidence links | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Shared-host game navigation | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Bench & Bolts entry links | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Bench & Bolts mobile, PRs, and demo | Chromium | Fail | Mobile width assertion saw a 3px overflow during navigation from the landing page. |
| 2026-12-05 15:41 EST | Peer feedback #13 | CLI Calculator entry links | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | CLI Calculator mobile setup | Chromium | Pass | Updated Screens first build. |
| 2026-12-05 15:41 EST | Peer feedback #13 | Featured game navigation and title clearance | Chromium | Fail | Hero overflowed at 390px. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Production build | Node.js 22 | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Keyboard shortcuts | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Back to Top styling and focus | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Back to Top mobile and reduced motion | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Tab order and visible focus | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Mobile landing fit and touch | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Landing assets and contact links | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Art Conservator entry and reading order | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Art Conservator mobile and evidence links | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Shared-host game navigation | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Bench & Bolts entry links | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Bench & Bolts mobile, PRs, and demo | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | CLI Calculator entry links | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | CLI Calculator mobile setup | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Featured game navigation and title clearance | Chromium | Pass | Updated Screens inset correction. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Production build | Node.js 22 | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Keyboard shortcuts | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Back to Top styling and focus | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Back to Top mobile and reduced motion | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Tab order and visible focus | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Mobile landing fit and touch | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Landing assets and contact links | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Art Conservator entry and reading order | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Art Conservator mobile and evidence links | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Shared-host game navigation | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Bench & Bolts entry links | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Bench & Bolts mobile, PRs, and demo | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | CLI Calculator entry links | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | CLI Calculator mobile setup | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Featured game navigation and title clearance | Chromium | Pass | Updated Screens title sizing. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Production build | Node.js 22 | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Keyboard shortcuts | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Back to Top styling and focus | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Back to Top mobile and reduced motion | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Tab order and visible focus | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Mobile landing fit and touch | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Landing assets and contact links | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Art Conservator entry and reading order | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Art Conservator mobile and evidence links | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Shared-host game navigation | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Bench & Bolts entry links | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Bench & Bolts mobile, PRs, and demo | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | CLI Calculator entry links | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | CLI Calculator mobile setup | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Featured game navigation and title clearance | Chromium | Pass | Final artwork crop. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Home accessibility scan at 1298px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Bench & Bolts accessibility scan at 1298px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Home accessibility scan at 390px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:35 EST | Peer feedback #13 | Bench & Bolts accessibility scan at 390px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Home accessibility scan at 1328px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:42 EST | Peer feedback #13 | Home accessibility scan at 390px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Home accessibility scan at 1328px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:43 EST | Peer feedback #13 | Home accessibility scan at 390px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Home accessibility scan at 1328px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Home accessibility scan at 390px | axe-core / Chromium | Pass | No WCAG 2.0 or 2.1 A/AA violations reported. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Final hero visual review at 1328px | Chromium | Pass | Compared with Updated Screens. Verified heading clearance and artwork placement. |
| 2026-12-05 15:44 EST | Peer feedback #13 | Final hero visual review at 390px | Chromium | Pass | Compared with Updated Screens. Verified heading clearance and artwork placement. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Production build | Node.js 22 | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Keyboard shortcuts | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Back to Top styling and focus | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Back to Top mobile and reduced motion | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Tab order and visible focus | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Mobile landing fit and touch | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Landing assets and contact links | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Art Conservator entry and reading order | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Art Conservator mobile and evidence links | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Shared-host game navigation | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Bench & Bolts entry links | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Bench & Bolts mobile, PRs, and demo | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | CLI Calculator entry links | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | CLI Calculator mobile setup | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Featured game navigation and title clearance | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Home accessibility scan at 1328px | axe-core / Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Home accessibility scan at 390px | axe-core / Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Final hero visual review at 1328px | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |
| 2026-12-05 15:49 EST | Hero alignment and outlines | Final hero visual review at 390px | Chromium | Pass | Verified with the straight gameplay image and revised outlines. |

| 2026-12-05 15:51 EST | Peer feedback #13 | Production build and deployment | GitHub Actions | Pass | Build and deploy succeeded in run `47567774691`. |
| 2026-12-05 15:51 EST | Peer feedback #13 | Published hero and contribution links | GitHub Pages / Chromium | Pass | Clicked All Projects, Try the Game!, both PR links, and SPEC & Planning. Verified the Bench & Bolts feedback heading. |

## Phase 1

| Date | Check | Environment | Result |
| --- | --- | --- | --- |
| 2026-11-27 | Clean dependency install and production build | macOS, Node.js 22, VitePress preview | Passed. The build generated the three pages and static assets. |
| 2026-11-27 | Direct routes and section targets | Chromium, local production preview | Passed. Home, Projects, Contact & Resume, contact and résumé fragments, the legacy contact fragment, and both case-study targets loaded under the GitHub Pages base path. |
| 2026-11-27 | Keyboard and navigation state | Chromium, local production preview | Passed. Tab and Shift+Tab showed visible focus, Enter activated navigation, the skip link focused the main landmark, Contact and Resume showed the correct active state, and PortfolioHome returned home. No uncaught browser errors. |
| 2026-11-27 | Responsive layout and contrast | Chromium at 1440, 390, and 320 CSS pixels | Passed. All Phase 1 pages fit without horizontal overflow. Tested navigation, body, and focus palette combinations on the solid surfaces ranged from 5.99:1 to 15.21:1. |
| 2026-11-27 | Published Phase 1 smoke test | GitHub Pages and Chromium | Passed. All three routes, fragments, keyboard navigation, and reflow at 1440, 390, and 320 CSS pixels worked on the deployed site. |

The full phone, zoom, visual comparison, and published link checks in the build spec are pending for the completed portfolio.

## Phase 2

| Date | Check | Environment | Result |
| --- | --- | --- | --- |
| 2026-11-27 | Production build and original copy | macOS, Node.js 22, Chromium | Passed. VitePress built successfully. The three headings and paragraphs matched the original portfolio. |
| 2026-11-27 | Homepage visual review and reflow | Chromium at 1440, 390, and 320 CSS pixels | Passed. Desktop screenshot reviewed against the About Me mockup. Cards stacked at narrow widths without horizontal overflow. |
| 2026-11-27 | Homepage text contrast | CSS palette calculation | Passed. Checked body, accent, and action text combinations ranged from 6.07:1 to 16.14:1. |
| 2026-11-27 | Homepage links and keyboard focus | Chromium, local production preview | Passed. Tab reached all five homepage actions with visible focus. Enter opened the intended route or section. No browser errors or failed requests. |

Physical phone and full site accessibility checks remain scheduled for the completed portfolio.

## Phase 3

| Date | Check | Environment | Result |
| --- | --- | --- | --- |
| 2026-11-27 | Production build and project content | macOS, Node.js 22, Chromium | Passed. Both case studies preserve the source card text and attribution. The individual Honest Status uses the approved wording. The game preview loaded with its original alternative text. |
| 2026-11-27 | Projects visual review and reflow | Chromium at 1440, 390, and 320 CSS pixels | Passed. Desktop screenshot reviewed against the Projects mockup. Cards and evidence panels stacked on narrow screens without horizontal overflow. |
| 2026-11-27 | Keyboard navigation | Chromium, local production preview | Passed. Tab and Shift+Tab reached the jump buttons with visible focus. Enter moved focus to each case-study heading and Tab continued to its evidence links. |
| 2026-11-27 | Project evidence destinations | HTTPS and Chromium | Passed. All six original URLs returned HTTP 200 and were preserved in the built page. The pending group demo remained plain text. |

## Phase 4

| Date | Check | Environment | Result |
| --- | --- | --- | --- |
| 2026-11-27 | Production build and résumé content | macOS, Node.js 22, Chromium | Passed. The build includes the education, experience, certificates, skills, volunteer experience, and awards from both pages of the supplied résumé. |
| 2026-11-27 | Contact & Resume visual review and reflow | Chromium at 1440, 720, 390, and 320 CSS pixels | Passed. Reviewed the desktop layout against the mockup. The résumé and contact columns stacked without horizontal overflow. |
| 2026-11-27 | Keyboard navigation and email links | Chromium, local production preview | Passed. Contact and Resume jumps focused the correct headings. Tab reached the request and contact links with visible focus. Enter on the request link targeted the configured address with the subject “Portfolio PDF Request.” Enter on the contact link targeted the same address without a subject. |
| 2026-11-27 | External contact links | HTTPS and Chromium | Both GitHub URLs returned HTTP 200. The LinkedIn link matches the supplied profile URL. LinkedIn returned HTTP 999 to the automated request. See Phase 5 for the manual verification. |

## Phase 5 — Final verification

| Date | Check | Environment | Result |
| --- | --- | --- | --- |
| 2026-11-27 | Production build and content review | Node.js 22, VitePress | Passed. Updated the art restoration **Built So Far** text to match the completed integrated build. The shipped preview has descriptive alternative text. |
| 2026-11-27 | Responsive layout and touch navigation | Live site, Chromium at 1440, 720, 390, and 320 CSS pixels, plus iPhone 13 emulation | Passed. All three routes fit without horizontal overflow. Tapping the homepage shortcut, case-study jump, and Contact link reached the intended destinations. See the physical-phone check below. |
| 2026-11-27 | Browser zoom | Live site, Chrome for Testing at 200% | Passed. All three pages reflowed without horizontal overflow at 200% browser zoom. |
| 2026-11-27 | Keyboard and accessibility | Live site, Chromium and axe-core | Passed. All visible controls were reachable with visible keyboard focus. Checked heading and landmark structure, skip link, case-study and contact jumps, and the game image description. The automated WCAG 2.0 and 2.1 A/AA scan reported zero violations on all three pages at 1440 and 390 CSS pixels. |
| 2026-11-27 | Published links and PDF request | Live site, Chromium and HTTPS requests | All 10 internal targets and eight external HTTPS destinations resolved. Both mail links targeted the intended address. The PDF request included the subject “Portfolio PDF Request.” LinkedIn returned HTTP 999 in the automated checks. See the manual LinkedIn check below. |
| 2026-11-27 | Physical-phone verification | Developer manual check on the live site | Passed, as reported by the developer. |
| 2026-11-27 | LinkedIn profile verification | Developer manual check from Contact & Links | Passed, as reported by the developer. |
