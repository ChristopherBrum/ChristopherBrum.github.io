# cbrum.dev

Personal portfolio site for Christopher Brum, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com) and deployed to GitHub Pages at [cbrum.dev](https://cbrum.dev).

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build to ./dist
npm run preview  # preview production build locally
```

## Updating Content

- All copy, experience entries, projects, stack categories, and links live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Résumé:** Update `SITE.resumeUrl` in `src/data/portfolio.ts`, or drop a `resume.pdf` into `public/resume.pdf` and set `resumeUrl: '/resume.pdf'`.

## Deploying via GitHub Pages

This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and preserves the custom domain via [`public/CNAME`](public/CNAME).

When merging this Astro redesign into `main` for the first time, switch **Settings → Pages → Build and deployment → Source** from **Deploy from a branch** to **GitHub Actions**. Subsequent pushes to `main` will build and publish `cbrum.dev` automatically.
