#!/usr/bin/env python3
"""Build site/handbook.html from the Markdown guides in docs/.

Requires the Python package "markdown" (pip install markdown).
The generated HTML is committed, so readers do not need Python.
"""

from pathlib import Path
import re

import markdown

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = ROOT / "site" / "handbook.html"

ORDER = [
    "index.md",
    "01-before-you-start.md",
    "02-accessible-labels.md",
    "03-tour-outlines.md",
    "04-collection-notes.md",
    "05-grant-checklists.md",
    "06-newsletters.md",
    "07-accuracy-review-drills.md",
    "08-templates-and-printables.md",
]

LINK_MAP = {
    "index.md": "#top",
    "01-before-you-start.md": "#before-you-start",
    "02-accessible-labels.md": "#accessible-exhibit-labels",
    "03-tour-outlines.md": "#tour-outlines-and-tour-cards",
    "04-collection-notes.md": "#collection-notes",
    "05-grant-checklists.md": "#grant-checklists",
    "06-newsletters.md": "#newsletters",
    "07-accuracy-review-drills.md": "#accuracy-review-drills",
    "08-templates-and-printables.md": "#templates-and-printables",
    "../site/index.html": "index.html",
    "../site/labels.html": "labels.html",
    "../site/tour-cards.html": "tour-cards.html",
}

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="The complete Small Museum AI Handbook: plain-English help for volunteer docents and one-person historical societies.">
  <title>The Handbook | The Small Museum AI Handbook</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>

  <header class="site-header no-print">
    <div class="wrap">
      <p class="brand"><a href="index.html">The Small Museum AI Handbook</a></p>
      <nav class="main-nav" aria-label="Main">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="labels.html">Labels</a></li>
          <li><a href="tour-cards.html">Tour cards</a></li>
          <li><a href="review-sheet.html">Review sheet</a></li>
          <li><a href="handbook.html" aria-current="page">Handbook</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main">
    <div class="wrap">
      <p class="eyebrow no-print">The complete handbook</p>
      <h1>The Small Museum AI Handbook</h1>
      <p class="lede no-print">Read the whole manual on one page. The Markdown source lives in <a href="../docs/index.md">docs/</a> and the printable tools are on the <a href="labels.html">label</a> and <a href="tour-cards.html">tour-card</a> pages.</p>
      <article class="handbook" id="top">
{{BODY}}
      </article>
    </div>
  </main>

  <footer class="site-footer no-print">
    <div class="wrap">
      <p>The Small Museum AI Handbook, copyright (c) 2026 Asdale Dynamics, LLC.</p>
      <p>Released under the <a href="../LICENSE">MIT License</a>. Verify all local facts before publishing.</p>
    </div>
  </footer>
</body>
</html>
"""


def transform(text: str, demote: bool) -> str:
    """Demote headings and draw checklist boxes, but leave code fences alone."""
    lines = []
    in_fence = False
    for line in text.splitlines(keepends=True):
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
            lines.append(line)
            continue
        if not in_fence:
            if demote and re.match(r"^#{1,5} ", line):
                line = "#" + line
            line = line.replace(
                "- [ ] ",
                '- <span class="box" aria-hidden="true"></span> ',
            )
        lines.append(line)
    return "".join(lines)


def rewrite_links(html: str) -> str:
    def replace(match: re.Match) -> str:
        href = match.group(1)
        path, _, fragment = href.partition("#")
        if path in LINK_MAP:
            mapped = LINK_MAP[path]
            if mapped.startswith("#"):
                return f'href="{mapped}"'
            suffix = f"#{fragment}" if fragment else ""
            return f'href="{mapped}{suffix}"'
        return match.group(0)

    return re.sub(r'href="([^"]+)"', replace, html)


def main() -> None:
    parts = []
    for name in ORDER:
        text = (DOCS / name).read_text(encoding="utf-8")
        if name == "index.md":
            text = re.sub(r"^# .*\n+", "", text, count=1)
            text = re.sub(r"^\*\*[^\n]+\*\*\n+", "", text, count=1)
            parts.append(transform(text, demote=False))
        else:
            parts.append(transform(text, demote=True))

    combined = "\n\n---\n\n".join(parts)
    body = markdown.markdown(
        combined,
        extensions=["extra", "toc", "sane_lists"],
    )
    body = rewrite_links(body)
    OUT.write_text(PAGE.replace("{{BODY}}", body), encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
