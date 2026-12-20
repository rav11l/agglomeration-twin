# Паспорт качества и воспроизводимости / Curation evidence

**20 декабря 2026 · подготовка выпуска 0.4.5**. Автор проекта: Равиль Ахтямов (Digital Economy Lab, [ORCID](https://orcid.org/0000-0002-0783-8573)). Проверенный снимок: [0f52726e67f4](https://github.com/rav11l/agglomeration-twin/tree/0f52726e67f434d8eeb3c752639335ae80c37300). Архивная серия: [все версии / latest deposited version](https://doi.org/10.5281/zenodo.23725482). Предыдущий содержательный архив: [0.4.4](https://doi.org/10.5281/zenodo.25116376); автоматическая GitHub-версия той же редакции: [0.4.4](https://doi.org/10.5281/zenodo.25116910).

Этот паспорт объединяет ранее опубликованные паспорта данных, методики, тесты и новый прогон согласованности. Наблюдения относятся к исходным датам, а не к дате оформления паспорта. Он **не** является независимой научной рецензией, сертификацией качества или подтверждением фактического эффекта проектов.

| Раздел / File | Назначение / purpose |
|---|---|
| [Методология и история данных](METHODOLOGY.md) | Methods, observation periods, transformation and limitations |
| [Реестр происхождения](DATA_PROVENANCE.csv) | Provider, file path, vintage, evidence status, source, transformation and limitations |
| [Словарь показателей](DATA_DICTIONARY.csv) | Key fields, meaning and units; code/value semantics |
| [Отчёт о проверках](VALIDATION_REPORT.md) | Newly executed checks plus separately identified prior evidence |
| [Результаты проверок, JSON](validation-results.json) | 12 structural/accounting checks, machine-readable |
| [Изменения после 0.4.4](release-delta.json) | All 11 pre-curation commits and their changed paths |
| [Процедура воспроизведения](REPRODUCIBILITY.md) | Commands and dependencies; no silent external downloads |
| [Проверка ссылок сайта](SITE_LINK_AUDIT.md) | Live navigation audit and Tilda publication checklist |
| [Лицензии и ограничения](../LICENSE-DATA.md) | Rights of original and third-party materials |

## English summary
The twin joins municipal population and employees, transport accessibility, metro and housing, cadastral aggregates, vacancies, industrial-park research, cultural access, municipal wages and cashless spending and scenario forecasts for Kazan, Kama and Almetyevsk agglomerations. It also includes transport alternatives and historical place-memory maps. Source observations and assumptions are distinguished throughout. The report covers the pinned Git snapshot, not a re-collection of sources. All 12 newly run structural and accounting checks passed. Empirical accuracy, ethics and causal effect are not certified. See the linked protocols and source registry for the scope of each result.
