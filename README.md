# Двойник агломераций Татарстана · редакция 0.4.5

**20 декабря 2026 года · исходники нового выпуска.** Архив 0.4.5 ожидает публикации Zenodo; версия 0.4.4 остаётся последним подтверждённым архивом, [все опубликованные версии / latest repository version](https://doi.org/10.5281/zenodo.23725482). [Данные и код](https://github.com/rav11l/agglomeration-twin) · [RU](https://digitaleconomylab.ru/agglomeration-twin?lang=ru) · [EN](https://digitaleconomylab.ru/agglomeration-twin?lang=en).

### Что вошло после 0.4.4 / What's new

- Дополнительные источники мастер-плана, чувствительность спроса на переправы, адаптивная таблица и навигация.
- Маршруты геопарка и заявленные визит-центры.
- «Память места»: Новая Портовая, Камское Устье и все десять глэмпингов; сопоставление карт 1946 г. и современности, двуязычные профили, источники и атрибуция.
- [Паспорт качества данных](curation/README.md): реестр происхождения, словарь показателей, ограничения, инструкции и **12/12** пройденных структурных и арифметических проверок. Это не независимый научный аудит и не оценка фактического причинного эффекта.

All 11 post-v0.4.4 commits are [listed by SHA and changed path](curation/release-delta.json). No new observations are asserted by the curation update. The source update is not a newly assigned Zenodo DOI. **Latest archive** resolves through the version-series DOI above. Source release notes preserve the links to earlier releases.

---

# Двойник агломераций Татарстана · v0.4.4

**12 декабря 2026 года** · [DOI выпуска](https://doi.org/10.5281/zenodo.25116376) · [Все версии](https://doi.org/10.5281/zenodo.23725482) · [RU](https://digitaleconomylab.ru/agglomeration-twin?lang=ru) · [EN](https://digitaleconomylab.ru/agglomeration-twin?lang=en)

Выпуск 0.4.4 объединяет интерактивную карту переправ через Волгу, расчёт затрат и выгод Большого Казанского кольца за срок службы и сценарии «Кампус и город». Добавлены международные сопоставления поездок на работу по 19 парам территорий и анализ связей шести районов Камской агломерации с тремя центрами занятости.

Сохранены 1 080 годовых записей о тратах и зарплатах для 45 муниципалитетов за 2023–2030 годы по трём сценариям из версии 0.4.3. Наблюдения, оценки и сценарии разделены. Результаты зависят от допущений о сроках, стоимости и спросе. Новых наблюдений за тратами в этом выпуске нет.

* [Карта переправ](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-bkk-map) и [расчёт за срок службы](BKK_SCENARIOS.md)
* [Кампус и город](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-campus) и [исходный блок](site/campus-city.t123.html)
* [Поездки на работу](pilots/international-commuting/README.md) и [пилот Казань — Валенсия](pilots/kazan-valencia/README.md)
* [Муниципальные ряды и методика](MUNICIPAL_MACRO_2030.md) и [результаты проверок](PUBLICATION.md)

Version 0.4.4 includes an interactive map of Volga crossings, a lifecycle cost-benefit calculator for the Kazan Ring, and campus and town scenarios. The commuting study covers 19 pairs of territories and compares six districts with three employment centres in the Kama agglomeration.

**11 декабря 2026 года.** Зарплаты ЦЭСИ РТ по 45 МО за январь–август 2026 года, обновлённый ориентир по рознице Татарстана за январь–сентябрь 2026 (+6,6% в сопоставимых ценах) и пересчитанные сценарии DEL Macro до 2030 года. [Карта](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-municipal-macro-2030) · [Методика](MUNICIPAL_MACRO_2030.md) · [DOI выпуска](https://doi.org/10.5281/zenodo.25088986).

**11 декабря 2026 года.** [Траты и зарплаты до 2030 года](MUNICIPAL_MACRO_2030.md). Три сценария DEL Macro для безналичных трат и начисленной зарплаты по 45 муниципалитетам. Годовые ряды 2023–2030 годов в текущих ценах и ценах 2024 года и интерактивная карта поясов. [Раздел прогнозов](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-municipal-macro-2030) · [DOI выпуска](https://doi.org/10.5281/zenodo.25087932).

**11 декабря 2026 года.** [Транспортная связность к 2030 и 2050 годам](CONNECTIVITY_HORIZONS.md). Прибавка к ВРП за 2030 и 2050 годы составляет 9,56 и 25,26 млрд ₽, накопленная с 2027 года — 22,99 и 362,76 млрд ₽ в ценах 2024 года. В выпуске — обновлённая макротраектория, проверка чувствительности по UK TAG и карта десяти мест загородного отдыха. [Раздел двойника](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-connectivity-horizons) · [DOI выпуска](https://doi.org/10.5281/zenodo.25083431) · [Архив всех версий](https://doi.org/10.5281/zenodo.23725482).

## Исследовательские дополнения

**11 декабря 2026 года.** [Большое Казанское кольцо через Волгу](BKK_SCENARIOS.md). Стоимость, годовой и накопленный ВРП для переправы, одного и двух мостов. [Допущения](data/bkk_scenarios.json) · [Годовые результаты](outputs/bkk-scenarios.json).

**11 декабря 2026 года.** [Видно ли агломерацию по тратам? Пилот Казань — Валенсия](pilots/kazan-valencia/README.md). Синхронность расходов сопоставлена с поездками в ядро на четырёх муниципалитетах Валенсии и пяти районах Казанской агломерации. [Раздел двойника](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-kazan-valencia) · [Заметка и результаты · Zenodo](https://doi.org/10.5281/zenodo.25087312).

## Предыдущие выпуски

**11 декабря 2026 года.** [Транспортная связность и выпуск Татарстана](CONNECTIVITY_FORECAST.md). Три сценария, отраслевые эффекты для ВРП, сопоставление 31 инфляционной траектории DEL Macro и карта восьми глэмпингов и загородных площадок. [Раздел двойника](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-connectivity-forecast) · [DOI выпуска](https://doi.org/10.5281/zenodo.25081422) · [Архив всех версий](https://doi.org/10.5281/zenodo.23725482).

[Матрица 36 населённых пунктов](data/settlement_routes_2026-12-02.json) · [Проверка 18 кейсов](data/case_evidence_2026-12-02.json) · [Реестры маршрутов](data/settlement_bus_sources.json). Карта культуры содержит 20 геоточек с нумерованным каталогом. Архивная редакция 0.3.9-r2.

18 кейсов показывают, как использовать двойник 45 муниципалитетов Татарстана для выбора площадки, маршрута, очереди жилья или места оказания услуги. У каждого вопроса указаны территория, данные и способ проверки. [Аннотация](https://digitaleconomylab.ru/agglomeration-twin?lang=ru#tw-annotation) · [English](https://digitaleconomylab.ru/agglomeration-twin?lang=en#tw-annotation) · [GEO](https://digitaleconomylab.ru/geo) · [Архив 0.3.9-r2](https://doi.org/10.5281/zenodo.24744606) · [Архив версий](https://doi.org/10.5281/zenodo.23725482).


Previous release: **v0.3.8** (1 December 2026), DOI **10.5281/zenodo.24730341**. Updated bilingual industrial-park research is part of the existing twin; see [INDUSTRIAL_PARKS.md](INDUSTRIAL_PARKS.md).

## Карта одного заказа

В выпуск добавлена «Карта одного заказа» для шести районов Юго-Востока: 30 направленных поездок, сравнение двух площадок, два примера смены, распределение производственных операций и учёт плана и факта. Пояснение «Как читать карту» входит в HTML и PDF. Времена относятся к районным центрам; примеры кооперации и найма иллюстративны.

[Читать пояснение](site/order-map/README.md) · [Скачать PDF](site/order-map/working-paper.pdf) · [Файлы интерактивной карты](site/order-map/).

В первом поясе перечислены муниципалитеты, охваченные мастер-планом, включая ядро. Второй пояс — соседняя территория сравнения. В Камском мастер-плане участвует часть Мамадышского района; муниципальная статистика дана по району целиком. Материалы: [Казанская агломерация](https://ipp.tatarstan.ru/index.htm/news/2405686.htm), [Камская агломерация](https://stratplan.ru/news/news.php?id=3799), [Альметьевская агломерация](https://ipp.tatarstan.ru/index.htm/news/2428257.htm).

Выпуск v0.3.6 (30.11.2026) содержит культурный слой из 20 геоточек: 10 записей каталога, 4 точки ЮНЕСКО, 4 театра и 2 площадки филармоний. Добавлены адреса, типы, статусы и сведения о доступности по источникам; состояние зданий не обследовано. Это пилотная выборка, не полный реестр ОКН. Посещения, «Пушкинская карта», высшее образование и прослушивания пока не представлены как муниципальные наблюдения. Детали и ограничения: [CULTURE.md](CULTURE.md).

Исправления RU/EN и фактологического аудита от 27.11.2026 описаны в [AUDIT_FIXES.md](AUDIT_FIXES.md). Данные наблюдений сохранены; изменены определения, налоговое допущение и интерпретация сценариев.

# Двойник агломераций Татарстана

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23725482.svg)](https://doi.org/10.5281/zenodo.23725482)

Данные и код открытого цифрового двойника трёх агломераций Республики Татарстан — Казанской, Камской и Альметьевской. Страница двойника: [digitaleconomylab.ru/agglomeration-twin](https://digitaleconomylab.ru/agglomeration-twin).

Автор — Равиль Ахтямов, Digital Economy Lab. Принцип — только открытые данные: расчётные показатели воспроизводятся из таблиц и явных сценарных допущений; источники справочных сведений указаны отдельно.

## Новое в v0.3.1: вся республика и полный срез вакансий

[Выпуск v0.3.1 в Zenodo](https://doi.org/10.5281/zenodo.24563288) опубликован 26.11.2026: код и данные, автономный HTML, PNG-превью и контрольная сумма ZIP. [Проверка публикации](PUBLICATION.md).

Все 43 района, Казань и Набережные Челны объединены в интерактивной карте: семь слоёв, 45 профилей, поиск и сравнение, сценарии размещения новых рабочих мест. Оформление продолжает действующую страницу. Предыдущие разделы двойника и сценарии Лаишево сохранены.

Срез «Работы России» от 26.11.2026 содержит **10 401 уникальное объявление** — столько же сообщает API по региону. **10 302 объявления** однозначно привязаны ко всем 45 МО; **99** сохранены в отдельном аудите. Это полнота снимка портала, а не всего рынка труда. Число объявлений не равно числу рабочих мест или работников.

Население — 4 003 016 жителей на 01.01.2024, работники организаций без малого бизнеса — 958 116 за 2024 год. Снимок ЕИСЖС от 27.10.2026: 314 объектов и 67 291 квартира; все объекты сопоставлены с МО. У каждого слоя указаны источник, дата и ограничения.

```bash
python scripts/build_republic.py
python scripts/test_republic.py
node scripts/test_republic_ui.cjs
```

После сборки откройте `site/tatarstan_twin_2026-11-26.html`: все данные и шрифты встроены, сеть не нужна. Сжатый JSON исходного среза в Git читается сборщиком автоматически. [Полный паспорт и методика](data/republic/README.md). `site/republic_embed.html` — отдельный блок для дополнения Tilda, привязанный к неизменяемой версии данных в Git.

## Новое в v0.1.3: Лаишево и второй пояс

Три сценарных блока связывают постоянное заселение, летний пик и поездку от двери до двери. По умолчанию выбран второй вариант — рост по готовности инфраструктуры. [Метод и ограничения](LAISHEVO.md), [реестр источников](data/laishevo_sources.csv).

Новые расчёты выполняются без сети в Node.js 18 или новее:

```bash
node scripts/laishevo.mjs
node --test tests/laishevo.test.mjs
```

Открыть `site/laishevo-standalone.html` можно прямо в браузере; доступны RU/EN и все три сценария. `site/laishevo-extension.html` — дополнение к существующему двойнику. `site/agglomeration-twin_page.html` — снимок основного кода вместе с дополнением; отдельный блок СберИндекса, как и раньше, не включён.

Факты и статусы планов хранятся в `data/laishevo_facts.json`, допущения — в `data/laishevo_scenarios.json`, результаты девяти комбинаций — в `outputs/laishevo_scenarios.csv`. Проверенное авторство концепции: ИПП РТ; АИР РТ — площадка презентации.

## Результаты в шести строках

1. **Работа далеко от периферии.** 27 из 45 муниципалитетов лежат дальше 65 минут на машине от ядра агломерации; в них живут 752 тыс. человек.
2. **Локальные центры есть.** По отношению работников к населению относительно пяти ближайших соседей выделяются Сабинский (1,91), Верхнеуслонский (1,88), Елабужский (1,73), Альметьевский (1,52), Зеленодольский (1,36) и Тюлячинский (1,23) районы.
3. **Десять кластеров покрывают 639 тыс. жителей периферии** — 85 % при радиусе 50 минут; шесть районов остаются вне кластеров.
4. **Метро и стройка.** 18 % строящихся квартир Казани находятся в километре от действующего метро; с первым участком второй линии — 28 % (+4 758 квартир, в основном у станции «Тулпар»).
5. **Премия за метро измерена неточно**: +6,5 % к цене м² в километре от станции, 95 %-й интервал от −5 до +20 % (129 домов, 86 ЖК, ошибки кластеризованы по ЖК).
6. **Налоги вернут малую долю прироста.** При премии 6,5 % налоги на имущество и землю в километре от новых станций дадут около 56 млн руб. в год — около 2 % стоимости участка (47 млрд) к 2046 году.

## Связанная публикация

Равиль Ахтямов. [«Стратегия-2050: обещать не триллионы, а то, что дойдет до жителя»](https://realnoevremya.ru/articles/410028-strategiya-2050-obeschat-ne-trilliony-a-to-chto-doydt-do-zhitelya) — «Реальное время», 4 ноября 2026 года. В колонке используются данные двойника о разрыве потребительских расходов между поясами агломераций Татарстана.

## Быстрый старт

```bash
python -m venv .venv && . .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
sh run_all.sh                                        # четыре Python-скрипта и расчёт Лаишево в Node.js
```

Для полного запуска нужен также Node.js 18+. Скрипты пишут таблицы в `outputs/` и печатают ключевые числа страницы. Сеть не нужна.

## Что внутри

| Путь | Содержимое |
|---|---|
| `data/districts_input.csv` | 45 МО: ОКТМО, население и работники 2024, площадь, пояс агломерации |
| `data/osrm_minutes.csv` | матрица времени в пути на машине между центрами МО, мин (OSRM) |
| `data/agglomerations.json` | ядра и пояса трёх агломераций |
| `data/eisgs_rt_under_construction_2026-10-27.csv` | строящиеся дома РТ по ЕИСЖС с расстояниями до метро и второй линии |
| `data/metro_stations.csv` | станции действующей линии и первого участка второй |
| `data/hedonic_sample.csv` | выборка для регрессии премии за метро |
| `data/nspd_line2_cadastre_aggregates.csv` | кадастровая стоимость участков и зданий в километре от станций второй линии |
| `data/flows_mayor_scheme.csv` | потоки в Казань: «сейчас» — ИПП РТ (2022), «по плану» — схема мэрии |
| `data/complex_scheme_224_targets.csv` | целевые показатели Комплексной схемы (КМ РТ № 224) к 2030 и 2050 годам |
| `data/od_ipp_2022.csv` | матрица ежедневных поездок ИПП РТ, 2022 (опубликована в статье Юсуповой и соавт., 2024) |
| `data/rail_to_kazan_by_0930.csv` | электрички, приходящие в Казань к 9:30, время в пути |
| `data/scenario_params.json` | параметры сценариев по умолчанию — те же, что у ползунков страницы |
| `scripts/balance.py` | доступность рабочих мест, насыщенность, локальные центры, дефицит |
| `scripts/clusters.py` | десять опорных кластеров периферии |
| `scripts/hedonic.py` | премия за близость к метро |
| `scripts/scenarios.py` | ASIF, возврат прироста у второй линии, пилотный город |
| `scripts/nspd_classify.js` | правило классификации объектов НСПД |
| `site/agglomeration-twin_page.html` | код страницы; архив выпуска зафиксирован в Zenodo |
| `DATA.md` | паспорт данных: источник, дата и способ получения каждого файла |

## Чего здесь нет

- Помесячных расходов СберИндекса, которые страница показывает по районам: их условия распространения не проверены, поэтому в депозит не кладутся (страница берёт их из отдельного блока данных).
- Сырых ответов НСПД и Яндекс Расписаний — только производные таблицы; способ повторного сбора описан в `DATA.md`.
- Геометрии границ МО (© участники OpenStreetMap, ODbL): площади районов приведены готовыми числами.

## Границы

Это лёгкие модели, а не транспортная модель с матрицами корреспонденций. Время в пути — по пустой дорожной сети без пробок. Работники — по крупным и средним организациям, без малого бизнеса. Премия за метро оценена на одном срезе цен строящегося жилья, а не на изменении цен после открытия станций. Налоговые ставки — потолки Налогового кодекса без казанских ставок и вычетов, без дисконтирования. Оценки прироста — порядок величины.

## Лицензия и цитирование

Код — MIT (`LICENSE`), данные — CC BY 4.0 (`LICENSE-DATA.md`).

Как ссылаться: Ахтямов Р. Двойник агломераций Татарстана: данные и код. Версия 0.1.3. Digital Economy Lab, 2026. DOI: [10.5281/zenodo.23962133](https://doi.org/10.5281/zenodo.23962133). DOI всех версий [10.5281/zenodo.23725482](https://doi.org/10.5281/zenodo.23725482) ведёт на последнюю версию.

---

## Tatarstan Agglomeration Twin (English summary)

Data and code behind the open digital twin of Tatarstan's three agglomerations at [digitaleconomylab.ru/agglomeration-twin](https://digitaleconomylab.ru/agglomeration-twin). Author: Ravil Akhtyamov, Digital Economy Lab. Open data only.

Contents: balance models for 45 municipalities (Rosstat population and employees for 2024, OSRM car travel times); ten peripheral clusters covering 639k of 752k residents beyond 65 minutes from a core; housing under construction from the EISZhS register (18% of Kazan's flats under construction lie within 1 km of the metro, 28% with the second line); a hedonic metro premium of +6.5% (95% CI −5% to +20%); NSPD cadastral aggregates within 1 km of the new stations, with property and land taxes recovering about RUB 56 mn a year, roughly 2% of the RUB 47 bn section cost by 2046; planned commuter flows, morning trains, an ASIF CO₂ estimate and a pilot-city scenario. Run `sh run_all.sh` after `pip install -r requirements.txt`. Code MIT, data CC BY 4.0. Cite as: Akhtyamov R. Tatarstan Agglomeration Twin: data and code, v0.1.3. Digital Economy Lab, 2026. DOI 10.5281/zenodo.23962133.

### Related publication

Ravil Akhtyamov. [“Strategy 2050: promise not trillions, but what will reach residents”](https://realnoevremya.ru/articles/410028-strategiya-2050-obeschat-ne-trilliony-a-to-chto-doydt-do-zhitelya) — Realnoe Vremya, 4 November 2026 (in Russian). The column uses the twin’s data on consumer-spending gaps between the belts of Tatarstan’s agglomerations.

### Laishevo additions in v0.1.3

Settlement, simultaneous summer demand and door-to-door accessibility are sensitivity models, not forecasts. Run `node scripts/laishevo.mjs` and `node --test tests/laishevo.test.mjs` with Node.js 18+. Open `site/laishevo-standalone.html` for the bilingual interface. See `LAISHEVO.md` for formulas, source status and second-belt limitations.

## Исправления сайта после v0.1.3 — 06.11.2026

Уточнены подписи RU/EN: 45 муниципалитетов, расстояния до метро по прямой, реализованные слои и следующие шаги. Сравнение налога на жильё организаций согласовано с WP-2026-07 v1.6: условный сценарий с 2028 года — 2,2 млрд руб. для всех организаций, из них 0,72 млрд для застройщиков. Законопроект № 229-7 на 05.11.2026 не принят; оценка не является официальным прогнозом. Код страницы в основной ветке содержит эти исправления. Архив v0.1.3 в Zenodo остаётся снимком выпуска от 04.11.2026; исходные данные и расчёты этого выпуска не заменены.

Post-release website corrections, 6 November 2026: RU/EN labels now distinguish municipalities, straight-line metro radii, implemented layers and next steps. The corporate-housing tax comparison follows WP-2026-07 v1.6: a conditional scenario of RUB 2.2 bn for all organisations from 2028, including RUB 0.72 bn for developers. Bill No. 229-7 was not enacted as of 5 November 2026; this is not an official revenue forecast. The main-branch page code includes these corrections. The Zenodo v0.1.3 archive remains the 4 November release snapshot; its source data and calculations have not been replaced.


## Cultural layer (v0.3.3)

The bilingual site section and [CULTURE.md](CULTURE.md) specify heritage assets, cultural facilities and visits, Pushkin Card ticket aggregates, higher-education context and privacy-safe music-listening aggregates. No new municipal observations or personal records are included in this release.
