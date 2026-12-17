# indrajeetgour.github.io

Personal portfolio and engineering blog of **Indrajeet Gour**, live at <https://indrajeetgour.github.io>.

Hand-built on Jekyll for GitHub Pages: no theme gem, no JS framework, light/dark themes and a print-ready résumé.

## Updating content

| What | Where |
|---|---|
| Role, company, summary, experience, skills, projects, education, links | `_data/profile.yml` |
| Blog posts | `_posts/YYYY-MM-DD-slug.md` |
| Site title / SEO description / analytics | `_config.yml` |
| Look (modern / classic) | `theme_style` in `_config.yml` |
| Styles | `assets/css/modern.css`, `assets/css/classic.css` |
| Social preview image | `assets/images/og-card.png` (classic version: `og-card-classic.png`) |

Search `_data/profile.yml` for `[TODO` to find every placeholder that still needs real details.

### New post template

```markdown
---
title: "Your title"
description: "One-sentence summary (used for SEO and LinkedIn previews)."
categories: [postgres, how-to]
---

Your content…
```

## Run locally

```bash
bundle install
bundle exec jekyll serve --livereload   # http://localhost:4000
```

Or with Docker: `docker compose up`.

## Structure

```
_data/profile.yml     all career content
_layouts/             default, page, post
_includes/            header, footer, icons, post list item
_pages/               blog, résumé, 404
index.html            home (hero, about, experience, work, skills, writing, contact)
```
