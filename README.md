# Kiener mini-site

Statische mini-site over Kiener, gebouwd met [Astro](https://astro.build) en het
[Lumos-framework](https://lumosframework.com). De site staat op GitHub Pages; de hoofdsite blijft
[kiener.nl](https://kiener.nl) en alle product- en dienstlinks verwijzen daarheen (met UTM-tags).

## Lokaal draaien

```
npm install
npm run dev
```

## Waar staat wat

- `src/pages/` – de pagina's (`index.astro`, `over-kiener.astro`, `404.astro`)
- `src/data/categories.ts` – categorieën met tekst, afbeelding en link naar kiener.nl
- `src/consts.ts` – site-naam, URL, base-pad, contactgegevens en de helper `kienerUrl()`
- `src/styles/base.css` – Kiener-huisstijl in de Lumos-tokens (kleuren, font, typografie)
- `src/components/global/` – Preheader (gele USP-balk), Nav en Footer
- `.github/workflows/deploy.yml` – bouwt en publiceert bij elke push naar `main`

## Publiceren

Zet in de repo onder Settings → Pages de bron op **GitHub Actions**. Draait de site onder een
andere repo-naam of een eigen domein, pas dan `SITE_URL` en `SITE_BASE` aan in `src/consts.ts`.
