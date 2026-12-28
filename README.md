# ZollCheck CH

Static Swiss customs calculator for GitHub Pages: import VAT (MWST), the CHF 5 de minimis rule, industrial duty-free treatment, and carrier clearance fees.

Live URL: [https://zubekaneta-spec.github.io/zollcheck-ch/](https://zubekaneta-spec.github.io/zollcheck-ch/)

## Scripts

```bash
npm ci
npm test
npm run build
npm run preview
```

## GitHub Pages

The Vite `base` is `/zollcheck-ch/`. Pushes to `main` run `.github/workflows/deploy-pages.yml`. In the repository settings, set Pages to **GitHub Actions**.

## Pro kit checkout

Set `PAYHIP_PRO_URL` in `src/config.ts` to the Payhip checkout URL. While it is empty, the Pro button opens a coming-soon dialog.
