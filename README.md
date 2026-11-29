# shivendoo.com

Personal site and security blog for Shivendoo Deshmukh. Static [Astro](https://astro.build) site, deployed to GitHub Pages from this repository.

## Run locally

```bash
npm install
npm run dev
```

The dev server prints a local URL. Draft posts are included there and marked on the page.

```bash
npm test
npm run check
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/`. Drafts are left out of that output, the RSS feed, and the sitemap.

## Add a post

Create `src/content/blog/your-slug.md` (or `.mdx`):

```markdown
---
title: A clear title
description: One or two sentences for the index, RSS, and social cards.
pubDate: 2026-12-01
tags:
  - application security
draft: true
---

The note itself.
```

- `draft: true` keeps the note on the dev server only. Remove the field, or set it to `false`, when it should ship.
- `tags` are optional. Each tag gets a page at `/tags/<slug>/`.
- Use fenced code blocks for highlighting. A copy button is added in the browser.
- A callout is a blockquote whose first line is `[!NOTE]`, `[!TIP]`, `[!WARNING]`, or `[!CAUTION]`.
- A note with three or more level-two or level-three headings gets a table of contents.
- Images in `public/` are referenced from the note as `/images/example.png`. Put a caption in a `<figure>` when using MDX.

## Resume PDF

`/resume` links to `/resume.pdf`. That file is not in the repository yet. Add it later as `public/resume.pdf` and the same URL will serve it. Do not commit a placeholder PDF.

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`. The workflow installs dependencies, builds the site, checks `dist/`, and deploys with `actions/deploy-pages`. You can also run the workflow by hand from the Actions tab.

The site does not go live until GitHub Pages is enabled. See below.

## DNS and GitHub Pages for shivendoo.com

`public/CNAME` contains `shivendoo.com`, and the production build includes that file so the Pages artifact keeps the custom domain.

GitHub recommends saving the custom domain on the repository before changing DNS, so another account cannot claim the hostname. Enforce HTTPS becomes available after the certificate is issued, which can take up to a day. The `CNAME` file in the Actions artifact is intentional.

1. Merge the site to `main` and let the deploy workflow finish once.
2. Open the repository **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Set the custom domain to `shivendoo.com` and save it.
5. At the DNS host for `shivendoo.com`, create these records:

   Apex `A`:

   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`

   Apex `AAAA`:

   - `2606:50c0:8000::153`
   - `2606:50c0:8001::153`
   - `2606:50c0:8002::153`
   - `2606:50c0:8003::153`

   `www` `CNAME` to `shivendoodeshmukh.github.io`.

6. When the certificate is ready, turn on **Enforce HTTPS** in Pages settings.

Remove any old `A`, `AAAA`, or `CNAME` records on the apex and `www` that point somewhere else before adding these.
