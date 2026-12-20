# Методология, качество и границы применимости / Methods and limitations

**Geographic coverage:** Republic of Tatarstan, Russian Federation; 43 municipal districts and two urban okrugs (45 total); Kazan, Kama and Almetyevsk agglomerations. Second-belt memberships may overlap. The Mamadysh district is only partly included in the Kama master plan, while the statistics cover the entire municipality. Spatial identifiers: OKTMO and municipal slug; coordinates in WGS 84 for catalogue points. No person-level mobility or banking records are published by this curation supplement.

**Temporal coverage:** population at 1 January 2024; employee and wage observations for 2024; cashless-spending observations for 2023–2024 (some estimates and partial coverage); CЭSI wage observations for 2025 and January–August 2026, housing register snapshot 27 October 2026, road routes October 2026 and 2 December 2026, railway timetable 29 October 2026, vacancy portal snapshot 26 November 2026. The 1946 cartographic comparisons are historical maps, modern maps use the 14 December 2026 OpenFreeMap release. Modelled municipal series extend to 2030; the transport scenarios extend to 2050. Different periods are never silently treated as one observation date.

## 1. Территория, рынок труда, доступность / geography and labour

Росстат БД ПМО (Y48112027, Y48423005 и Y48423007): численность и среднесписочные работники организаций без малого бизнеса, начисленная зарплата. Единица наблюдения — МО, а не семья. Код ОКТМО используется для сверки 45 строк и связки производных таблиц. Наличие объявления не равно рабочему месту. Срез «Работы России» имеет 10 401 уникальное объявление; 10 302 привязаны, 10 не сопоставлены, 89 неоднозначны. Неопределённая привязка не заменяется нулём и сохраняется в аудите. Матрица 45×45 OSRM — автомобильные маршруты между центрами; усреднение направлений, модельное тяготение к занятости и сохранение баланса нельзя выдавать за измеренные поездки.

The accessibility model uses directional OSRM travel times, municipal-level employment and population and a distance-decay allocation; its conservation check is arithmetic, not validation of observed commuting. See [data passport](../DATA.md), [republic methodology](../data/republic/README.md), [balance script](../scripts/balance.py).

## 2. Метро, жильё и кадастр / metro, housing and land value

ЕИСЖС: 314 строящихся объектов и 67 291 квартира (срез 27.10.2026); расстояния по прямой до ближайшей станции метро. Гедоническая регрессия по 129 домам и 86 ЖК: логарифм цены, контроль характеристик и расстояния до центра, кластерная ошибка. Документированный интервал премии −5,3%…+19,8% включает ноль; причинная премия не установлена. Сетка НСПД учитывает 951 земельный участок и 382 здания в радиусе 1 км; шаг выборки и включение задетых участков ограничивают полноту. Валовая налоговая иллюстрация использует допущение ставки 0,2% для обычных квартир физлиц; не прогноз доходов, льготы и вычеты не учтены.

Housing distances are straight-line approximations; the hedonic interval includes zero. Cadastral sampling and tax assumptions are illustrative. See [data](../DATA.md), [audit corrections](../AUDIT_FIXES.md) and [hedonic regression](../scripts/hedonic.py).

## 3. Транспорт, переправы, кампус и горизонты / transport, crossings and campus

OSRM (2026) gives a road-cost proxy, rail arrivals are the historical 09:30 cutoff; routes and timetables do not establish door-to-door reliability. Transport scenarios use sectoral gross value added, explicit accessibility elasticities and assumed adoption paths; monetary effects are expressed in constant 2024 rubles and separately in 2027 prices. Cumulative GRP gains are undiscounted, not a benefit-cost ratio. Bridge lifecycle costs and benefits must not be added to GRP gains. International commuting cases use published matrices and case-specific definitions, not direct observations of a comparable population. Post-0.4.4 Volga crossing evidence, demand sensitivity and mobile table/layout changes are included in the source snapshot; plans and reported flows are distinguished from measured data.

