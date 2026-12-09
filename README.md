# iamdenton

I'm Denton, a software engineer who's worked on everything from offline CBDC payments to stablecoin FX and payment rails for AI agents. Always down to chat about tech, projects, or honestly whatever, feel free to reach out.

This is my personal site: a one-page journal (手账). Roles sit along a timeline, and projects are pinned onto a calendar that follows today's date, with photo stamps between them.

## Run it

```sh
npm install
npm run dev      # local server with hot reload
npm run build    # type-check and build to dist/
npm run preview  # serve the built site
```

## Edit it

- All words, links, projects, stamps and their calendar spots: `src/data.ts`
- Screenshots and photos: drop them in `public/images/` and name them in `src/data.ts`
- Résumé: replace `public/Denton_Sun_Resume.pdf`
- Look and layout: `src/styles.css`

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repo's Settings → Pages, the source must be set to **GitHub Actions**.

Built with React, TypeScript and Vite.
