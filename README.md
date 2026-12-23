# Ahmed Nadeem — Portfolio

Minimalist developer & builder portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Pages

- `/` — Home: identity, headline, bio, At a Glance card, links to Projects and GitHub
- `/about` — Overview of GIAIC mentor team role and focus areas
- `/projects` — Public GitHub repositories from `MrAhmed42`
- `/contact` — GitHub link

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

`NEXT_PUBLIC_GITHUB_USERNAME` defaults to `MrAhmed42`. Optionally set `GITHUB_TOKEN` in `.env.local` (or Vercel environment variables) for higher GitHub API rate limits.

## Deploy on Vercel

Import the repository in Vercel and deploy with the default Next.js settings. No additional configuration is required.

## Scripts

```bash
npm run dev    # dev server
npm run build  # production build
npm run start  # production server
npm run lint   # ESLint
```
