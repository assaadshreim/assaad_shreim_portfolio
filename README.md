# Assaad Shreim — Portfolio

A dark, animated developer portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, and **Motion** (the successor to Framer Motion).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalize it

All content lives in **`src/lib/data.ts`** — name, tagline, socials, stats, about text, skills, projects, and experience. Edit that one file and the whole site updates. Look for `TODO` comments for links that still need your real URLs.

Other things to swap in:

- **Photo** — add your picture and use it in `src/components/About.tsx` (a comment there shows how).
- **Resume** — drop your PDF at `public/resume.pdf`.
- **Metadata / SEO** — title and description are in `src/app/layout.tsx`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and click **Deploy** — no configuration needed.

Or from the terminal: `npx vercel`.
