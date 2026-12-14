# The Small Museum AI Handbook

A free, plain-English manual and printable toolkit for volunteer docents and small historical-society staff who write exhibit labels, school-tour scripts, collection notes, grant blurbs, and newsletters alone.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io/) for the people who keep local history alive on evenings and weekends. No accounts, no installs, no collection software required.

## What you get

- **Eight Markdown guides** in [`docs/`](docs/index.md), about 12,000 words, warm and practical.
- **A rendered one-page handbook** at [`site/handbook.html`](site/handbook.html) if you would rather read in a browser.
- **A static companion site** in [`site/`](site/index.html) with editable, printable exhibit labels and tour cards.
- **Six accuracy-review drills** with answer keys, so you can practice catching invented donors, wrong dates, and ghost citations.
- **Copyable checklists** for labels, tours, collection notes, grants, and newsletters.

The core method is simple: **AI drafts. You verify. A human approves.**

## Usage

Everything runs offline after you download the folder. You need Node.js 20 or newer for the tests and Python 3 for the optional local web server, but you can read and print the site with only a browser. There is nothing to install to read, print, or run the checks.

```bash
# 1. Move into the project folder (use your own path if different)
cd ai-for-small-museum-volunteers-guide

# 2. Run the offline checks: file presence, word count, local links, license line
npm test

# 3. Serve the static site locally
python3 -m http.server 8000

# 4. Open the printable tools in your browser
#    http://localhost:8000/site/
#    http://localhost:8000/site/labels.html
#    http://localhost:8000/site/tour-cards.html
```

If you prefer Node's built-in test runner directly:

```bash
node --test tests/content.test.mjs
```

You can also skip the server and open `site/index.html` directly by double-clicking it. The pages use relative links and work from the filesystem. To stop the local server, press `Ctrl+C` in the terminal.

### Read the manual

Open [`site/handbook.html`](site/handbook.html) for the rendered one-page version, or [`docs/index.md`](docs/index.md) for the Markdown source in any Markdown reader, text editor, or browser. Start with [Before You Start](site/handbook.html#before-you-start) if you only have fifteen minutes.

### Rebuild the rendered handbook (optional)

The generated HTML is committed, so you do not need this step to read or print. If you edit the Markdown and want to refresh the one-page version, install the Python Markdown package once and run the build script:

```bash
python3 -m pip install markdown
python3 scripts/build_handbook.py
```

### Print a label or tour card

1. Start the local server with the command above.
2. Open `http://localhost:8000/site/labels.html` or `http://localhost:8000/site/tour-cards.html`.
3. Click the example text and type your own verified facts.
4. Use the **Print** button, or save the page as a PDF.
5. Print at 100 percent scale on card stock. The label page prints one large or standard label per page, or two small labels per page. The tour-card page prints six cards per sheet.

## What is inside

| Path | Purpose |
| --- | --- |
| [`docs/index.md`](docs/index.md) | Handbook home, who it is for, and how to start |
| [`docs/01-before-you-start.md`](docs/01-before-you-start.md) | Privacy, permissions, and the four-step loop |
| [`docs/02-accessible-labels.md`](docs/02-accessible-labels.md) | Label formula, plain language, alt text, and examples |
| [`docs/03-tour-outlines.md`](docs/03-tour-outlines.md) | Tours for 30, 45, and 60 minutes, plus stop cards |
| [`docs/04-collection-notes.md`](docs/04-collection-notes.md) | Records, provenance, condition notes, and safe prompts |
| [`docs/05-grant-checklists.md`](docs/05-grant-checklists.md) | Need statements, outcomes, budgets, and a submission checklist |
| [`docs/06-newsletters.md`](docs/06-newsletters.md) | One lead, three shorts, and accessible email habits |
| [`docs/07-accuracy-review-drills.md`](docs/07-accuracy-review-drills.md) | Six drills with answer keys and a sign-off log |
| [`docs/08-templates-and-printables.md`](docs/08-templates-and-printables.md) | Printing and editing the label and tour-card templates |
| [`site/index.html`](site/index.html) | Static site overview and links to every guide |
| [`site/handbook.html`](site/handbook.html) | Rendered one-page version of all eight guides |
| [`site/labels.html`](site/labels.html) | Editable, printable exhibit labels in three sizes |
| [`site/tour-cards.html`](site/tour-cards.html) | Six editable, printable five-part tour cards |
| [`scripts/build_handbook.py`](scripts/build_handbook.py) | Optional generator for the rendered handbook |
| [`tests/content.test.mjs`](tests/content.test.mjs) | Offline checks for files, links, word count, and license |

## Safety and accuracy

AI is a drafting partner, not an authority. Do not paste donor names, visitor details, unpublished provenance, appraisal values, or images of living people into a public AI tool. Verify every name, date, number, and object claim against your accession records, deeds, newspapers, or other primary sources. Have a second person approve public text. For rights, repatriation, legal, tax, or conservation questions, ask a qualified person.

The handbook is aligned with public guidance from the American Association for State and Local History, the National Council on Public History, the Smithsonian's accessibility program, the Web Content Accessibility Guidelines 2.2, and plainlanguage.gov. Read the current official guidance at the links inside the grant and label guides when you apply or publish.

## Project structure

```text
.
├── docs/                  Markdown handbook (eight guides)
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
