# Tamim Iqbal — Portfolio

A personal portfolio for **Tamim Iqbal**, a student and web developer from Bangladesh. Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Features

- Dark emerald design with gradient accents, glass cards, subtle grid/noise texture
- English ↔ বাংলা language toggle (persisted in `localStorage`)
- Fully responsive layout with a mobile menu
- Hero profile card, bio, projects, skills, education timeline, contact
- Scroll-reveal animations, marquee and hover micro-interactions
- Accessible focus states and reduced-motion support

## Run locally

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

> On Android/arm64, Turbopack is not available, so the scripts use `--webpack`.

## Editing content

Everything visible on the site lives in one file:

```
src/content/site.ts
```

- `profile` — name, initials, email, Facebook/GitHub links, avatar path
- `content.en` / `content.bn` — all English and Bangla copy
- Projects, skills, education and "now" cards are inside each language object

To use a photo, put it in `public/` (for example `public/avatar.jpg`) and set `profile.avatar = "/avatar.jpg"`. Until then, the gradient monogram is shown.

## Scripts

```bash
pnpm dev      # development server
pnpm build    # production build
pnpm start    # production server
pnpm lint     # eslint
```
