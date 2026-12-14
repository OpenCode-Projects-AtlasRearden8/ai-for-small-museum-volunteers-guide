# The Small Museum AI Handbook

A free, plain-English manual and printable toolkit for volunteer docents and one-to-three-person historical societies. Use it to draft accessible exhibit labels, school-tour scripts, collection notes, grant blurbs, and newsletters with AI, then verify every fact like a curator.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io/) for the people who keep local history alive on evenings and weekends. No accounts, no installs, no collection software, and no network connection are required to read or print it.

## Who it is for

- Volunteer docents at a local historical society, house museum, or county museum.
- A director or curator who is also the entire paid staff.
- A board member who inherited the newsletter because nobody else would do it.
- A beginner who is comfortable with email and a browser but has never used an AI tool.

You do not need to be technical. Every prompt works with a general-purpose assistant, and every guide ends with a checklist you can copy.

## What you can make with it

- A 40-to-80-word object label that a first-time visitor can understand.
- A 30-minute school-tour outline and a spoken script you can rehearse.
- A clean collection note that separates what you know from what you were told.
- A sourced need statement, project plan, and 100-word grant blurb.
- A one-lead, three-shorts member newsletter.
- A signed accuracy review that shows who checked which claim.

The core method is simple: **AI drafts. You verify. A human approves.**

## What you get

- **Eight Markdown guides** in [`docs/`](docs/index.md), about 14,000 words, warm and practical.
- **A rendered one-page handbook** at [`site/handbook.html`](site/handbook.html) if you would rather read in a browser.
- **A static companion site** in [`site/`](site/index.html) with editable printable labels, tour cards, and a curator review sheet.
- **Six accuracy-review drills** with answer keys, so you can practice catching invented donors, wrong dates, and ghost citations.
- **Copyable checklists** for labels, tours, collection notes, grants, and newsletters.
- **Offline tests** that check the files, links, word count, license line, and printable structure.

## Usage

Everything runs offline after you download the folder. You need Node.js 20 or newer for the tests and Python 3 for the optional local web server, but you can read and print the site with only a browser. There is nothing to install to read, print, or run the checks.

```bash
# 1. Move into the project folder (use your own path if different)
cd ai-for-small-museum-volunteers-guide

# 2. Run the offline checks: files, links, word count, license, printables
npm test

# 3. Serve the static site locally
python3 -m http.server 8000

# 4. Open the manual and printables in your browser
#    http://localhost:8000/site/
#    http://localhost:8000/site/handbook.html
#    http://localhost:8000/site/labels.html
#    http://localhost:8000/site/tour-cards.html
#    http://localhost:8000/site/review-sheet.html
```

If you prefer Node's built-in test runner directly:

```bash
node --test tests/content.test.mjs
```

You can also skip the server and open `site/index.html` directly by double-clicking it. The pages use relative links and work from the filesystem. To stop the local server, press `Ctrl+C` in the terminal.

### Read the manual

