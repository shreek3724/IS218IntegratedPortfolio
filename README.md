# IS218 Integrated Portfolio

- [Build specification](SPEC.md)
- [Portfolio website](https://shreek3724.github.io/IS218IntegratedPortfolio/)
- [Project record](https://github.com/shreek3724/IS218-003-Review-1-Plan-Portfolio/blob/main/project_record.md)

## Run locally

With Node.js 22 installed, run `npm ci` and `npm run dev`. Open the URL printed by VitePress.

Run `npm run build` to generate the static site and `npm run preview` to serve that build locally. GitHub Pages uses the workflow in `.github/workflows/deploy.yml`.

## Improve and Hand Off

[Live portfolio](https://shreek3724.github.io/IS218IntegratedPortfolio/) · [Portfolio repository](https://github.com/shreek3724/IS218IntegratedPortfolio) · [Peer feedback issue #6](https://github.com/shreek3724/IS218IntegratedPortfolio/issues/6)

My reviewer tried to advance using the keyboard and asked for a way to get back to the top. Enter and Right Arrow now advance in the site's navigation order, and Left Arrow goes back. Focus moves to the destination heading. The lower-right Back to Top button shares the homepage Projects button styling and respects reduced motion.

The production build and three Chromium checks passed. They covered navigation boundaries, native link activation, focus, button styling and visibility, and mobile touch with reduced motion. To rerun them, use `npx playwright install chromium`, `npm run build`, and `npm test`. The tests start their own local preview.

The in-person peer retry is pending. Ask the reviewer to start on About Me, press Enter to open Projects and Right Arrow to open Contact, then scroll down and use Back to Top.
