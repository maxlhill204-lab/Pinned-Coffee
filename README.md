# Pinned Coffee

Modern multi-page website for Pinned Coffee, a coffee shop on Rankins Lane in
Melbourne.

## Pages

- Home
- Menu
- About
- Gallery
- Contact

## Tech

- Next.js App Router
- TypeScript
- Tailwind CSS
- `next/image` for local photo optimization
- Vercel-ready build scripts

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deploying

This project is ready to push to GitHub and import into Vercel. Vercel will
detect Next.js automatically and use:

- Build command: `npm run build`
- Development command: `npm run dev`
- Install command: `npm install`

## Editing Content

Business details, navigation, menu placeholders, feature copy, and gallery image
metadata live in `src/lib/site.ts`.

Photos are stored in `public/images`.
