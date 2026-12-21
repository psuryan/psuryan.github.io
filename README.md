# The Invariant

The source of psuryan.com: linked notes in Markdown, built with [Quartz 5](https://quartz.jzhao.xyz).

## Set up (once per machine)

```bash
./scripts/setup.sh
```

This needs only `git` and `curl`. If the machine has no recent Node, it puts one in `.tools/`
inside this folder and changes nothing else on the system.

## Preview

```bash
./scripts/preview.sh
```

Open <http://localhost:8080>. The page reloads when you save a note. Ctrl+C stops it.

## Write a note

Add a Markdown file to `content/`. You can open `content/` as an Obsidian vault.

```yaml
---
title: "Brownian motion"
date: 2026-12-13 # sets the order of "Recent"; use the real date for older work. Shown under the title.
labels: [paper] # only when it says something: paper, project, interactive or map. Most notes have none.
aliases: [Wiener process] # other names that [[links]] can use
tags: [stochastic-calculus, probability] # optional
description: "One line for the homepage, search and link previews." # optional
---
```

- **Links:** `[[Brownian motion]]` or `[[Brownian motion|other words]]`. Backlinks, hover
  previews and the graph follow from these.
- **Every page in `content/` is a note**, except the homepage and About. Pages listed under `pages` in
  `theme/settings.ts` stay out of "Recent" and the graph.
- **A `map` is an entry point.** The notes it links to show it in the path at the top of the page.
- **Sidenotes** are ordinary footnotes: `text[^1]`, then `[^1]: the note`.
- **Maths** is LaTeX between `$…$` or `$$…$$`.
- **Images** go in `content/files/`: `![[picture.png]]`. An italic line under an image is its caption.
- **The posts from the old blog** (2018 to 2025) keep their old web addresses as `aliases`. The pages
  and images they show are in `content/files/`, at the same addresses as before.
- **Interactive figures** are self-contained HTML files in `content/figures/`. Put
  `![[figures/name.html|Caption]]` on its own line. Use the site's colours (`var(--accent)`,
  `var(--text)`, `var(--border)`, …) and the figure follows light and dark mode. If it draws on a
  canvas, redraw on the document's `themechange` event. One file can hold several
  figures: `![[figures/name.html#part|Caption]]` opens it at `#part`.
- `draft: true` in the header keeps a note off the site.

## Add a paper

Copy `content/templates/paper.md` into `content/` and rename it, for example
`content/Lipman 2023 flow matching.md`. In Obsidian, set `templates` as the template folder and
insert it with the Templates command. Fill in the header and write the note.

Link the concepts the paper uses by their usual names: `[[flow matching]]`, `[[ELBO]]`,
`[[Itô's lemma]]`, `[[classifier-free guidance]]`. Give the page that explains
a concept these names as `aliases`, and the links open it. That page then lists the paper under Backlinks, and the paper shows up in the graph and under
"Recent" with a "paper" label. If a concept has no page yet, the link still works once you write
one, or add the name to the `aliases` of the page that covers it.

Interactive figures for a paper go in `content/figures/`, as described above.

## Publish

Every push to `master` builds the site and puts it on psuryan.com (`.github/workflows/deploy.yml`). On
GitHub, **Settings → Pages → Source** has to be **GitHub Actions**.

## Upgrade Quartz

```bash
./scripts/upgrade.sh v5.6.0
```

It swaps the engine files, then checks that the site still builds. Review, then commit.

## What is where

| Path                 | What it is                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| `content/`           | the posts and notes, `files/` (images and pages) and `templates/`          |
| `theme/`             | everything that makes it The Invariant: page frame, styles, graph          |
| `theme/settings.ts`  | menu, footer links, length of "Recent"                                     |
| `quartz.config.yaml` | site name, domain, colours, plugins                                        |
| `quartz.ts`          | connects the theme to the engine                                           |
| `quartz/`            | the Quartz engine, unmodified except `styles/custom.scss`, its hook for us |
| `scripts/`           | setup, preview, upgrade                                                    |
| `drafts/`            | yours, ignored by git                                                      |

Quartz 5 replaced `quartz.config.ts` and `quartz.layout.ts` with the single `quartz.config.yaml`.
The palette is in two places, `theme/styles/_palette.scss` and `quartz.config.yaml`; change both.
