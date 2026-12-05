# IS218 Integrated Portfolio

- [RevampSpec — current site specification](RevampSpec.md)
- [Original build specification](SPEC.md)
- [Portfolio website](https://shreek3724.github.io/IS218IntegratedPortfolio/)
- [Project record](https://github.com/shreek3724/IS218-003-Review-1-Plan-Portfolio/blob/main/project_record.md)

## Run locally

With Node.js 22 installed, run `npm ci` and `npm run dev`. Open the URL printed by VitePress.

Run `npm run build` to generate the static site and `npm run preview` to serve that build locally. GitHub Pages uses the workflow in `.github/workflows/deploy.yml`.

## Improve and Hand Off

[Live portfolio](https://shreek3724.github.io/IS218IntegratedPortfolio/) · [Portfolio repository](https://github.com/shreek3724/IS218IntegratedPortfolio) · [Peer feedback issue #6](https://github.com/shreek3724/IS218IntegratedPortfolio/issues/6)

See the Canvas submission on Review 4 for additional details on the peer review, design decisions, verification, or information you may need or want.

My reviewer tried to advance using the keyboard and asked for a way to get back to the top. Enter and Right Arrow now advance in the site's navigation order, and Left Arrow goes back. Focus moves to the destination heading. The lower-right Back to Top button shares the homepage Projects button styling and respects reduced motion. Changes were made based on this feedback and were confirmed through the peer re-trying navigation of the portfolio.

The [test log](checks_and_tests.md) records the original portfolio checks and current landing-page results. To run the current Playwright suite, use `npx playwright install chromium`, `npm run build`, and `npm test`. The tests start their own local preview.

## Update the landing page

Edit landing-page text, project cards, and contact destinations in [docs/index.md](docs/index.md). To activate a project arrow, set its `href` to a route such as `/art-conservator`. VitePress adds the repository base path. Store replacement artwork in [docs/assets/landing](docs/assets/landing) and update the matching image import and alternative text. For spacing, colors, typography, and mobile layout, edit [landing.css](docs/.vitepress/theme/landing.css). The navigation and keyboard behavior are in [LandingLayout.vue](docs/.vitepress/theme/LandingLayout.vue).

## Update Art Conservator

Edit case-study text, link destinations, and image references in [docs/art-conservator.md](docs/art-conservator.md). Store replacement screenshots in [docs/assets/art-conservator](docs/assets/art-conservator) and edit the layout in [art-conservator.css](docs/.vitepress/theme/art-conservator.css).

## Update Bench & Bolts

Edit the case-study text, evidence links, and screenshot references in [docs/bench-bolts.md](docs/bench-bolts.md). Store replacement screenshots in [docs/assets/bench-bolts](docs/assets/bench-bolts) and edit the layout in [bench-bolts.css](docs/.vitepress/theme/bench-bolts.css).

## Update CLI Calculator

Edit the case-study copy, commands, evidence links, and screenshot reference in [docs/cli-calculator.md](docs/cli-calculator.md). Store replacement artwork in [docs/assets/cli-calculator](docs/assets/cli-calculator) and update the layout in [cli-calculator.css](docs/.vitepress/theme/cli-calculator.css).
