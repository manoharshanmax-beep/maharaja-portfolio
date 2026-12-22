# Dr. M. Maharaja: academic portfolio

An animated portfolio built with React, Vite, GSAP ScrollTrigger, Framer Motion, React Three Fiber and Lenis. White and light-blue theme: colours are set at the top of `src/styles/base.css`.

## Run it

Needs Node.js 20.19 or newer.

```
npm install
npm run dev       # work on it at http://localhost:5173
npm run build     # production files in dist/
npm run preview   # check the production build
```

On Windows PowerShell, use `npm.cmd` if `npm` is blocked. Opening `dist/index.html` by double-click will not work; use `npm run preview` or a host.

## Update the content

All facts live in two files. No other file needs changing.

| File | Holds |
| --- | --- |
| `src/data/profile.js` | Name, titles, statistics, education, experience, books, papers, skills |
| `src/data/archive.js` | Lectures, academic activities, awards |

The site shows a detail only when it exists. Adding `institution`, `date`, `year` or `type` to a lecture makes them appear on its card, and turns on the year and programme-type filters. Adding entries to an activity category turns it into an expandable list and puts them in the archive search.

```js
// src/data/archive.js, format only
{ title: '…', topics: ['Commerce'], glyph: 'Σ', type: 'Workshop', institution: '…', location: '…', date: '…', year: 2024, details: '…' }
```

**Book covers** are concept designs and are labelled so. To use a real cover on phones and the publication page, put the image in `public/` and set `officialCover: '/cover.jpg'` on the book. The 3D shelf keeps the concept design.

**CV.** After changing the data, open `/cv`, choose Print, save as PDF, and replace `public/cv/Dr-M-Maharaja-CV.pdf`. It leaves out home address, phone number and personal details.

## Contact form

By default, Send opens the visitor's email app with the message filled in. To receive messages directly, create a form at https://formspree.io, copy `.env.example` to `.env`, and set `VITE_FORMSPREE_ID`. On a host, add the same variable in its settings and redeploy.

## Deploy

| Host | Steps |
| --- | --- |
| Vercel | Import the repository. `vercel.json` is included. |
| Netlify | Import the repository. `netlify.toml` is included. |
| Cloudflare Pages | Build command `npm run build`, output `dist`. |
| GitHub Pages | Settings → Pages → Source: GitHub Actions, then run the included workflow from the Actions tab. |

`sitemap.xml`, the canonical link and the social preview need the site's address. Vercel, Netlify, Cloudflare and the GitHub workflow supply it. For a custom domain, set `VITE_SITE_URL=https://your-domain`.

## Structure

```
src/data/        content
src/sections/    homepage sections
src/pages/       routes: publications, archive, CV, 404
src/components/  navigation, intro, buttons, text effects
src/three/       3D scenes, loaded only when scrolled near
src/styles/      one stylesheet per area
src/lib/         scrolling, contact settings
```

Photos load from `public/img` in three sizes (AVIF and WebP), with a skeleton until ready. The original portrait is `public/portrait-original.png`. The hero uses the same photograph with only its background removed.
