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
