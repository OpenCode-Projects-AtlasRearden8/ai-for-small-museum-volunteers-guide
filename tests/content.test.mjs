import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(rel) {
  return readFileSync(path.join(root, rel), "utf8");
}

function isFile(rel) {
  const full = path.join(root, rel);
  return existsSync(full) && statSync(full).isFile();
}

function countWords(text) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()|-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

const docs = readdirSync(path.join(root, "docs"))
  .filter((name) => name.endsWith(".md"))
  .sort();

const htmlPages = [
  "site/index.html",
  "site/handbook.html",
  "site/labels.html",
  "site/tour-cards.html",
  "site/review-sheet.html",
];

const requiredFiles = [
  "idea.md",
  "README.md",
  "LICENSE",
  "docs/index.md",
  "docs/01-before-you-start.md",
  "docs/02-accessible-labels.md",
  "docs/03-tour-outlines.md",
  "docs/04-collection-notes.md",
  "docs/05-grant-checklists.md",
  "docs/06-newsletters.md",
  "docs/07-accuracy-review-drills.md",
  "docs/08-templates-and-printables.md",
  ...htmlPages,
  "site/styles.css",
  "scripts/build_handbook.py",
  "tests/content.test.mjs",
];

test("required files exist", () => {
  for (const rel of requiredFiles) {
    assert.ok(isFile(rel), `missing required file: ${rel}`);
  }
});

test("idea.md contains every required label and a BUILD verdict", () => {
  const idea = read("idea.md");
  const labels = ["Problem: ", "Who: ", "Today: ", "Alternatives: ", "Why this wins: "];
  for (const label of labels) {
    const line = idea.split(/\r?\n/).find((entry) => entry.startsWith(label));
    assert.ok(line, `idea.md is missing the line starting with "${label}"`);
    assert.ok(line.length > label.length + 20, `idea.md line is too thin: ${label}`);
  }
  assert.match(idea, /\nVERDICT: BUILD\s*$/, "idea.md must end with VERDICT: BUILD");
  assert.ok(!idea.includes("VERDICT: REJECT"), "idea.md must not contain a reject verdict");
});

test("LICENSE is MIT with the exact required copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.startsWith("MIT License"), "LICENSE must start with MIT License");
  const lines = license.split(/\r?\n/);
  assert.ok(
    lines.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain the exact copyright line",
  );
  assert.match(license, /Permission is hereby granted, free of charge/);
});

test("README has a Usage section, copy-paste commands, and strong orientation", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m, "README must have a top-level Usage heading");
  assert.match(readme, /```bash/, "README must include a bash command block");
  assert.match(readme, /npm test/, "README must show npm test");
  assert.match(readme, /python3 -m http\.server 8000/, "README must show the local server command");
  assert.match(readme, /node --test tests\/content\.test\.mjs/, "README must show the direct test command");
  assert.match(readme, /Asdale Dynamics, LLC/, "README must credit Asdale Dynamics, LLC");
  assert.match(readme, /docs\/index\.md/, "README must link to the manual");
  assert.match(readme, /site\/review-sheet\.html/, "README must link to the review sheet");
  for (const heading of [
    "## Who it is for",
    "## What you can make with it",
    "## Printables at a glance",
    "## Testing and verification",
    "## Safety, privacy, and accessibility",
    "## What this is not",
  ]) {
    assert.ok(readme.includes(heading), `README is missing ${heading}`);
  }
});

test("the manual has at least three docs and 3,000+ words", () => {
  assert.ok(docs.length >= 3, "docs/ must contain at least three Markdown guides");
  let total = 0;
  for (const name of docs) {
    const words = countWords(read(`docs/${name}`));
    assert.ok(words >= 300, `docs/${name} is too short (${words} words)`);
    total += words;
  }
  assert.ok(total >= 3000, `manual is too short (${total} words)`);
});

test("the handbook index links to every guide", () => {
  const index = read("docs/index.md");
  for (const name of docs) {
    if (name === "index.md") continue;
    assert.ok(index.includes(`(${name})`), `docs/index.md does not link to ${name}`);
  }
});

test("the manual covers scripts, grant blurbs, tool choice, and curator review", () => {
  const before = read("docs/01-before-you-start.md");
  const tour = read("docs/03-tour-outlines.md");
  const grants = read("docs/05-grant-checklists.md");
  const index = read("docs/index.md");

  assert.match(before, /## Choosing a tool without overthinking it/);
  assert.match(before, /privacy limits/i);
  assert.match(tour, /## A sample 30-minute school-tour script/);
  assert.match(tour, /## Adapt the script by grade level/);
  assert.match(tour, /### Draft a spoken script/);
  assert.match(grants, /## A sample grant blurb/);
  assert.match(grants, /50-word version/);
  assert.match(index, /### A curator review you can actually do/);
  assert.match(index, /### Official starting points/);
  assert.match(index, /curator review sheet/i);
});

test("all local Markdown and HTML links resolve", () => {
  const files = ["README.md", ...docs.map((name) => `docs/${name}`), ...htmlPages];

  for (const rel of files) {
    const text = read(rel);
    const targets = [];

    if (rel.endsWith(".md")) {
      const pattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
      let match;
      while ((match = pattern.exec(text)) !== null) targets.push(match[1]);
    } else {
      const pattern = /(?:href|src)\s*=\s*"([^"]+)"/g;
      let match;
      while ((match = pattern.exec(text)) !== null) targets.push(match[1]);
    }

    for (const target of targets) {
      const cleaned = target.split("#")[0].split("?")[0];
      if (!cleaned) continue;
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(cleaned)) continue;
      const resolved = path.resolve(path.dirname(path.join(root, rel)), cleaned);
      assert.ok(existsSync(resolved), `${rel} has a broken local link: ${target}`);
      assert.ok(statSync(resolved).isFile(), `${rel} link is not a file: ${target}`);
    }
  }
});

test("cross-page and same-page anchors resolve", () => {
  const idsByPage = new Map();
  for (const page of htmlPages) {
    const html = read(page);
    idsByPage.set(
      path.basename(page),
      new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1])),
    );
  }

  for (const page of htmlPages) {
    const html = read(page);
    for (const match of html.matchAll(/href="([^"#]*)#([^"]+)"/g)) {
      const target = match[1] || path.basename(page);
      const fragment = match[2];
      if (!idsByPage.has(target)) continue;
      assert.ok(
        idsByPage.get(target).has(fragment),
        `${page} points to a missing anchor: ${target}#${fragment}`,
      );
    }
  }
});

