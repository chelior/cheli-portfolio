# Portfolio

A static portfolio site (migrated off Base44) built with React + Vite + Tailwind CSS. Hosted on GitHub Pages.

## Run locally

```bash
pnpm install
pnpm run dev
```

## Build

```bash
pnpm run build   # outputs to dist/
pnpm run preview # serve the production build locally
```

## Deploy to GitHub Pages

The `.github/workflows/deploy.yml` workflow builds the site and publishes `dist/` to GitHub Pages automatically on every push to `main`.

1. Push this repo to GitHub.
2. In the repo: **Settings → Pages → Source**, choose **GitHub Actions**.
3. Your site is published at `https://<username>.github.io/<repo>/`.

The site uses `BrowserRouter` and is served from the root of a custom domain, so it won't work on a subpath like `/<repo>/`. The build writes an HTML file for each page. When you add a route in `src/App.jsx`, add it to `ROUTES` in `vite.config.js` too.

## Project structure

- `src/pages/` — Home and the four case-study pages
- `src/components/portfolio/` — all portfolio components (Navbar, Hero, About, Work, Contact, lightboxes, galleries)
- `public/images/` — locally hosted images