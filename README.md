# Sportfiskecentralen

Guider, fiskerapporter och lokala vatten för sportfiskare i centrala Skåne.

Vite, React, and TypeScript site. The source is imported from [FredrikKii/sportfiskecentralen](https://github.com/FredrikKii/sportfiskecentralen) (`main`).

The site is in Swedish by default. English, German, Danish, and Dutch are available under `/en`, `/de`, `/da`, and `/nl` (for example `/de/berichte`). The language menu in the header switches language and stays on the same page. A language choice is remembered, so a later visit to the home page opens in that language. Shared Swedish links stay Swedish.

## Run locally

```bash
npm install
npm run dev
```

Vite serves the app at [http://localhost:5173](http://localhost:5173).

## Environment

Copy `.env.example` to `.env` when newsletter signup and fishing-report forms should post to Formspree. The site runs without those IDs; the forms stay disabled until they are set.

```
VITE_NEWSLETTER_FORM_ID=
VITE_REPORT_FORM_ID=
```

## Scripts

- `npm run dev` — development server
- `npm run build` — generate the sitemap, typecheck, and production build
- `npm run preview` — serve the production build

## Updating from GitHub

The GitHub repository is tracked as the `sportfiske` remote.

```bash
git fetch sportfiske
git merge sportfiske/main
```
