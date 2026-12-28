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

`PAYHIP_PRO_URL` in `src/config.ts` points to the live Payhip checkout (`https://payhip.com/b/hQdHN`). The Pro CTA opens that URL in a new tab. Buyers get instant access to the CHF 7 Multi-Order Excel Calculator plus DE/EN Swiss Post & DHL Dispute Letter Templates.
