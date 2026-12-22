# Rescue Heart Africa Foundation website

The website for [rhafoundation.com](https://rhafoundation.com), built with [Astro](https://astro.build). It builds to plain static files with no database or server.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
```

## Change things

| To change | Edit |
| --- | --- |
| Phone, bank account, email, address, registration number | `src/data/site.ts` |
| The five needs, testimonials, menu | `src/data/site.ts` |
| Text on a page | the matching file in `src/pages/` |
| Blog posts | add a `.md` file to `src/content/blog/` |
| Colours and layout | `src/styles/global.css` |

`email`, `address` and `registrationNumber` are blank because the foundation has not supplied them. Fill them in and they appear on the site.

A blog post starts like this (`date` and `author` are optional):

```md
---
title: Post title
description: One sentence shown in lists and search results.
date: 2026-01-31
author: Name
---

The post goes here.
```

## Publish it

Any static host works (Vercel, Netlify, Cloudflare Pages): build command `npm run build`, output folder `dist`. Then point the rhafoundation.com domain at that host. The old post address redirects to its new one, and the other page addresses are unchanged.
