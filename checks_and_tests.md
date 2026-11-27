# Website checks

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
| 2026-11-27 | Keyboard navigation and email links | Chromium, local production preview | Passed. Contact and Resume jumps focused the correct headings. Tab reached the request and contact links with visible focus. Enter on the request link targeted `sk3724@njit.edu` with the subject “Portfolio PDF Request.” Enter on the contact link targeted the same address without a subject. |
| 2026-11-27 | External contact links | HTTPS and Chromium | Both GitHub URLs returned HTTP 200. The LinkedIn link matches the supplied profile URL. LinkedIn returned HTTP 999 to the automated request, so destination availability remains unverified. |