test("printable pages contain editable templates, review fields, and print styles", () => {
  const labels = read("site/labels.html");
  const cards = read("site/tour-cards.html");
  const sheet = read("site/review-sheet.html");
  const css = read("site/styles.css");

  assert.ok(labels.includes('class="label label--lg"'), "labels.html needs the 5x7 template");
  assert.ok(labels.includes('class="label label--md"'), "labels.html needs the 4x6 template");
  assert.ok(labels.includes('class="label label--sm"'), "labels.html needs the 3x5 template");
  assert.ok((labels.match(/contenteditable="true"/g) || []).length >= 6, "labels.html needs editable fields");

  assert.equal((cards.match(/class="tour-card"/g) || []).length, 6, "tour-cards.html needs six cards");
  assert.ok((cards.match(/contenteditable="true"/g) || []).length >= 12, "tour cards need editable fields");

  assert.match(sheet, /class="review-form"/, "review-sheet.html needs its form wrapper");
  assert.match(sheet, /class="review-table"/, "review-sheet.html needs a claims table");
  assert.match(sheet, /Source checked/, "review-sheet.html needs a source column");
  assert.match(sheet, /Reviewer signature/, "review-sheet.html needs a signature line");
  assert.match(sheet, /onclick="window\.print\(\)"/, "review-sheet.html needs a print button");
  assert.ok((sheet.match(/contenteditable="true"/g) || []).length >= 20, "review sheet needs fillable fields");

  assert.match(css, /@media print/, "styles.css needs print rules");
  assert.match(css, /@page/, "styles.css needs a page rule");
  assert.match(css, /contenteditable/, "styles.css needs editable-field styles");
  assert.match(css, /\.review-table/, "styles.css needs review-sheet styles");
});

test("site home links to the handbook and all printables", () => {
  const home = read("site/index.html");
  assert.ok(home.includes("handbook.html"), "site home must link to the rendered handbook");
  assert.ok(home.includes("../docs/index.md"), "site home must link to the Markdown source");
  assert.ok(home.includes("labels.html"), "site home must link to labels");
  assert.ok(home.includes("tour-cards.html"), "site home must link to tour cards");
  assert.ok(home.includes("review-sheet.html"), "site home must link to the review sheet");
  assert.ok(home.includes("Asdale Dynamics, LLC"), "site footer must credit Asdale Dynamics, LLC");
});

test("handbook is a rendered single-page manual with working anchors", () => {
  const html = read("site/handbook.html");
  assert.match(html, /class="handbook"/, "handbook needs its reading wrapper");
  assert.match(html, /id="top"/, "handbook needs a top anchor");
  assert.match(html, />Before You Start</, "handbook must include the opening guide");
  assert.match(html, /Accessible Exhibit Labels/, "handbook must include the label guide");
  assert.match(html, /Tour Outlines and Tour Cards/, "handbook must include the tour guide");
  assert.match(html, /A sample 30-minute school-tour script/, "handbook must include the spoken script");
  assert.match(html, /A sample grant blurb/, "handbook must include the grant blurb");
  assert.match(html, /Accuracy-Review Drills/, "handbook must include the drills");
  assert.match(html, /<table>/, "handbook must render Markdown tables");

  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(anchors.length >= 8, "handbook needs its internal table of contents");
  for (const anchor of anchors) {
    assert.ok(ids.has(anchor), `handbook has a missing anchor target: #${anchor}`);
  }

  const markdownLinks = [...html.matchAll(/href="([^"]*\.md)"/g)].map((match) => match[1]);
  for (const link of markdownLinks) {
    assert.ok(link.startsWith("../"), `handbook has an unresolved local Markdown link: ${link}`);
  }
});

test("site pages load no external scripts, styles, fonts, or images", () => {
  for (const page of htmlPages) {
    const html = read(page);
    assert.ok(!/<script\s+[^>]*src\s*=\s*"https?:/i.test(html), `${page} loads an external script`);
    assert.ok(!/<link\s+[^>]*href\s*=\s*"https?:/i.test(html), `${page} loads an external stylesheet`);
    assert.ok(!/<img\s+[^>]*src\s*=\s*"https?:/i.test(html), `${page} loads an external image`);
  }
  assert.ok(!/@import\s+url\(\s*["']?https?:/i.test(read("site/styles.css")), "styles.css loads an external font or stylesheet");
});

test("content has no unfinished markers and no workflow files", () => {
  const files = ["README.md", ...docs.map((name) => `docs/${name}`), ...htmlPages];
  const unfinished = /\bTODO\b|\bTBD\b|\bFIXME\b|lorem ipsum|\[insert\b|coming soon/i;
  for (const rel of files) {
    assert.ok(!unfinished.test(read(rel)), `${rel} contains an unfinished marker`);
  }
  assert.ok(!existsSync(path.join(root, ".github", "workflows")), "workflow files are not allowed");
});
