# MX Property ISAI & Notary (`mx-isai-buy`)

Offline estimator for Mexico property transfer tax (**ISAI / ISABI**) and **Escrituración / Notaría** closing costs across major Mexican jurisdictions (**CDMX**, **Nuevo León**, **Jalisco**, **Quintana Roo**, **Yucatán**, plus custom rate).

> **Mexico-only (A)-class regional tool (`data-region="MX"`) · `v001 · Beta`**
> Public web directory: [TaiOne Web Apps](https://peterkuo.github.io/webApps/)

## Features

- **CDMX Progressive ISAI (Art. 113 CF CDMX, 2025–2026)**: Exact 11-bracket calculation (cuota fija + factor sobre excedente) in integer centavos.
- **State Presets**: Nuevo León (`3.0%` Art. 28 bis), Jalisco (`~2.0%`), Quintana Roo (`~3.0%`), Yucatán (`~2.0%`), plus custom municipal rate override.
- **Highest-of-3 Taxable Base & Co-ownership**: Automatically uses `max(purchasePrice, cadastralValue, commercialAppraisal)` and scales ISAI by ownership share (`%`).
- **Escrituración Breakdown**: Estimates Notary honoraria (`+ 16% IVA`), Registro Público de la Propiedad (`RPP`), and appraisal/certificates, with a live **5-State Comparison** table and A4 print sheet (`@media print`).
- **Bilingual `[es, en]` (Beta)**: Automatic browser primary-language detection (`es` / `en`, unsupported falls back to `en`) with `#language` tucked cleanly inside the `?` dialog.
- **Offline & Zero-Upload**: 100% client-side computation, zero external runtime dependencies, standalone `offline.html` single-file export (`Ctrl+S` / `⌘S`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/mx-isai-buy/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input and actions. Local previews, offline launches and downloaded files skip counting.

## Development & Verification

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Workspace-level quality gates (from `C:\projects\webApp`):

```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mx-isai-buy --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mx-isai-buy
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
