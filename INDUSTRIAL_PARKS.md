# Industrial park research in the twin · 1 December 2026

Version 0.3.8 adds the updated Russian and English HTML study within the existing twin, not a separately published WP12 page. The study retains its original date, 1 December 2026. The map, guide, research and pilot city remain in that order.

## Content and source alignment

- Two maps, four charts, 38 numbered sources, and the calculation parameters in `site/order-map/research/wp12.json`.
- Master employees in 2023: 12,350 in the operator presentation; 12,580 on the operator's website. The chart consistently uses the presentation series.
- Sokury and the Laishevsky District industrial park Innopolis: 964 / 1,264 = 76.3%; the municipal document is dated 25 December 2025 and does not separately identify the personnel reference year.
- Deductible-rent saving before tax: 400,000 / (1 - 0.15) / 12 = 39,215.69 RUB/month; net after-tax saving: 400,000 / 12 = 33,333.33 RUB/month.
- Scenario costs per additional FTE-year: 199 / 168 / 289 thousand RUB, a 5% real discount rate, ten years, and an assumed 200-thousand-RUB threshold. These are training assumptions, not an official regional standard.

## Reading and navigation

- Public RU: https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-order-research
- Public EN: https://digitaleconomylab.ru/agglomeration-twin?lang=en#tw-order-research
- The bilingual sidebar entry follows the production order map and expands the research text.
- HTML is the public reading format. PDF download controls were removed at the author's request. Legacy PDFs retained in Git history or older releases are not the current public reading version and are excluded from this release manifest.
- `site/order-map/index.html` is the bilingual standalone map, guide and research. `research/index.html` and `research/index-en.html` are standalone research editions. The full twin release embeds both research editions for offline reading.

## Whole-site link audit

All 33 sitemap/top-level pages returned HTTP 200. Four pre-existing links on the legacy `/en` page return 404: `/course1_en`, `/course2_en`, `/course3_en`, `/agreement_en`. These are reported separately from current RU/EN research navigation; replacement destinations have not been inferred. The audit does not claim independent verification of every external source or every interactive scenario site-wide.

The original DOI 10.5281/zenodo.24717543 remains the cited version 0.3.7 dataset in the article. The new twin archive DOI is 10.5281/zenodo.24730341; the concept DOI remains 10.5281/zenodo.23725482. No separate article DOI is claimed.
