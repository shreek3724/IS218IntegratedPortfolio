# RevampSpec

**This is the current specification for the IS218 Integrated Portfolio.** The revamped landing page and the Art Conservator and Bench & Bolts case studies are live. The CLI Calculator case study is pending. See the [original build specification](SPEC.md) for the previous design.

## Design and content

- Use the new Figma design for the layout, images, and supplied copy. Start with a viewable Figma link and any available mobile frames. If access is limited, use PNG frame exports and separate image or icon assets.
- Map every navigation item, button, and link to its intended page, section, or external URL. After reviewing the design, ask the portfolio owner for missing copy and destinations in one list organized by page and control. Replace placeholders with approved content and remove drafting prompts from the published site.
- Use the mobile frames when supplied. When only desktop frames are available, adapt them into a responsive layout with readable content, usable touch controls, and no horizontal overflow.

## Stack, archive, and deployment

- Keep VitePress 1.6.4, Vue 3.5, the custom Vue theme, Markdown and HTML pages, and CSS. Keep Node.js 22 in GitHub Actions, npm and its lockfile, and the existing `dev`, `build`, `preview`, and `test` scripts. [Package configuration](package.json)
- Keep the same GitHub repository and GitHub Pages base path (`/IS218IntegratedPortfolio/`) with clean URLs. Continue building from `docs/` and deploying `docs/.vitepress/dist` through the existing workflow. [VitePress config](docs/.vitepress/config.mjs) · [Deployment workflow](.github/workflows/deploy.yml)
- Preserve the current portfolio's source and assets in a tracked top-level `archive/` folder for reference. Keep the archive outside the published build. Publish the revamped homepage at the [existing portfolio URL](https://shreek3724.github.io/IS218IntegratedPortfolio/).

## Accessibility and mobile acceptance criteria

- Visitors can move through menus, buttons, and links with Tab and Shift+Tab in a logical order and see which control has focus. Native keyboard activation works. Keep the skip link and preserve the existing site-level keyboard navigation behavior with the new page order, including focus on destination headings after page and section jumps.
- Keep Back to Top keyboard- and touch-accessible, restore focus to the heading after activation, and honor reduced motion. Check heading hierarchy, landmarks, meaningful image alternatives, and text and focus contrast.
- On mobile, pages fit narrow viewports without horizontal scrolling. Tapping menus, buttons, and links reaches the intended destinations. Check reflow at 200% browser zoom.

## Maintaining the portfolio

- Keep page copy, link destinations, and image references in the relevant page content. Store replaceable assets under descriptive names and keep their alternative text with the page that uses them.
- Keep shared colors, typography, and spacing in CSS. Scope page-specific layouts to the page and reuse components where multiple pages share the same markup or behavior.
- Document where to update text, links, assets, and styles in the README as the new pages are added.

## Game plan

1. Review the Figma frames and assets, map the new pages and navigation, and get the missing placeholder content and link destinations from the portfolio owner.
2. Archive the existing portfolio in the repository, then implement the new pages, styling, and links using the existing stack. Check that assets and direct page URLs work under the GitHub Pages base path.
3. Update existing route, label, and styling assertions for the new design while retaining their behavioral coverage. Add Playwright Chromium tests for keyboard traversal, visible focus, activation, and destination focus, plus mobile viewport fit and touch navigation. Keep running the browser suite through `npm test` against a production preview. [Existing browser tests](test/portfolio.test.mjs)
4. Run the production build and browser suite. Repeat the relevant visual, link, zoom, contrast, and axe-core accessibility checks, and record the results. After deployment, verify the existing homepage URL, direct routes, and key links on GitHub Pages. [Checks and test log](checks_and_tests.md)

## Test results and phase completion

- Record each automated test and manual check in [checks_and_tests.md](checks_and_tests.md) as it runs. Include the date, time and time zone, development phase, test name, environment, and explicit **Pass** or **Fail** result. For failures, record what failed and keep each rerun as a separate entry so the original result stays visible.
- Run and log the checks for each development phase before starting the next one. If any test fails, stop at that phase, investigate and fix the failure, then rerun the failed test and relevant regression checks. Advance only when every required check for the phase has passed and its result is recorded.
