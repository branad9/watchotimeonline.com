# Watcho Time

Beginner-friendly luxury watch guides, buying checklists and pre-owned advice. Published at <https://watchotimeonline.com>.

## Stack

- Jekyll 3.10 on GitHub Pages
- **Beautiful Jekyll 6.0.1** loaded as a remote theme: `remote_theme: daattali/beautiful-jekyll@6.0.1`
- Plugins: `jekyll-remote-theme`, `jekyll-seo-tag`, `jekyll-sitemap`, `jekyll-feed`

The theme is pinned to a tagged release so a change upstream cannot silently alter the site. Local overrides live in `_includes/` (head, header, footer), `assets/css/custom.css` and `_config.yml`.

## Local development

Ruby 3.x and Bundler are required.

```bash
bundle install
bundle exec jekyll serve
```

The site runs at <http://localhost:4000>. The first build downloads the remote theme, so an internet connection is required.

## Site structure

| Path | Purpose |
| --- | --- |
| `/` | Home: intro, topic cards and latest posts |
| `/blog/` | All posts |
| `/guides/` | Watch Guides |
| `/pre-owned/` | Pre-Owned Buying |
| `/basics/` | Watch Basics glossary |
| `/about/` | About the site and author |
| `/contact/` | Contact form |
| `/disclosure/` | Affiliate disclosure |
| `/privacy/` | Privacy policy |
| `/terms/` | Terms of use |
| `/404.html` | Not found page |

## Writing a post

Create a file in `_posts` named `YYYY-MM-DD-slug.md`:

```yaml
---
layout: post
title: "Your title"
subtitle: "Optional one-line summary"
date: 2026-12-03 09:00:00 +0530
author: Arvind Sharma
description: "Used for search results and social previews."
---

Your content in Markdown.
```

`layout: post` and `author: Arvind Sharma` are already set as defaults in `_config.yml`. Posts are published at `/blog/<slug>/`.

## Contact form

The contact page uses [Formspree](https://formspree.io) and needs no server code. To turn it on:

1. Create a free Formspree account and a new form.
2. Copy the endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. Paste it into `contact_form_endpoint` in `_config.yml`.
4. Submit a test message and confirm it arrives.

Until the endpoint is set, the contact page shows a short “form is being set up” notice instead of a broken form. No email address is published on the site.

## Images

- `assets/img/og-default.png` — 1200×630 social preview used by `jekyll-seo-tag`.
- `assets/img/favicon.svg` — watch monogram favicon.

The site uses CSS gradients and typography instead of stock photography of specific watches, so it never implies the author has handled a watch he has not.

## Deployment

Push to the `main` (or `master`) branch. In the repository settings, set **Pages → Source** to the branch and root folder. `CNAME` already points to `watchotimeonline.com`.

## Editorial rules

- No fake credentials, author names or “expert” titles.
- No authentication claims: the site does not authenticate watches.
- Affiliate links are disclosed on every post and on `/disclosure/`.
- Specifications and prices change; guides say so and point readers to the seller for current details.