Open [`site/handbook.html`](site/handbook.html) for the rendered one-page version, or [`docs/index.md`](docs/index.md) for the Markdown source in any Markdown reader, text editor, or browser. Start with [Before You Start](site/handbook.html#before-you-start) if you only have fifteen minutes.

### Print a label, tour card, or review sheet

1. Start the local server with the command above, or open the HTML files directly.
2. Open `site/labels.html`, `site/tour-cards.html`, or `site/review-sheet.html`.
3. Click the example text or blank fields and type your own verified facts.
4. Use the **Print** button, or save the page as a PDF.
5. Print at 100 percent scale on card stock. Labels print one large or standard label per page, or two small labels per page. Tour cards print six per sheet. The review sheet prints on one letter page.

### Rebuild the rendered handbook (optional)

The generated HTML is committed, so you do not need this step to read or print. If you edit the Markdown and want to refresh the one-page version, install the Python Markdown package once and run the build script:

```bash
python3 -m pip install markdown
python3 scripts/build_handbook.py
```

## What is inside

| Path | Purpose |
| --- | --- |
| [`docs/index.md`](docs/index.md) | Handbook home, who it is for, sources, and how to start |
| [`docs/01-before-you-start.md`](docs/01-before-you-start.md) | Choosing a tool, privacy, permissions, and the four-step loop |
| [`docs/02-accessible-labels.md`](docs/02-accessible-labels.md) | Label formula, plain language, alt text, and before-and-after examples |
| [`docs/03-tour-outlines.md`](docs/03-tour-outlines.md) | 30, 45, and 60-minute tours, stop cards, and a full spoken script |
| [`docs/04-collection-notes.md`](docs/04-collection-notes.md) | Records, provenance, condition notes, and safe prompts |
| [`docs/05-grant-checklists.md`](docs/05-grant-checklists.md) | Need statements, outcomes, budgets, and a sample grant blurb |
| [`docs/06-newsletters.md`](docs/06-newsletters.md) | One lead, three shorts, and accessible email habits |
| [`docs/07-accuracy-review-drills.md`](docs/07-accuracy-review-drills.md) | Six drills with answer keys and a sign-off log |
| [`docs/08-templates-and-printables.md`](docs/08-templates-and-printables.md) | Printing and editing the label, tour-card, and review-sheet pages |
| [`site/index.html`](site/index.html) | Static site overview and links to every guide |
| [`site/handbook.html`](site/handbook.html) | Rendered one-page version of all eight guides |
| [`site/labels.html`](site/labels.html) | Editable, printable exhibit labels in three sizes |
| [`site/tour-cards.html`](site/tour-cards.html) | Six editable, printable five-part tour cards |
| [`site/review-sheet.html`](site/review-sheet.html) | One-page curator review and sign-off worksheet |
| [`scripts/build_handbook.py`](scripts/build_handbook.py) | Optional generator for the rendered handbook |
| [`tests/content.test.mjs`](tests/content.test.mjs) | Offline checks for files, links, word count, anchors, and license |

## Printables at a glance

| Page | Size | Use |
| --- | --- | --- |
| [Large label](site/labels.html) | 5 by 7 inches | Main objects, low-vision readers, 18-point body text |
| [Standard label](site/labels.html) | 4 by 6 inches | Most cases and wall labels, 16-point body text |
| [Small label](site/labels.html) | 3 by 5 inches | Tight cases and secondary objects, 14-point body text |
| [Tour cards](site/tour-cards.html) | Six per sheet | Five-part stop cards with cut lines |
| [Review sheet](site/review-sheet.html) | One letter page | Sources, decisions, notes, and signatures |

For permanent wall labels, use the large template or follow your exhibition designer's type-size advice. The small label is for tight cases, not for a main label viewed from several feet away.

## The method, in four steps

1. **Draft.** Give the AI your verified facts and a clear job. Be specific about audience, length, and tone.
2. **Check.** Compare every name, date, number, and object claim to a real source. Mark anything you cannot verify.
3. **Edit.** Rewrite in your voice, cut what you cannot support, and fix readability and accessibility.
4. **Approve.** Have a second person review the final text. Record who approved it and when.

The loop is deliberately human at both ends. AI sits in the middle, where it is useful.

## Testing and verification

The test suite runs entirely offline with Node's built-in test runner. It checks:

- Required files and the build verdict in `idea.md`.
- The exact MIT copyright line.
- The README usage commands and credit.
- At least three substantive guides and 3,000+ words.
- Every local Markdown and HTML link.
- Handbook anchors and rendered tables.
- Printable template counts, editable fields, and print CSS.
- No unfinished markers and no workflow files.

Run it with `npm test`. The suite uses no network access, no API keys, and no external services.

## Safety, privacy, and accessibility

AI is a drafting partner, not an authority. Do not paste donor names, visitor details, unpublished provenance, appraisal values, or images of living people into a public AI tool. Verify every name, date, number, and object claim against your accession records, deeds, newspapers, or other primary sources. Have a second person approve public text. For rights, repatriation, legal, tax, or conservation questions, ask a qualified person.

The site uses semantic headings, a skip link, strong contrast, large printable type, and editable fields with visible focus. Printable pages hide navigation and controls when printed.

The handbook is aligned with public guidance from the American Association for State and Local History, the National Council on Public History, the Smithsonian's accessibility program, the Web Content Accessibility Guidelines 2.2, plainlanguage.gov, the Institute of Museum and Library Services, the National Endowment for the Humanities, and the National Archives. Read the current official guidance at the links inside the guides when you apply or publish.

This edition was built against those public sources and includes a curator review workflow. It has not been independently certified by an outside curator or accessibility auditor. Run the [review sheet](site/review-sheet.html) with your own curator, board history chair, or collections manager before publishing local facts.

## What this is not

- Not legal, tax, medical, or conservation advice.
- Not a collections database or a replacement for your accession records.
- Not a guarantee that an AI output is accurate.
- Not a reason to skip your board, curator, or community review.
- Not a hosted service. It is a folder of files you can keep and print.

## Project structure

```text
.
├── docs/                  Markdown handbook (eight guides plus index)
├── site/                  Static HTML printables, overview, and rendered handbook
├── scripts/               Optional handbook build script
├── tests/                 Offline Node test suite
├── idea.md                Product rationale and build verdict
├── package.json           npm test script, no dependencies
├── README.md              This file
├── LICENSE                MIT License
└── STATUS.md              Build and verification report
```

## Credits

Written and maintained by **Asdale Dynamics, LLC**, Indiana. The goal is beginner-friendly AI education and practical tools that a small organization can actually use.

## License

Released under the [MIT License](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.
