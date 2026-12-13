# Shubham Kumar — portfolio

A React portfolio built with Vite and served by Cloudflare at
https://shubham.funlabs.systems. The site reads
like a database, in light and dark themes: the homepage is a set of query
results and the story is a write-ahead log, and long-form writing stays
in Markdown so publishing remains independent from the application shell.

## Edit the portfolio

The shell, homepage and story live in `src/App.jsx`; the writing index and
articles live in `src/content/ContentViews.jsx`. The LimeChat highlights live in
`src/content/manual.js`, and the story's log records in `src/content/story.js`.
All styles and theme colors are in `src/styles.css`.

Contact links come from `content/site.json`. Add `"x"` and `"resume"` URLs there
to show them in the header and footer.

The homepage's projects table reads the list items in
`content/pages/projects.md` (``- [name](url) — Description. `language` ``).
`content/pages/about.md` keeps the long-form story but is no longer rendered.

## Add a writing

Copy `content/writings/_template.md` to `content/writings/your-post-slug.md`, complete the frontmatter, and change `status` to `published`.

Required frontmatter:

```yaml
---
title: Your post title
date: 2026-07-04
summary: One sentence shown on the writing index.
tags: [systems, reliability]
status: published
---
```

Commit and push the Markdown change to `main`, then publish the generated site with:

```sh
npm run deploy
```

Deploys run from your machine with Wrangler (see Deploy below). Generated files
do not need to be committed to `main`.

## Publish from the browser

Writings can be published from a private publisher hosted by the
`shubh-portfolio-admin` Cloudflare Worker. The site does not link to it; open
`/admin/` on the Worker directly. GitHub OAuth restricts publishing to
the configured `ALLOWED_GITHUB_LOGIN`, and the Worker creates the Markdown file
on `main` through GitHub's contents API. No database or long-lived server is
required.

The Worker configuration uses `keep_vars` so a Wrangler deploy preserves the
variables and encrypted secrets configured in the Cloudflare dashboard. Deploy
the Worker and its `/admin/` assets with:

```sh
npm run deploy:admin
```

The Cloudflare Worker must have these text variables:

- `GITHUB_CLIENT_ID`
- `ALLOWED_GITHUB_LOGIN`
- `REPO_OWNER`
- `REPO_NAME`
- `FRONTEND_ORIGIN`

It must also have these encrypted secrets:

- `GITHUB_CLIENT_SECRET`
- `SESSION_SECRET`

The OAuth application's callback URL is:

```text
https://shubh-portfolio-admin.shubhamkumar7051.workers.dev/auth/callback
```

Publishing pushes a Markdown file to `main`. Pull it and run `npm run deploy`
to put it live.

## Run locally

```sh
npm install
npm run dev
```

Open `http://127.0.0.1:4173`. Use `npm run build` to generate the deployable `dist/` directory without starting a server, or `npm run preview` to serve the production build locally.

Vite watches the React source, CSS, Markdown content, and page shell. The writing index is regenerated before both development and production builds.

The public writing routes remain:

- `?page=writing` for the writing index.
- `?post=your-post-slug` for an individual essay.

The story is at `?page=about`. Older `?page=history` links still open it, and
older `?page=projects` links open the homepage.

## Verify

```sh
npm test
npm run test:build
```

The build-output check confirms that the published Markdown and site configuration are copied into `dist/` without content changes.

## Deploy

The site is the static-assets-only `shubham-portfolio` Cloudflare Worker,
configured in `wrangler.site.jsonc` and bound to the `shubham.funlabs.systems`
custom domain. Deploy it from your machine, logged in with `wrangler login`:

```sh
npm test && npm run deploy
```

`wrangler.jsonc` is the separate admin Worker; `wrangler.site.jsonc` is the
public site.
