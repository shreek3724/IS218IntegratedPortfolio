# IS218 Portfolio — Three-Page Build Specification

## Scope and references

Build a public VitePress portfolio and deploy it to GitHub Pages through GitHub Actions. Use a custom VitePress theme with a shared header, footer, page layout, and reusable card and evidence-row styles. Keep each piece of portfolio copy and each destination in one maintainable Markdown or data source. Configure routes, assets, and the résumé PDF to work under the deployed repository base path.

The three PNGs below define the visual design. The published first portfolio defines the content. Preserve its section headings, paragraphs, lists, attribution, and link labels and destinations. Let the mockup layout expand to fit the original copy. Use the mockup labels for new navigation, decorative section labels, and calls to action where the original has no counterpart. Treat sample bios, responsibilities, project milestones, and résumé entries in the images as layout examples. Request approval before any substantive change to the published wording, including changes to reconcile a status conflict.

| Page | Desktop mockup | First portfolio content |
| --- | --- | --- |
| About Me | [about-me.png](design/mockups/about-me.png) | [Original About Me](https://shreek3724.github.io/IS218-Portfolio/) |
| Projects | [projects.png](design/mockups/projects.png) | [Original Projects](https://shreek3724.github.io/IS218-Portfolio/projects) |
| Contact & Resume | [contact-and-resume.png](design/mockups/contact-and-resume.png) | [Original Contact & Resume](https://shreek3724.github.io/IS218-Portfolio/contact-resume) |

## Shared design and navigation

- Reproduce the lightly dotted off-white canvas, oversized dark headings, muted gray body text, purple accents, fine dividers, and generous section spacing. Use a bold, tightly spaced sans serif for headings and a tracked monospaced style for the small purple labels. Match the mockups' type proportions and spacing at desktop widths.
- Use peach, lavender, and mint in that order for three-card grids. Match the rounded corners, thin borders, small card numbers, and understated rings at the upper right. Let cards grow naturally and align them within each desktop row.
- Recreate the PortfolioHome wordmark with the coral dot, lavender active navigation treatment, decorative music notes and waveform, and the footer with the music note, mockup tagline, and portfolio signature. Keep decorative marks out of the accessibility tree. Render meaningful text and links as HTML.
- Use the following routes relative to the deployment base. Use normal links for page navigation and section jumps. Keep fragment targets clear of the header and usable by keyboard and through direct URLs.

| Control | Destination |
| --- | --- |
| PortfolioHome and About Me | `/` |
| Projects in the header, homepage shortcut, and bottom button | `/projects` |
| Contact in the header and homepage shortcut | `/contact-resume#contact` |
| Resume in the header and homepage shortcut | `/contact-resume#resume` |
| Contact & Resume bottom button | `/contact-resume` |
| Art Restoration Game project jump | `/projects#individual-project` |
| Customer Project jump | `/projects#group-project` |

Highlight About Me on the homepage, Projects on the Projects page, and Contact or Resume on the third page according to the fragment, defaulting to Resume. Expose the current page or location to assistive technology. Preserve the original `#contact-links` fragment as an alias for the contact section if practical.

## About Me

1. Build the centered hero with the small greeting, large Shree K name and coral accent, original major and minor, decorative notes and waveform, and pastel Projects, Contact, and Resume shortcut pills.
2. After the divider, place the About Me heading and three cards. Carry over **Who I am & What I Stand For**, **What I Demonstrate**, and **Future Opportunities & Goals** with their full original text. Use the existing copy for the introduction. Keep any new copy in the mockup's introductory text slot pending approval.
3. Center the Projects and Contact & Resume buttons below the cards.

## Projects

1. Build the left-aligned Projects hero, the pale note on the right, and the two purple case-study jump pills below the divider.
2. Stack both case studies in source order. Use the mockup's case-study labels and badges, title and attribution hierarchy, three-card grid, and divider spacing.
3. In each **Check it Out** panel, put **Honest Status** in a lavender callout on the left. On the right, show labeled rows with the original evidence links. Render unavailable evidence as the original plain status text. Preserve each separate link when a row has multiple destinations.
4. Keep the original **Game Preview** and its media after the individual evidence panel, styled to fit the page. Inspect the original media and include it with an accessible description where appropriate.

| Case study | Sections and evidence to carry over |
| --- | --- |
| **Art Conservation & Restoration Experience** | Keep the attribution, **What It Is**, **Built So Far**, **Learning**, **Honest Status**, and **Game Preview**. Carry over the [repository](https://github.com/shreek3724/IS218CreativeGameSlice2), [playable demo](https://shreek3724.github.io/IS218CreativeGameSlice2/), [checks job](https://github.com/shreek3724/IS218CreativeGameSlice2/actions/runs/44396434131/job/135127455493), and [workflow run](https://github.com/shreek3724/IS218CreativeGameSlice2/actions/runs/44396434131). |
| **Bench & Bolt · Repair Inquiry Queue** | Keep the attribution, **Summary**, **My Responsibilities**, **Teammate Responsibilities**, and **Honest Status**. Preserve Shree's coordinator queue role, Ann (Anya)'s intake role, and Dhruvi's SQLite storage role as described in the original. Carry over the [repository](https://github.com/apink634/is218-bench-bolt), [checks](https://github.com/apink634/is218-bench-bolt/actions/runs/44225587827), and the original pending demo text. |

The original individual **Built So Far** text calls the first demo in progress, while **Honest Status** says the first slice was built and the page links to a demo. Preserve the source wording in the content draft and flag the discrepancy for Shree to resolve before publication. Keep tasks listed under group responsibilities distinct from work confirmed complete.

## Contact & Resume

1. Match the left-aligned hero, pale music note, and divider. Put the résumé section first, with the lavender name band and PDF action above the white card body.
2. Carry over the full original résumé text and section headings. Use the narrower desktop column for education, certificates, and skills and the wider column for experience, volunteer and extracurricular involvement, and awards and achievements. Allow the card to extend for the complete content. Keep the original **Download résumé (PDF)** behavior with the [published PDF](https://shreek3724.github.io/IS218-Portfolio/Shreejitha-Kanduri-Resume.pdf) if it opens and is still the intended version. Use an owner-provided replacement if supplied.
3. Put **Contact & Links** on the left and four linked rows on the right, with labels, short destination text, dividers, and arrows. The rows link to the [personal GitHub](https://github.com/shreek3724), [LinkedIn](https://www.linkedin.com/in/shreejitha-kanduri-36054b28a/), [original portfolio repository](https://github.com/shreek3724/IS218-Portfolio), and `mailto:sk3724@njit.edu`.

## Responsive behavior

- Keep the mockup's three-card rows and split panels where the content fits. At narrow widths, stack cards in reading order, place Honest Status above its evidence rows, and stack résumé columns and the contact heading above the link rows.
- Let shortcut pills wrap. If the navbar needs to collapse, use a labeled, keyboard-operable menu button with an expanded state. Scale the hero type, spacing, and music notes so text and controls stay clear. Keep links and controls comfortably tappable.

## Build order and acceptance checks

1. Set up VitePress and GitHub Pages configuration, the shared theme, and the three routes.
2. Implement the layouts and navigation from the mockups, then import the published content and assets. Add the [project record](https://github.com/shreek3724/IS218-003-Review-1-Plan-Portfolio/blob/main/project_record.md) and the new deployed portfolio URL to README when available.
3. Run the following checks on the deployed site. Record the exact date, page, device or browser, result, and any issue in `checks_and_tests.md`.

- **Visual comparison:** Capture desktop screenshots of all three pages and compare them with the corresponding mockups for hierarchy, typography, colors, layout, and spacing. Allow height and line breaks to follow the real copy.
- **Content check:** Compare headings, paragraphs, lists, attribution, résumé sections, evidence, and links to the original. Confirm project statements are supportable and pending items render as text.
- **Phone and accessibility check:** Use an actual phone and a narrow browser viewport. Verify reflow at 200% zoom, no horizontal overflow or clipping, readable contrast, visible focus, descriptive page titles, logical headings, and semantic landmarks.
- **Keyboard check:** Use Tab and Shift+Tab to follow the reading order, Enter to open links, and Enter and Space to operate any mobile menu. Verify anchors land at the intended headings, focus stays visible, and navigation has no traps.
- **Link check:** Open every published destination, including direct routes, project jumps, profiles, repositories, playable demo, checks, PDF, and email. Confirm the PDF opens, email addresses the correct recipient, and all internal routes work under the GitHub Pages base path.

The audience explanation is deferred. Keep the full career reflection private in Canvas.
