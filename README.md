# tainamalave.dev

My personal portfolio and blog. It's built with [Hugo](https://gohugo.io) and deployed to GitHub Pages by GitHub Actions. The original design handoff is in [`site-design/`](site-design/).

## Run it locally

```sh
winget install Hugo.Hugo.Extended   # one time
hugo server -D                      # http://localhost:1313, -D also shows drafts
```

## Write a blog post

```sh
hugo new content blog/my-post-slug/index.md
```

This creates `content/blog/my-post-slug/index.md` from [`archetypes/blog.md`](archetypes/blog.md). Fill in the front matter:

```yaml
---
title: My post title
date: 2026-12-01
draft: true              # set to false (or delete the line) to publish
category: Homelab        # becomes a filter button on /blog/
tags: [Linux, Debian]    # extra labels shown on the post
description: One sentence for search results and link previews.
cover: cover.png         # optional, a 16:9 image saved in the same folder
coverAlt: What the cover image shows
coverCaption: Optional caption
---
```

Then write in Markdown. A few things are styled specially:

- `## Headings` get the purple `#` prefix.
- Fenced code blocks get a filename bar and a Copy button. Add the filename like this: ```` ```js {filename="bot.js"} ````
- Images go in the post's folder and are linked relatively: `![alt text](screenshot.png)`.

Read time is calculated automatically. Posts are grouped by year on `/blog/`, and the RSS feed is at `/blog/index.xml`.

Filter buttons are ordered by `params.blog.categories` in [`hugo.toml`](hugo.toml). A new category appears automatically as soon as a published post uses it.

## Edit the homepage

| What | Where |
|---|---|
| About me paragraphs | [`content/_index.md`](content/_index.md) |
| Experience | [`data/experience.yaml`](data/experience.yaml) |
| Projects | [`data/projects.yaml`](data/projects.yaml) (images go in `assets/images/`) |
| At a glance card | [`data/glance.yaml`](data/glance.yaml) |
| Email, GitHub, LinkedIn, résumé path | `[params]` in [`hugo.toml`](hugo.toml) |
| Résumé PDF | [`static/resume/`](static/resume/) |
| Hero text, section layout | [`layouts/home.html`](layouts/home.html) |
| Colors, fonts, spacing | [`assets/css/main.css`](assets/css/main.css) |

## Deploy

Every push to `main` runs [`.github/workflows/hugo.yml`](.github/workflows/hugo.yml), which builds the site and publishes it to GitHub Pages.

One-time setup:

1. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Still under **Settings → Pages**, set **Custom domain** to `tainamalave.dev`, and turn on **Enforce HTTPS** once the certificate is ready.
3. At your domain registrar, add these DNS records for `tainamalave.dev`:
   - `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - `AAAA` records for `@` pointing to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153`
   - A `CNAME` record for `www` pointing to `tainamalave.github.io`
4. Optional but recommended: verify the domain under **GitHub → Settings → Pages → Verified domains**.

The site is built for `https://tainamalave.dev/` (`baseURL` in `hugo.toml`). Links won't work correctly from `tainamalave.github.io/portfolio/`, so set up the custom domain before sharing the site.
