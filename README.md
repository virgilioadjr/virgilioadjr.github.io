# Virgilio Delfin Jr. — Portfolio

A static-export Next.js portfolio for GitHub Pages.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS v4
- Static HTML export (no backend, database, or API routes)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

Next.js exports the static site to `out/`.

## GitHub Pages deployment

This repository is the user site repository `virgilioadjr.github.io`, so it is deployed at the domain root and does not need a `basePath`.

1. Push changes to `main`.
2. Open **Settings → Pages** in the repository.
3. Set **Build and deployment** source to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds Next.js and deploys the `out/` directory.

## Portfolio content

Update the project list and experience details in `src/data/portfolioData.ts`. Project links refer to websites maintained during previous work; they should not be interpreted as claims of sole authorship or ownership.
