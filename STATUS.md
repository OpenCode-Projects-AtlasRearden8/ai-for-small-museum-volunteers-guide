# Status

## What was built

A complete beginner manual and printable toolkit for volunteer docents and one-to-three-person historical societies, branded for Asdale Dynamics, LLC.

- **Nine Markdown guides** in `docs/` (14,108 words) covering the drafting loop, tool choice, accessible labels, a full 30-minute school-tour script, collection notes, grant blurbs, newsletters, accuracy drills, and printables.
- **A rendered one-page handbook** at `site/handbook.html` (50 printed pages at letter size), generated from the Markdown.
- **A static site** at `site/index.html` with three editable, printable label sizes, six printable five-part tour cards, and a one-page curator review sheet.
- **Six accuracy-review drills** with flawed drafts and answer keys, plus a verification ladder, red-flag phrases, a ten-minute review routine, and a sign-off log.
- **A one-page curator review sheet** at `site/review-sheet.html` for recording claims, sources, fixes, and sign-off before publication.
- **Offline tests** in `tests/content.test.mjs` covering required files, the idea statement, license line, README usage commands, word count, local links, printable structure, review-sheet fields, full tour script, grant blurb, tool-selection guidance, handbook anchors, and unfinished markers.
- **MIT LICENSE** with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`, credited in the README and site footers.

No secrets, API keys, personal data, remote repositories, or workflow files are included.

## How to run it

From the project folder:

```bash
# Run the offline checks
npm test

# Serve the site locally
python3 -m http.server 8000
```

Then open:

- `http://localhost:8000/site/` for the site home
- `http://localhost:8000/site/handbook.html` for the rendered manual
- `http://localhost:8000/site/labels.html` for printable labels
- `http://localhost:8000/site/tour-cards.html` for printable tour cards
- `http://localhost:8000/site/review-sheet.html` for the curator review sheet

You can also double-click `site/index.html`; the relative links work from the filesystem.

To rebuild the rendered handbook after editing the Markdown (optional):

```bash
python3 -m pip install markdown
python3 scripts/build_handbook.py
```

## Verification results

- `npm test`: **14 tests passed, 0 failed**, no network access required.
- Word count: **14,108 words** across nine Markdown docs (gate requires 3,000+ across 3+ docs).
- Local links: every Markdown and HTML link resolves; internal handbook anchors all have targets.
- Local server: all requested pages returned **HTTP 200** (`site/`, `index.html`, `handbook.html`, `labels.html`, `tour-cards.html`, `review-sheet.html`, `styles.css`, `docs/index.md`, `README.md`, `LICENSE`).
- Print rendering with headless Chrome: labels produce **3 letter pages** (one large, one standard, two small per sheet); tour cards produce **1 letter page** with six cards and no clipping; the review sheet produces **1 letter page**; the rendered handbook prints across **50 letter pages** with tables, code blocks, and checklist boxes rendered.
- Desktop and mobile screenshots of the site home were checked for layout and readability, and the review sheet was rendered and checked for fit.
- No unfinished markers (`TODO`, `TBD`, `FIXME`, lorem ipsum, insert prompts) appear in the public content.
- No `.github/workflows` directory exists, and no secrets or API keys are included.

## Known gaps

- The manual is aligned with public official sources and includes a curator review sheet, but this edition has not been independently signed off by an outside curator. Local facts still require review by the user's own curator, board history chair, or collections manager.
- Examples use a fictional Millville Historical Society. The names, dates, and objects are teaching examples, not real records.
- Official external links were not fetched during the offline test run. Users should read the current guidance on each official site before publishing or applying.
- The printable pages were checked visually and by rendered PDF, but no automated screen-reader or color-contrast audit was run. The styles use strong contrast, large type, semantic headings, a skip link, and visible focus states.
- The generated handbook is committed, but rebuilding it requires the Python `markdown` package. Reading and printing do not.
- Nothing was pushed, deployed, or published. The repository is local only.

## Repo state

The project is initialized as a local git repository, with this edition committed using the existing git identity. No remote is configured.
