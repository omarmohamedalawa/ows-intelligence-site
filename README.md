# OWS Intelligence — product site

Standalone marketing site for **OWS Intelligence**, the business platform from OWS Solutions.
It is its own repository and its own GitHub Pages deployment, separate from the OWS Solutions
company site (`ows-labs-website`) and the OWS Tour site (`ows-tour-site`).

Live: https://omarmohamedalawa.github.io/ows-intelligence-site/

## What is here

| File | What it does |
| --- | --- |
| `index.html` | The page. English is the default text, written directly in the markup. |
| `i18n.js` | The Arabic strings, keyed the same way as `data-i18n` attributes in the markup. |
| `app.js` | Theme, language and mobile menu. Choices are remembered in `localStorage`. |
| `styles.css` | The shared OWS palette and type: same tokens as the other two sites, gold accent, dark by default. |
| `shot-*.png` | Screenshots of the live product (demo instance, sample data). Not mockups. |
| `favicon.svg`, `favicon-192.png` | Site icon. |

## Editing

- **English copy:** edit the text inside the element in `index.html`.
- **Arabic copy:** add or edit the matching key in `i18n.js`. A key that is missing leaves the
  English text in place, so a half-translated key fails safe rather than blank.
- **New section:** give every translatable element a `data-i18n="some.key"` attribute, then add
  `some.key` to `i18n.js`.
- **Screenshots:** capture from the live demo at 1440×900 in the product's dark theme and save
  over the existing file. Do not draw or edit UI into an image.
- **Bump the cache stamp** in `index.html` (`styles.css?v=`, `app.js?v=`, `i18n.js?v=`) when those
  files change: GitHub Pages caches assets for about ten minutes.

## Links used

- Live demo (owner view, sample data): https://ows-intelligence-demo.onrender.com/demo/owner
- Company site: https://omarmohamedalawa.github.io/ows-labs-website/
- OWS Tour: https://omarmohamedalawa.github.io/ows-tour-site/

No prices are published on this site. Plans are listed with their limits only.

## Deploy

GitHub Pages, branch `main`, folder `/`. Push to `main` and Pages rebuilds on its own.
