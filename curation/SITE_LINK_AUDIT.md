# Проверка ссылок сайта / Website link audit · 20.12.2026

Public site inspected before publishing the new edition. These are the locations that still referred to 0.4.4 or a specific earlier archive.

| Public location | Observed pre-update | Prepared correction |
|---|---|---|
| [Homepage](https://digitaleconomylab.ru/) | Twin card, featured item and research card: v0.4.4 and 12 Dec 2026; Zenodo link 25116376 | Independently update homepage cards and link to series DOI; repository partial featured block corrected |
| [Twin RU](https://digitaleconomylab.ru/agglomeration-twin?lang=ru) / [EN](https://digitaleconomylab.ru/agglomeration-twin?lang=en) | Header, data-source row, and annotation link 0.4.4 archive | Source files `site/agglomeration-twin_page.html`, `site/annotation.t123.html` — latest deposited archive and quality docs |
| [GEO RU](https://digitaleconomylab.ru/geo?lang=ru) / [EN](https://digitaleconomylab.ru/geo?lang=en) | Navigation cards, methods and archive links use 0.4.4 | Update navigation links to series DOI; preserve the historical 0.4.4 citation *example* |
| Shared publication-header search/navigation | v0.4.4 in source | `site/publication-header.t123.html` |
| Global footer | v0.4.4 in source | `site/twin-version.sitewide.html`: latest archive and data quality |
| Search metadata RU/EN | v0.4.4 | `site/tilda_metadata.json` |

Canonical archive navigation: https://doi.org/10.5281/zenodo.23725482. This is a family DOI that resolves to the latest deposited version, not a DOI assigned to the new source candidate. Keep 10.5281/zenodo.25116376 for the historical manual 0.4.4 deposit and 10.5281/zenodo.25116910 for the same-version GitHub deposit; historical explicit version citations must not be silently replaced.

## Tilda publication checklist

1. Upload/paste the prepared twin, annotation and publication header blocks as applicable. Preserve the existing data and current map modules; post-0.4.4 code includes bridge evidence, geopark and historic/modern map comparison.
2. Replace the global footer with the prepared file. It links the latest *deposited* archive and the new curation documentation.
3. Update all homepage and GEO navigation references explicitly; full live source for those two pages is not in this repository. Use the new version label only after publishing the corresponding site content. The translation pair must be checked in both languages.
4. Republish affected pages/site in Tilda. Open public RU/EN, homepage, GEO, and versioned archive DOI; check that latest-version links resolve correctly and the newly added historic map anchors and calculator work. Check links in the published sitemap; do not change historical research citations to later versions.
5. Add exact new DOI to the publication notes and metadata after Zenodo verifies it; update the public site version display to distinguish archived versus source editions.

Status at source commit: source changes prepared. Live Tilda publication and end-to-end site link retest require access to the site editor; not asserted as complete.
