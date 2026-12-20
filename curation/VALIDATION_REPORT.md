# Отчёт о проверках / Validation report

Date 2026-12-20. Checked Git source: [0f52726e67f434d8eeb3c752639335ae80c37300](https://github.com/rav11l/agglomeration-twin/tree/0f52726e67f434d8eeb3c752639335ae80c37300). Scope: read-only structural and arithmetic checks on repository data using [validate_curation.py](../scripts/validate_curation.py). Textual source copies were downloaded at the pinned commit; line endings may be normalised. No primary data were downloaded anew, no new measurements, regression refit, full model rerun, browser test or independent field audit took place in this specific pass.

**12/12 checks passed**. See [machine-readable results](validation-results.json).

| New check | Result |
|---|---|
| Municipal coverage and totals | 45 unique OKTMO; 4,003,016 population; 958,116 employees (2024) |
| Municipal road matrix | 45 × 45, 2,025 nonnegative finite cells; zero diagonal |
| Housing reconciliation | 314 unique objects; 67,291 flats, equal to municipal aggregates |
| Vacancy aggregate reconciliation | 10,302 assigned + 10 unmatched + 89 multi-municipality = 10,401; source audit says zero duplicates |
| Hedonic input | 129 unique houses, 86 complexes, positive price and consistent price log |
| Cadastre aggregate schema | 951 land parcels and 382 buildings in grid sample |
| Metro and railway | 15 metro station records; 9 rail rows; coordinates/range checks |
| Culture | 20 unique points with source URLs, 45 municipal access rows |
| Settlement routing | 36×36, 1,296 finite nonnegative cells |
| Wage inputs | 45 Rosstat and 45 CESI rows |
| Municipal series | 1,080 unique OKTMO×scenario×year keys; historical/estimate/scenario distinction; 135 missing wage rows for 2023 (3 scenarios × 45) |
| Scenario accounting | Annual cumulative sums consistent, central 2030 9.56 / 22.99 and 2050 25.26 / 362.76 billion RUB 2024 (annual/cumulative) |

## Previously recorded checks (not rerun for this report)

- [Republic validation](../outputs/republic/validation.json) identifies complete portal snapshot, 45 profiles/geometry, housing and job allocation balances; [page QA](../outputs/republic/page_qa.json) and [UI math](../outputs/republic/ui_math_validation.json) record specific old checks, not whole-site validity today.
- [November audit](../AUDIT_FIXES.md): regression interval included zero, definitions and tax assumptions corrected.
- [Release 0.4.4 publication notes](../PUBLICATION.md): prior reconstruction and comparison of bridge, commuting and municipal panel; distinct from this run.
- [New historical layers](../site/place-memory/KAMSKOYE-MAPS.md), [Portovaya geometry](../site/place-memory/PORTOVAYA-MAPS.md) and [ten stay maps](../site/place-memory/STAY-MAPS.md) document source references and georeferencing. These have not been independently re-georeferenced or field-validated here.

No FAIRdata.ai score is predicted: the new evidence is documented to permit reassessment. 23/100 curation evidence referred to v0.3.5; it is not a direct measure of error or bias. A new assessment would be required.
