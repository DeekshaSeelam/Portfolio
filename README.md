# Deeksha Seelam — Portfolio

A single-page personal portfolio built with [Next.js](https://nextjs.org/) (App Router).
Fits in one screen with no scrolling, fully mobile-optimized, in a jean-blue / white
color scheme.

## Customize

All of your details live at the top of [`app/page.js`](app/page.js) in the `profile`
object — edit your name, role, tagline, skills, and links there. Colors are defined as
CSS variables at the top of [`app/globals.css`](app/globals.css).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no configuration needed. Click **Deploy**.