[Transport forecast](../CONNECTIVITY_FORECAST.md), [horizons](../CONNECTIVITY_HORIZONS.md), [bridge alternatives](../BKK_SCENARIOS.md), [international comparison](../pilots/international-commuting/README.md), [campus scenario](../site/campus-city.t123.html), [cases and missing inputs](../CASE_EVIDENCE.md).

## 4. Промпарки / industrial parks

Сравнение площадок и смен использует 30 направленных дорожных связей между шестью муниципальными центрами. Предел времени применяется к худшему из двух направлений с резервом на последний участок. Сценарии производственной кооперации, арендной экономии и затрат на FTE-year иллюстративны. Заполняемость, свободные мощности, производственные контракты и фактические часы поездок требуют актуального подтверждения. The bilingual study has two maps, four charts and 38 sources; the Master employment series uses the operator presentation, not a mixed series. [Study method](../INDUSTRIAL_PARKS.md), [order-map guide](../site/order-map/README.md).

## 5. Культура, геопарк и память места / culture, geopark and memory of place

20 пилотных точек (4 наследия ЮНЕСКО, 10 учреждений каталога, 4 театра, 2 филармонии); 45 муниципальных строк доступности по центроидам и OSRM. Это не полный реестр объектов, посещаемость и состояние зданий не измерены. Муниципальная статистика «Пушкинской карты», высшего образования и прослушиваний не добавлялась как новые наблюдения. Геопарк — заявленные этапы и условные маршруты, а не подтверждённое включение в сеть ЮНЕСКО. Исторические карты 1946 г. и современные подложки приведены к сопоставимым областям; используются СК-42, Web Mercator, опорные точки и локальные привязки. Карты Новой Портовой, Камского Устья и десяти глэмпингов предназначены для визуального сравнения, не кадастрового измерения; сезонность водохранилища, старые масштабы и деформация бумаги ограничивают точность. Historical images retain their source rights and credits; the 1946 town-plan reconstruction is schematic.

[Culture](../CULTURE.md), [geopark module](../site/geopark-routes.js), [Kamskoye Ustye](../site/place-memory/KAMSKOYE-MAPS.md), [Novaya Portovaya](../site/place-memory/PORTOVAYA-MAPS.md), [ten stays](../site/place-memory/STAY-MAPS.md), [credits](../site/place-memory/media/CREDITS.md).

## 6. Зарплаты, доходы и траты / wages, income and spending

Безналичные траты СберИндекса — не всё потребление, начисленная зарплата по месту работы — не располагаемый доход жителей. Не вычитать их как сбережения. Наблюдения 2023–2024, оценка неполных и неоднозначно привязанных районов, факт зарплат 2025, оценка полного 2026 и сценарии 2027–2030 остаются раздельными. Использованы DEL Macro, региональные ориентиры реального оборота и зарплат, общий дефлятор, явно заданные локальные поправки. В CSV 45 × 8 × 3 = 1 080 записей; повторяемые исторические значения по трём сценариям — не независимые наблюдения. Missing 2023 wage values remain blank, not zero. Forecast probabilities and accuracy are not estimated. [Detailed methodology and source versions](../MUNICIPAL_MACRO_2030.md).

## 7. Governance and reuse / управление данными

- Снимки данных фиксируются в Git, даты/метки статуса — в паспорт/таблицы, контрольные суммы выбранных входов — в [SHA-256 register](../data/hashes.json) и [republic input hashes](../outputs/republic/input_hashes.json). Старые файлы не подменяются новыми наблюдениями.
- Различать факт, план, оценку, сценарий, пробел. Вакансии с неоднозначным адресом, неполные траты, незавершённое обследование культуры и неподтверждённые планы явно помечены.
- Публичная методика не является подтверждением законности любого дальнейшего использования исходных данных. Лицензии кода, авторских производных таблиц, геометрии, шрифтов, исходных объявлений и исторических материалов различаются: см. [rights](../LICENSE-DATA.md).
- Автор ранее публиковал корректировки и аудиты. Новый структурный прогон не перепроверял первичные сайты, не проводил обследований, не оценивает этику/смещение и не является human audit.
