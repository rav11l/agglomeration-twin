document.currentScript.insertAdjacentHTML('beforebegin', "<style>\n  #tw-bkk-map{--bm-ink:#193b5d;--bm-line:#ddd9d0;box-sizing:border-box;width:100%;min-width:0;max-width:1080px;margin:18px auto;padding:20px 18px;border:1px solid var(--bm-line);background:#fbfaf7;color:#202832;font:15px/1.5 Inter,system-ui,sans-serif;scroll-margin-top:90px;overflow-wrap:anywhere}\n  #tw-bkk-map h2{margin:0 0 8px;color:var(--bm-ink);font:600 clamp(25px,4vw,36px)/1.2 \"Source Serif 4\",Georgia,serif}\n  #tw-bkk-map p{margin:8px 0}\n  #tw-bkk-map a{color:var(--bm-ink);border-bottom:0;text-decoration:underline;text-underline-offset:.14em}\n  #tw-bkk-map .bm-controls,#tw-bkk-map .bm-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}\n  #tw-bkk-map .bm-controls label{display:grid;gap:4px;align-content:start;min-width:0;color:var(--bm-ink)}\n  #tw-bkk-map :is(select,input,button){box-sizing:border-box;min-width:0;max-width:100%;min-height:42px;padding:5px 8px;font:inherit;color:inherit;background:#fff;border:1px solid #8290a1;border-radius:4px}\n  #tw-bkk-map button{cursor:pointer}\n  #tw-bkk-map :focus-visible{outline:2px solid var(--bm-ink);outline-offset:2px}\n  #tw-bkk-map .bm-map{position:relative;overflow:hidden;height:clamp(290px,48vw,490px);width:100%;min-width:0;background:#e5edf2;isolation:isolate;border-radius:4px;touch-action:pan-y pinch-zoom}\n  #tw-bkk-map .bm-tiles,#tw-bkk-map .bm-overlay{position:absolute;inset:0;width:100%;height:100%;user-select:none}\n  #tw-bkk-map .bm-tiles{pointer-events:none}\n  #tw-bkk-map .bm-tiles img{position:absolute;display:block;max-width:none}\n  #tw-bkk-map .bm-tiles img[hidden]{display:none}\n  #tw-bkk-map .bm-overlay{cursor:grab}\n  #tw-bkk-map .bm-map[data-dragging] .bm-overlay{cursor:grabbing}\n  #tw-bkk-map .bm-crossing{cursor:pointer}\n  #tw-bkk-map .bm-zoom{position:absolute;top:8px;left:8px;display:grid;gap:4px}\n  #tw-bkk-map .bm-zoom button{width:44px;height:44px;padding:0;font-size:22px;line-height:1}\n  #tw-bkk-map .bm-zoom button:disabled{opacity:.55;cursor:default}\n  #tw-bkk-map .bm-credit{position:absolute;right:0;bottom:0;padding:2px 6px;background:#fff;font-size:12px}\n  #tw-bkk-map .bm-legend{display:flex;flex-wrap:wrap;gap:6px 16px;padding:4px 0;margin:6px 0;list-style:none}\n  #tw-bkk-map .bm-legend li{display:flex;align-items:center;gap:7px}\n  #tw-bkk-map .bm-legend i{width:25px;border-block-start:3px dashed var(--bm-path);flex:none}\n  #tw-bkk-map .bm-metrics>div{padding:10px 12px;border-left:2px solid #38658b;background:#eef3f8}\n  #tw-bkk-map dt{color:var(--bm-ink)}\n  #tw-bkk-map dd{margin:4px 0 0;font-variant-numeric:tabular-nums}\n  #tw-bkk-map .bm-metrics strong{display:block;font-size:clamp(19px,3vw,25px);color:var(--bm-ink)}\n  #tw-bkk-map .bm-flow{border-block-start:1px solid var(--bm-line);margin-top:12px;padding-top:8px}\n  #tw-bkk-map .bm-links{display:flex;flex-wrap:wrap;gap:6px 16px}\n  #tw-bkk-planning{border-block-start:1px solid var(--bm-line);margin-top:24px;padding-top:18px;scroll-margin-top:90px}\n  #tw-bkk-planning [hidden]{display:none!important}\n  #tw-bkk-planning h3{margin:0 0 6px;color:var(--bm-ink);font:600 clamp(23px,3vw,30px)/1.25 \"Source Serif 4\",Georgia,serif}\n  #tw-bkk-planning h4{margin:20px 0 6px;color:var(--bm-ink);font-size:1.05em}\n  #tw-bkk-planning .bm-plan-list{display:block;margin:0}\n  #tw-bkk-planning .bm-plan-list>div{padding:8px 0;border-block-start:1px solid var(--bm-line)}\n  #tw-bkk-planning .bm-plan-list dt{font-weight:600}\n  #tw-bkk-planning .bm-plan-list dd{font-weight:400}\n  #tw-bkk-planning .bm-plan-table{width:100%;max-width:640px;min-width:0;table-layout:fixed;border-collapse:collapse;font-variant-numeric:tabular-nums;font-size:15px;line-height:1.35;margin:12px 0}\n  #tw-bkk-planning .bm-plan-table :is(th,td){padding:9px 7px;border-block-end:1px solid var(--bm-line);text-align:left;vertical-align:top;white-space:normal;overflow-wrap:anywhere}\n  #tw-bkk-planning .bm-plan-table th{color:inherit;font:inherit;cursor:auto;user-select:text}\n  #tw-bkk-planning .bm-plan-table thead th{background:#eaf1f5;color:var(--bm-ink);font-size:14px;font-weight:600;vertical-align:bottom}\n  #tw-bkk-planning .bm-plan-table tr>:last-child{text-align:right}\n  #tw-bkk-planning .bm-plan-table small{display:block;color:#465d70;font-size:13px;font-weight:400;margin-top:2px}\n  #tw-bkk-planning .bm-plan-table tbody tr:last-child{background:#f1f4f2}\n  #tw-bkk-planning .bm-plan-table+p a{display:inline-block;padding-block:9px}\n  @media(max-width:375px){#tw-bkk-planning .bm-plan-table thead th{font-size:13px}}\n  @media(max-width:700px){\n    #tw-bkk-map{padding:14px 12px;margin-block:12px}\n    #tw-bkk-map .bm-controls,#tw-bkk-map .bm-metrics{grid-template-columns:minmax(0,1fr)}\n    #tw-bkk-map .bm-map{height:340px}\n    #tw-bkk-map :is(input,select,button){min-height:44px;font-size:16px}\n  }\n</style>\n<section id=\"tw-bkk-map\" aria-labelledby=\"bkk-map-heading\">\n  <h2 id=\"bkk-map-heading\">Карта БКК и переправ через Волгу</h2>\n  <p data-bm-intro></p>\n  <p><a href=\"#tw-bkk-planning\" data-bm-plan-link>Мастер-планы и альтернативы БКК</a></p>\n  <div data-bm-selectors></div>\n  <div class=\"bm-map\" data-bm-map role=\"group\" tabindex=\"0\" aria-label=\"Карта БКК и переправ через Волгу\">\n    <div class=\"bm-tiles\" aria-hidden=\"true\"></div>\n    <svg class=\"bm-overlay\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"></svg>\n    <div class=\"bm-zoom\">\n      <button type=\"button\" data-bm-zoom=\"1\" aria-label=\"Приблизить\">+</button>\n      <button type=\"button\" data-bm-zoom=\"-1\" aria-label=\"Отдалить\">−</button>\n    </div>\n    <a class=\"bm-credit\" href=\"https://www.openstreetmap.org/copyright\">© OpenStreetMap</a>\n  </div>\n  <div data-bm-caption></div>\n  <dl class=\"bm-metrics\" data-bm-metrics></dl>\n  <div class=\"bm-flow\" data-bm-flow></div>\n  <div data-bm-sources></div>\n\n  <section id=\"tw-bkk-planning\" aria-labelledby=\"bkk-planning-heading\">\n    <h3 id=\"bkk-planning-heading\">Мастер-планы и альтернативы БКК</h3>\n    <div data-bm-plan-lang=\"ru\" lang=\"ru\">\n      <p>Сверка открытых источников на <time datetime=\"2026-12-12\">12 декабря 2026 года</time>. Рассмотрены три агломерационных мастер-плана и документы по территории БКК.</p>\n      <dl class=\"bm-plan-list\">\n        <div><dt>Казанская агломерация</dt><dd>Комплексная схема утверждена 12.04.2025 постановлением № 224, план мероприятий — 02.03.2026 распоряжением № 340‑р. План предусматривает разработку скоростных автобусных маршрутов на вылетных магистралях, увязку городских и пригородных перевозок, пересадочные узлы и оптимизацию грузового движения. <a href=\"https://base.garant.ru/411863264/\">Постановление № 224</a> · <a href=\"https://base.garant.ru/413783082/\">План мероприятий № 340‑р</a>.</dd></div>\n        <div><dt>Камская агломерация</dt><dd>Минстрой называл конец 2026 года ориентиром утверждения. В доступном описании проекта три ядра — Набережные Челны, Нижнекамск и Елабуга. Опубликованный акт об утверждении на дату сверки не найден. <a href=\"https://rt.rbc.ru/tatarstan/freenews/6af2d73baa95ce292fb3dca2\">Статус согласования</a> · <a href=\"https://svo.business-gazeta.ru/print/686009\">Материалы проекта</a>.</dd></div>\n        <div><dt>Альметьевская агломерация</dt><dd>Проект на согласовании, ориентир утверждения — 2027 год. В материалах ИПП шесть районов. Среди предложений — новые межмуниципальные маршруты и ввод в работу существующих остановок. <a href=\"https://rt.rbc.ru/tatarstan/freenews/6af2d73baa95ce292fb3dca2\">Статус согласования</a> · <a href=\"https://www.tatar-inform.ru/news/vzletka-kurorty-i-10-mln-kvadratov-master-plan-yugo-vostoka-tatarstana-6035989\">Материалы ИПП</a>.</dd></div>\n      </dl>\n      <p>В мастер-плане Иннополиса описаны мостовые коридоры Казань — Иннополис и СММЛЦ — Зеленодольск. Первый показан с выходом на Тихорецкую. Перед расчётом нужен единый перечень участков и примыканий по обеим концепциям. У Казани действует генплан до 2040 года с изменениями от августа 2026-го. В Васильево утверждены ПЗЗ. По Лаишеву представлена градостроительная концепция. <a href=\"https://www.business-gazeta.ru/article/649145\">Иннополис</a> · <a href=\"https://base.garant.ru/414781249/\">Казань</a> · <a href=\"https://base.garant.ru/414382331/\">Васильево</a> · <a href=\"https://www.tatar-inform.ru/news/disneilend-i-10-km-nabereznoi-prezentovan-plan-razvitiya-laisevskogo-raiona-6047724\">Лаишево</a>.</p>\n\n      <h4>Проверка спроса на первый мост</h4>\n      <p>На форуме «Казаныш» директор ИПП РТ озвучил предварительную оценку потока около <strong>4,5–5 тыс. автомобилей в сутки</strong>. Сообщение о форуме не уточняет тариф или год прогноза. <a href=\"https://urban-media.ru/blog/gorod/most-cherez-volgu-za-platu-kak-v-kazani-khotyat-zamknut-bolshoe-koltso/\">Репортаж «Урбан Медиа» от 12.12.2026</a>.</p>\n      <p>Для проверки чувствительности подставляем этот диапазон как исходный спрос при нулевой доплате. <span data-bm-bridge-baseline></span> Общественный NPV — приведённые выгоды за вычетом затрат за срок службы моста. Суммы в млрд ₽, в ценах 2024 года, приведены к 2026 году.</p>\n      <table class=\"bm-plan-table\" aria-label=\"Чувствительность общественного NPV первого моста\">\n        <thead><tr><th scope=\"col\">Исходный спрос<small>авто/сутки</small></th><th scope=\"col\">Общественный NPV<small>млрд ₽</small></th></tr></thead>\n        <tbody data-bm-bridge-sensitivity></tbody>\n      </table>\n      <p><a href=\"#tw-bkk-cba\">Открыть калькулятор за срок службы</a></p>\n\n      <h4>Какие альтернативы проверить</h4>\n      <dl class=\"bm-plan-list\">\n        <div><dt>Поездка на смену</dt><dd>Согласовать рейсы Аракчино — Верхний Услон с автобусами и временем начала и окончания смен. Замерить время от двери до работы, загрузку и стоимость поездки. <a href=\"https://xn----utbjjici.xn--p1ai/regulyarnye-reysy/\">Речные рейсы</a> · <a href=\"https://www.innopolis.com/ru/city/bus-schedule\">Автобусы Иннополиса</a>.</dd></div>\n        <div><dt>Разгрузка улиц Казани</dt><dd>Сравнить грузовые маршруты по М‑7 и М‑12, Юго-Западную хорду, выделенные полосы и пересадки на электрички. Городское транспортное исследование ВШЭ запланировано к августу 2027 года. <a href=\"https://www.tatar-inform.ru/news/v-kazani-obnovyat-model-transportnogo-razvitiya-gorozane-zovut-slat-predlozeniya-6046735\">Транспортная модель Казани</a>.</dd></div>\n        <div><dt>Доступ к работе на правом берегу</dt><dd>Сопоставить экспресс Казань — Иннополис, подвоз из Верхнего Услона и размещение рабочих мест на правом берегу. Сравнить долю жителей, которые успевают к началу смены и могут вернуться вечером.</dd></div>\n      </dl>\n      <p><strong>Ближайший шаг — пилот расписаний.</strong> Первый мост остаётся вариантом для ТЭО после уточнения потоков. Второй сравнивается с сетью, в которой уже работает первый.</p>\n\n      <h4>Стратегия Татарстана до 2050 года</h4>\n      <p>О начале подготовки сообщили в декабре 2022 года. В июне 2025 года министр экономики РТ подтвердил подготовку и переговоры с экспертами. К дате сверки опубликованный проект, акт об утверждении и подтверждённую дату принятия найти не удалось. Действующая республиканская стратегия до 2030 года утверждена законом № 40‑ЗРТ. <a href=\"https://www.kommersant.ru/doc/5705220\">Сообщение о начале работы</a> · <a href=\"https://www.business-gazeta.ru/article/675550\">Комментарий Минэкономики РТ на ПМЭФ</a> · <a href=\"https://base.garant.ru/22527980/\">Стратегия до 2030 года</a>.</p>\n    </div>\n    <div data-bm-plan-lang=\"en\" lang=\"en\" hidden>\n      <p>Public sources checked on <time datetime=\"2026-12-12\">12 December 2026</time>. The review covers the three agglomeration master plans and documents for the Kazan Ring area.</p>\n      <dl class=\"bm-plan-list\">\n        <div><dt>Kazan agglomeration</dt><dd>The comprehensive scheme was approved by Resolution No. 224 on 12 April 2025 and its action plan by Order No. 340-r on 2 March 2026. The plan covers express buses on arterial roads, integration of city and suburban services, interchanges and freight routing. <a href=\"https://base.garant.ru/411863264/\">Resolution No. 224</a> · <a href=\"https://base.garant.ru/413783082/\">Action plan No. 340-r</a>.</dd></div>\n        <div><dt>Kama agglomeration</dt><dd>The Ministry of Construction named the end of 2026 as the target for approval. Published descriptions of the draft identify Naberezhnye Chelny, Nizhnekamsk and Yelabuga as its three centres. The sources checked did not show a published approval act. <a href=\"https://rt.rbc.ru/tatarstan/freenews/6af2d73baa95ce292fb3dca2\">Approval status</a> · <a href=\"https://svo.business-gazeta.ru/print/686009\">Draft details</a>.</dd></div>\n        <div><dt>Almetyevsk agglomeration</dt><dd>The draft is under review, with approval expected in 2027. The institute's material covers six districts and proposes new intermunicipal bus services and restoring inactive stops to service. <a href=\"https://rt.rbc.ru/tatarstan/freenews/6af2d73baa95ce292fb3dca2\">Approval status</a> · <a href=\"https://www.tatar-inform.ru/news/vzletka-kurorty-i-10-mln-kvadratov-master-plan-yugo-vostoka-tatarstana-6035989\">Institute's proposals</a>.</dd></div>\n      </dl>\n      <p>The Innopolis master plan describes the Kazan–Innopolis and Sviyazhsk logistics centre–Zelenodolsk crossings. The first is shown connecting to Tikhoretskaya Street. Reconcile road sections and junctions across both concepts before modelling them. Kazan has a general plan to 2040, amended in August 2026. Vasilievo has approved land-use rules. A planning concept for Laishevo has been presented. <a href=\"https://www.business-gazeta.ru/article/649145\">Innopolis</a> · <a href=\"https://base.garant.ru/414781249/\">Kazan</a> · <a href=\"https://base.garant.ru/414382331/\">Vasilievo</a> · <a href=\"https://www.tatar-inform.ru/news/disneilend-i-10-km-nabereznoi-prezentovan-plan-razvitiya-laisevskogo-raiona-6047724\">Laishevo</a>.</p>\n\n      <h4>Traffic sensitivity for the first bridge</h4>\n      <p>At the Kazanysh forum, the director of Tatarstan's Spatial Planning Institute reported a preliminary estimate of about <strong>4,500–5,000 vehicles a day</strong>. The report leaves the tariff and forecast year unspecified. <a href=\"https://urban-media.ru/blog/gorod/most-cherez-volgu-za-platu-kak-v-kazani-khotyat-zamknut-bolshoe-koltso/\">Urban Media, 12 December 2026</a>.</p>\n      <p>The sensitivity check treats that range as demand before any extra charge. <span data-bm-bridge-baseline></span> Social NPV is the present value of benefits less lifecycle costs, in billions of 2024 roubles discounted to 2026.</p>\n      <table class=\"bm-plan-table\" aria-label=\"First bridge social NPV sensitivity\">\n        <thead><tr><th scope=\"col\">Initial demand<small>vehicles per day</small></th><th scope=\"col\">Social NPV<small>RUB bn</small></th></tr></thead>\n        <tbody data-bm-bridge-sensitivity></tbody>\n      </table>\n      <p><a href=\"#tw-bkk-cba\">Open the lifecycle calculator</a></p>\n\n      <h4>Alternatives to test</h4>\n      <dl class=\"bm-plan-list\">\n        <div><dt>Getting to a shift</dt><dd>Coordinate the Arakchino–Verkhny Uslon ferry and buses with shift times, including the return journey. Measure door-to-work travel time, ridership and cost per trip. <a href=\"https://xn----utbjjici.xn--p1ai/regulyarnye-reysy/\">Ferry services</a> · <a href=\"https://www.innopolis.com/ru/city/bus-schedule\">Innopolis buses</a>.</dd></div>\n        <div><dt>Reducing congestion on Kazan streets</dt><dd>Compare freight routes via M7 and M12, the southwestern relief road, dedicated bus lanes and transfers to rail. HSE's study of the city's transport system is due by August 2027. <a href=\"https://www.tatar-inform.ru/news/v-kazani-obnovyat-model-transportnogo-razvitiya-gorozane-zovut-slat-predlozeniya-6046735\">Kazan transport model</a>.</dd></div>\n        <div><dt>Access to right-bank jobs</dt><dd>Compare a Kazan–Innopolis express service, feeder services from Verkhny Uslon and locating jobs on the right bank. Measure how many residents can arrive before their shift and travel home in the evening.</dd></div>\n      </dl>\n      <p><strong>Start with a timetable pilot.</strong> Keep the first bridge as an option for a feasibility study once traffic is better understood. Assess the second bridge against a network in which the first is already operating.</p>\n\n      <h4>Tatarstan's strategy to 2050</h4>\n      <p>Work was first announced in December 2022. In June 2025, Tatarstan's economy minister confirmed preparations and talks with experts. The sources checked contained no published draft, approval act or confirmed adoption date. The current regional strategy to 2030 was approved by Law No. 40-ZRT. <a href=\"https://www.kommersant.ru/doc/5705220\">Announcement</a> · <a href=\"https://www.business-gazeta.ru/article/675550\">Economy minister's statement at SPIEF</a> · <a href=\"https://base.garant.ru/22527980/\">Strategy to 2030</a>.</p>\n    </div>\n  </section>\n</section>\n");

(() => {
  "use strict";
/* Discounted lifecycle appraisal. Currency values in the series are real RUB billion. */
const bkkLifecycle = (() => {
  "use strict";
  const billion = 1e9;

  function acceptedTrips(daily, low, high, fare) {
    if (high === low) return {count: fare <= high ? daily : 0, gross: 0};
    const cutoff = Math.max(fare, low);
    const count = daily * Math.max(0, high - cutoff) / (high - low);
    return {count, gross: count * (cutoff + high) / 2};
  }

  function tripBenefits(stage) {
    const saving = stage.minutes * stage.timePrice / 60 + stage.kilometers * stage.kmPrice;
    const induced = stage.daily * stage.inducedShare / 100;
    const existing = acceptedTrips(stage.daily - induced, saving / 2, saving * 1.5, stage.fare);
    const generated = saving > 0 ? acceptedTrips(induced, 0, saving, stage.fare) : {count: 0, gross: 0};
    const daily = existing.count + generated.count;
    const revenue = daily * stage.fare;
    return {
      daily,
      existing: existing.count,
      generated: generated.count,
      users: existing.gross + generated.gross - revenue,
      revenue,
      external: daily * stage.external
    };
  }

  function summarize(series, rates) {
    let benefits = 0, costs = 0, cash = 0, userBenefits = 0, receipts = 0, external = 0;
    for (const row of series) {
      const lag = row.year - rates.valuationYear;
      const social = (1 + rates.socialRate / 100) ** -lag;
      const financial = (1 + rates.financialRate / 100) ** -lag;
      const outlays = row.capital + row.maintenance + row.renewal;
      const gross = row.users + row.revenue + row.external;
      benefits += gross * social;
      costs += outlays * social;
      cash += (row.revenue - outlays) * financial;
      userBenefits += row.users * social;
      receipts += row.revenue * financial;
      external += row.external * social;
    }
    return {benefits, costs, npv: benefits - costs, bcr: costs > 0 ? benefits / costs : null,
            cash, userBenefits, receipts, external};
  }

  function evaluate(stage, rates) {
    const trips = tripBenefits(stage);
    const firstYear = stage.opening - stage.construction.length;
    const series = [];
    for (let year = firstYear; year < stage.opening + stage.life; year++) {
      const operating = year - stage.opening;
      const row = {year, daily: 0, users: 0, revenue: 0, external: 0, capital: 0, maintenance: 0, renewal: 0};
      if (operating < 0) {
        row.capital = stage.capital * stage.construction[year - firstYear];
      } else {
        const ramp = rates.adoption[operating] ?? 1;
        const growth = (1 + stage.growth / 100) ** Math.min(operating, rates.growthYears);
        const days = 365 * ramp * growth;
        row.daily = trips.daily * ramp * growth;
        row.users = trips.users * days / billion;
        row.revenue = trips.revenue * days / billion;
        row.external = trips.external * days / billion;
        row.maintenance = stage.fixedMaintenance + stage.capital * stage.maintenancePct / 100;
        if ((operating + 1) % stage.renewalPeriod === 0 && operating + 1 < stage.life) {
          row.renewal = stage.capital * stage.renewalPct / 100;
        }
      }
      series.push(row);
    }
    const summary = summarize(series, rates);
    return {
      ...summary, series, trips, opening: stage.opening,
      trafficThreshold: summary.benefits > 0 ? stage.daily * summary.costs / summary.benefits : null
    };
  }

  function combine(first, second, rates) {
    if (second.opening <= first.opening) {
      throw new RangeError("The second bridge must open after the first bridge.");
    }
    const series = new Map(first.series.map(row => [row.year, {...row}]));
    for (const row of second.series) {
      const other = series.get(row.year);
      if (!other) {
        series.set(row.year, {...row});
        continue;
      }
      for (const key of Object.keys(row)) {
        if (key !== "year") other[key] += row[key];
      }
    }
    return summarize([...series.values()].sort((a, b) => a.year - b.year), rates);
  }

  function sensitivity(stage, rates) {
    return [
      evaluate({...stage, daily: stage.daily * 0.7}, rates).npv,
      evaluate({...stage, capital: stage.capital * 1.25}, rates).npv,
      evaluate({...stage, opening: stage.opening + 5}, rates).npv,
      evaluate(stage, {...rates, socialRate: 3}).npv,
      evaluate(stage, {...rates, socialRate: 8}).npv
    ];
  }

  return {evaluate, combine, sensitivity, tripBenefits};
})();

if (typeof module !== "undefined" && module.exports) module.exports = bkkLifecycle;

  const data = {"map":{"bounds":[[55.695,48.83],[55.848,49.172]],"routes":{"ferry":{"ru":"Переправа Аракчино — Верхний Услон","en":"Arakchino–Verkhny Uslon ferry","color":"#92601f","coordinates":[[55.799276,48.977816],[55.773322,48.990703]]},"first":{"ru":"Мост с Тихорецкой","en":"Tikhoretskaya bridge","color":"#a3382f","coordinates":[[55.742,49.0],[55.731,49.039],[55.725,49.09]]},"second":{"ru":"Второй мост у Юдино и Аракчино","en":"Second bridge near Yudino and Arakchino","color":"#176b75","coordinates":[[55.785,48.939],[55.792,48.956],[55.801,48.971]]}},"approaches":{"first":[[55.725,49.09],[55.728,49.101],[55.731,49.11]],"second":[[55.785,48.939],[55.766,48.954],[55.751,48.982],[55.742,49.0]]},"landmarks":[{"ru":"Займищенский мост · М‑7","en":"Zaymishche bridge · M7","point":[55.78589,48.84056]},{"ru":"Юдино","en":"Yudino","point":[55.81944,48.89111]},{"ru":"Храм всех религий · Старое Аракчино","en":"Temple of All Religions · Staroye Arakchino","point":[55.800556,48.975]},{"ru":"Верхний Услон · причал","en":"Verkhny Uslon · landing","point":[55.773322,48.990703]},{"ru":"Тихорецкая улица","en":"Tikhoretskaya Street","point":[55.730841,49.10989]},{"ru":"Действующий БКК · Третья транспортная дамба","en":"Existing Kazan Ring · Third Transport Dam","point":[55.821667,49.168889]},{"ru":"Мост М‑12 · южный обход","en":"M12 bridge · southern bypass","point":[55.5749,49.0052]}],"sources":{"plan":"https://urban-media.ru/blog/gorod/konets-epokhi-kazan-otkazalas-ot-idei-bolshogo-koltsa-vnutri-goroda/","ferry":"https://xn----utbjjici.xn--p1ai/regulyarnye-reysy/","city":"https://base.garant.ru/400367565/53f89421bbdaf741eb2d1ecc4ddb4c33/","openstreetmap":"https://www.openstreetmap.org/copyright"}},"appraisal":{"valuationYear":2026,"socialRate":5,"financialRate":8,"growthYears":15,"adoption":[0.3333333333333333,0.6666666666666666,1],"stages":{"ferry":{"daily":900,"minutes":15,"kilometers":0,"timePrice":300,"kmPrice":0,"fare":0,"inducedShare":10,"growth":1,"external":0,"life":25,"construction":[1],"fixedMaintenance":0.15,"maintenancePct":0,"renewalPeriod":12,"renewalPct":18,"capital":1.4,"opening":2028},"first":{"daily":12000,"minutes":23,"kilometers":10,"timePrice":600,"kmPrice":8,"fare":200,"inducedShare":15,"growth":1,"external":0,"life":50,"construction":[0.1,0.2,0.25,0.25,0.2],"fixedMaintenance":0,"maintenancePct":1.5,"renewalPeriod":15,"renewalPct":10,"capital":93.4,"opening":2036},"second":{"daily":6000,"minutes":14,"kilometers":6,"timePrice":600,"kmPrice":8,"fare":0,"inducedShare":15,"growth":1,"external":0,"life":50,"construction":[0.15,0.25,0.35,0.25],"fixedMaintenance":0,"maintenancePct":1.5,"renewalPeriod":15,"renewalPct":10,"capital":47.0,"opening":2042}}},"costs":{"ferry":[0.8,1.4,2.0],"one_bridge":[67.32,93.4,118.48],"two_bridges":[98.12,140.4,181.68]},"reported":{"tikhoretskaya_km":[6.54,6.56,6.95],"yudino_km":2.6,"hourly_vehicles":[848,1151],"public_transport_percent":[30,45]},"years":{"ferry":{"2028":{"annual":0.01360878680468502,"cumulative":0.01360878680468502,"scale":1.081277316},"2029":{"annual":0.027734707507948066,"cumulative":0.04134349431263309,"scale":1.1018215850039998},"2030":{"annual":0.04243410248716055,"cumulative":0.08377759679979363,"scale":1.12385801670408},"2031":{"annual":0.04328278453690376,"cumulative":0.1270603813366974,"scale":1.1463351770381616},"2032":{"annual":0.04414844022764183,"cumulative":0.17120882156433923,"scale":1.1692618805789248},"2033":{"annual":0.04503140903219467,"cumulative":0.2162402305965339,"scale":1.1926471181905034},"2034":{"annual":0.04593203721283857,"cumulative":0.2621722678093725,"scale":1.2165000605543135},"2035":{"annual":0.04685067795709534,"cumulative":0.3090229457664678,"scale":1.2408300617653998},"2036":{"annual":0.04778769151623725,"cumulative":0.35681063728270507,"scale":1.2656466630007077},"2037":{"annual":0.04874344534656199,"cumulative":0.40555408262926707,"scale":1.2909595962607219},"2038":{"annual":0.04971831425349323,"cumulative":0.4552723968827603,"scale":1.3167787881859363},"2039":{"annual":0.05071268053856309,"cumulative":0.5059850774213234,"scale":1.343114363949655},"2040":{"annual":0.05172693414933436,"cumulative":0.5577120115706578,"scale":1.3699766512286482},"2041":{"annual":0.05276147283232105,"cumulative":0.6104734844029788,"scale":1.3973761842532213},"2042":{"annual":0.05381670228896747,"cumulative":0.6642901866919463,"scale":1.4253237079382857},"2043":{"annual":0.05489303633474682,"cumulative":0.7191832230266931,"scale":1.4538301820970514},"2044":{"annual":0.05599089706144175,"cumulative":0.7751741200881349,"scale":1.4829067857389924},"2045":{"annual":0.05711071500267059,"cumulative":0.8322848350908055,"scale":1.5125649214537722},"2046":{"annual":0.058252929302724,"cumulative":0.8905377643935295,"scale":1.5428162198828477},"2047":{"annual":0.05941798788877848,"cumulative":0.949955752282308,"scale":1.5736725442805046},"2048":{"annual":0.06060634764655405,"cumulative":1.010562099928862,"scale":1.6051459951661147},"2049":{"annual":0.06181847459948513,"cumulative":1.0723805745283472,"scale":1.637248915069437},"2050":{"annual":0.06305484409147483,"cumulative":1.1354354186198221,"scale":1.6699938933708256}},"one_bridge":{"2028":{"annual":0.01360878680468502,"cumulative":0.01360878680468502,"scale":1.081277316},"2029":{"annual":0.027734707507948066,"cumulative":0.04134349431263309,"scale":1.1018215850039998},"2030":{"annual":0.04243410248716055,"cumulative":0.08377759679979363,"scale":1.12385801670408},"2031":{"annual":0.04328278453690376,"cumulative":0.1270603813366974,"scale":1.1463351770381616},"2032":{"annual":0.04414844022764183,"cumulative":0.17120882156433923,"scale":1.1692618805789248},"2033":{"annual":0.04503140903219467,"cumulative":0.2162402305965339,"scale":1.1926471181905034},"2034":{"annual":0.04593203721283857,"cumulative":0.2621722678093725,"scale":1.2165000605543135},"2035":{"annual":0.04685067795709534,"cumulative":0.3090229457664678,"scale":1.2408300617653998},"2036":{"annual":0.3254731128278634,"cumulative":0.6344960585943312,"scale":1.2656466630007077},"2037":{"annual":0.6152217048222792,"cumulative":1.2497177634166103,"scale":1.2909595962607219},"2038":{"annual":0.9164300512513407,"cumulative":2.166147814667951,"scale":1.3167787881859363},"2039":{"annual":0.9347586522763675,"cumulative":3.1009064669443185,"scale":1.343114363949655},"2040":{"annual":0.9534538253218949,"cumulative":4.054360292266214,"scale":1.3699766512286482},"2041":{"annual":0.9725229018283329,"cumulative":5.026883194094546,"scale":1.3973761842532213},"2042":{"annual":0.9919733598648995,"cumulative":6.018856553959446,"scale":1.4253237079382857},"2043":{"annual":1.0118128270621976,"cumulative":7.030669381021643,"scale":1.4538301820970514},"2044":{"annual":1.0320490836034415,"cumulative":8.062718464625085,"scale":1.4829067857389924},"2045":{"annual":1.0526900652755102,"cumulative":9.115408529900595,"scale":1.5125649214537722},"2046":{"annual":1.0737438665810204,"cumulative":10.189152396481616,"scale":1.5428162198828477},"2047":{"annual":1.0952187439126408,"cumulative":11.284371140394256,"scale":1.5736725442805046},"2048":{"annual":1.1171231187908937,"cumulative":12.40149425918515,"scale":1.6051459951661147},"2049":{"annual":1.1394655811667116,"cumulative":13.54095984035186,"scale":1.637248915069437},"2050":{"annual":1.1622548927900458,"cumulative":14.703214733141905,"scale":1.6699938933708256}},"two_bridges":{"2028":{"annual":0.01360878680468502,"cumulative":0.01360878680468502,"scale":1.081277316},"2029":{"annual":0.027734707507948066,"cumulative":0.04134349431263309,"scale":1.1018215850039998},"2030":{"annual":0.04243410248716055,"cumulative":0.08377759679979363,"scale":1.12385801670408},"2031":{"annual":0.04328278453690376,"cumulative":0.1270603813366974,"scale":1.1463351770381616},"2032":{"annual":0.04414844022764183,"cumulative":0.17120882156433923,"scale":1.1692618805789248},"2033":{"annual":0.04503140903219467,"cumulative":0.2162402305965339,"scale":1.1926471181905034},"2034":{"annual":0.04593203721283857,"cumulative":0.2621722678093725,"scale":1.2165000605543135},"2035":{"annual":0.04685067795709534,"cumulative":0.3090229457664678,"scale":1.2408300617653998},"2036":{"annual":0.3254731128278634,"cumulative":0.6344960585943312,"scale":1.2656466630007077},"2037":{"annual":0.6152217048222792,"cumulative":1.2497177634166103,"scale":1.2909595962607219},"2038":{"annual":0.9164300512513407,"cumulative":2.166147814667951,"scale":1.3167787881859363},"2039":{"annual":0.9347586522763675,"cumulative":3.1009064669443185,"scale":1.343114363949655},"2040":{"annual":0.9534538253218949,"cumulative":4.054360292266214,"scale":1.3699766512286482},"2041":{"annual":0.9725229018283329,"cumulative":5.026883194094546,"scale":1.3973761842532213},"2042":{"annual":1.054438522504679,"cumulative":6.081321716599225,"scale":1.4253237079382857},"2043":{"annual":1.1392417588473474,"cumulative":7.220563475446573,"scale":1.4538301820970514},"2044":{"annual":1.2270153492347207,"cumulative":8.447578824681294,"scale":1.4829067857389924},"2045":{"annual":1.251555656219415,"cumulative":9.699134480900709,"scale":1.5125649214537722},"2046":{"annual":1.2765867693438033,"cumulative":10.975721250244511,"scale":1.5428162198828477},"2047":{"annual":1.3021185047306796,"cumulative":12.27783975497519,"scale":1.5736725442805046},"2048":{"annual":1.328160874825293,"cumulative":13.606000629800484,"scale":1.6051459951661147},"2049":{"annual":1.354724092321799,"cumulative":14.960724722122283,"scale":1.637248915069437},"2050":{"annual":1.3818185741682347,"cumulative":16.34254329629052,"scale":1.6699938933708256}}}};
  const packages = {
    ferry: ["ferry"],
    one_bridge: ["first"],
    two_bridges: ["first", "second"]
  };
  const words = {
    ru: {
      heading: "Карта БКК и переправ через Волгу",
      intro: "Действующая переправа, два обсуждаемых моста и их подходы. Пунктирные коридоры мостов перенесены на карту схематически по опубликованной концепции.",
      scenario: "Сценарий", year: "Год расчёта",
      names: ["Переправа и подвоз", "Один мост", "Два моста"],
      cost: "Капитальные затраты", annual: "Прибавка к ВРП за год", cumulative: "Накопленная прибавка к ВРП",
      bn: "млрд ₽", price: "Цены 2024 года. Накопленная прибавка с 2028 года, без дисконтирования.",
      flow: "Поток на выбранном объекте", route: "Переправа или мост",
      lengths: "Опубликованные варианты длины перехода", length: "Опубликованная длина перехода", km: "км",
      potential: "Спрос при нулевой доплате в базовом году", fare: "Доплата за одну поездку, ₽",
      cars: "автомобилей в сутки", riders: "пассажирских поездок в сутки",
      noFlow: "Дополнительный поток появляется с условного запуска в",
      actual: "Расчётный поток за выбранный год",
      atStart: "При заданном тарифе до нарастания и роста потока",
      error: "Введите корректные значения спроса и тарифа.",
      hour: "В репортаже по первому мосту указаны 848 и 1 151 автомобиль в час без разбивки по направлениям и периодам. Для расчёта по годам заданы условные суточные значения.",
      method: "Поля спроса и тарифа меняют оценку потока. Вклад в ВРП Татарстана и стоимость приведены из отдельного отраслевого расчёта по сценарию.",
      time: "Годы запуска и рост потока заданы сценарно. Потоки разных мостов считаются по объектам.",
      context: "Показать М‑7 и М‑12", reset: "Вернуться к переправам",
      source: "Схема Института развития города", schedule: "Расписание переправы",
      results: "Расчёт ВРП и стоимости", lifecycle: "Калькулятор за срок службы",
      zoomIn: "Приблизить", zoomOut: "Отдалить",
      mapLink: "Открыть карту БКК с потоками и стоимостью",
      planning: "Мастер-планы и альтернативы БКК", baseline: "Базовый сценарий",
      bridgeBaseline: (fare, rate) => `Доплата ${fare} ₽ и ставка ${rate}% взяты из базового сценария.`
    },
    en: {
      heading: "Kazan Ring and Volga crossings",
      intro: "The existing ferry, two proposed bridges and their approaches. Dashed bridge corridors are approximate and follow the published concept.",
      scenario: "Option", year: "Year",
      names: ["Ferry and feeder services", "One bridge", "Two bridges"],
      cost: "Capital cost", annual: "Annual GRP gain", cumulative: "Cumulative GRP gain",
      bn: "RUB bn", price: "At 2024 prices. Cumulative gains from 2028, undiscounted.",
      flow: "Traffic at the selected crossing", route: "Ferry or bridge",
      lengths: "Published crossing lengths under consideration", length: "Published crossing length", km: "km",
      potential: "Base-year daily demand at no extra charge", fare: "Extra charge per trip, RUB",
      cars: "vehicles per day", riders: "passenger trips per day",
      noFlow: "Additional traffic starts with the assumed opening in",
      actual: "Estimated traffic in the selected year",
      atStart: "At the entered charge before ramp-up and growth",
      error: "Enter valid demand and fare values.",
      hour: "The forum report gives 848 and 1,151 vehicles per hour for the first bridge, without specifying directions or periods. Annual calculations use separate daily assumptions.",
      method: "Demand and fares affect the traffic estimate. Tatarstan GRP gains and capital costs come from the separate sectoral assessment for each option.",
      time: "Opening years and growth are assumptions. Bridge traffic refers to individual crossings.",
      context: "Show M7 and M12", reset: "Return to the crossings",
      source: "City Development Institute concept", schedule: "Ferry timetable",
      results: "GRP and cost assessment", lifecycle: "Lifecycle calculator",
      zoomIn: "Zoom in", zoomOut: "Zoom out",
      mapLink: "Open the Kazan Ring map with traffic and costs",
      planning: "Master plans and Kazan Ring alternatives", baseline: "Baseline",
      bridgeBaseline: (fare, rate) => `The baseline uses an extra charge of RUB ${fare} and a ${rate}% discount rate.`
    }
  };

  function mount() {
    const section = document.getElementById("tw-bkk-map");
    if (!section || section.dataset.mounted) return;
    section.dataset.mounted = "true";
    const host = document.getElementById("dgl-tw");
    const assessment = document.getElementById("tw-bkk-scenarios");
    const planning = section.querySelector("#tw-bkk-planning");
    function place() {
      if (assessment && assessment.nextElementSibling !== section) assessment.after(section);
      if (location.hash === "#tw-bkk-map") section.scrollIntoView({block:"start"});
      if (location.hash === "#tw-bkk-planning") planning.scrollIntoView({block:"start"});
    }
    place();
    if (document.readyState !== "complete") window.addEventListener("load",place,{once:true});
    for (const group of assessment?.querySelectorAll("[data-bkk-language]") ?? []) {
      const languageWords = words[group.dataset.bkkLanguage];
      const link = document.createElement("a"), planningLink = document.createElement("a");
      link.href = "#tw-bkk-map";
      link.textContent = languageWords.mapLink;
      planningLink.href = "#tw-bkk-planning";
      planningLink.textContent = languageWords.planning;
      const p = document.createElement("p");
      p.append(link, " · ", planningLink);
      group.querySelector("h2")?.after(p);
    }
    const mapElement = section.querySelector("[data-bm-map]");
    const zoomIn = mapElement.querySelector('[data-bm-zoom="1"]');
    const zoomOut = mapElement.querySelector('[data-bm-zoom="-1"]');
    const assumptions = structuredClone(data.appraisal.stages);
    let scenario = "two_bridges", year = 2050, route = "first";
    let language, map, wide = false;
    const display = (value, digits=0) => new Intl.NumberFormat(language === "en" ? "en-GB" : "ru-RU",
      {maximumFractionDigits:digits}).format(value);

    function setLayers() {
      map?.styleRoutes();
    }

    function renderMetrics() {
      const w = words[language], values = data.years[scenario][year], range = data.costs[scenario];
      const metric = (label, value, foot="") =>
        `<div><dt>${label}</dt><dd><strong>${value} ${w.bn}</strong>${foot}</dd></div>`;
      section.querySelector("[data-bm-metrics]").innerHTML =
        metric(w.cost,display(range[1],1),display(range[0],1)+"–"+display(range[2],1)) +
        metric(w.annual,display(values.annual,2)) + metric(w.cumulative,display(values.cumulative,2));
    }

    function flowNumbers() {
      const w=words[language], inputs=section.querySelector("[data-bm-flow]"), out=inputs.querySelector("[data-bm-traffic]");
      if (inputs.querySelector("input:invalid")) {
        out.textContent = w.error;
        return;
      }
      const stage=assumptions[route];
      const settled=bkkLifecycle.tripBenefits(stage).daily;
      const inYear=bkkLifecycle.evaluate(stage,data.appraisal).series.find(row=>row.year===year)?.daily ?? 0;
      const unit=route==="ferry" ? w.riders : w.cars;
      const quantity = `${w.actual} — <strong>${display(inYear)} ${unit}</strong>.`;
      out.innerHTML = `<p>${quantity}${year<stage.opening ? " "+w.noFlow+" "+stage.opening+"." : ""}</p>
        <p>${w.atStart} — ${display(settled)} ${unit}.</p>`;
    }

    function renderFlow() {
      const w=words[language], stage=assumptions[route], items=packages[scenario];
      const options=items.map(key=>`<option value="${key}" ${key===route?"selected":""}>${data.map.routes[key][language]}</option>`).join("");
      const length=route==="first"
        ? w.lengths+" — "+data.reported.tikhoretskaya_km.map(n=>display(n,2)).join(" / ")+" "+w.km+"."
        : route==="second" ? w.length+" — "+display(data.reported.yudino_km,2)+" "+w.km+"." : "";
      section.querySelector("[data-bm-flow]").innerHTML =
        `<h3>${w.flow}</h3><div class="bm-controls">
        <label>${w.route}<select data-bm-route>${options}</select></label>
        <label>${w.potential}<input type="number" data-bm-input="daily" min="0" max="200000" step="1" value="${stage.daily}" required></label>
        <label>${w.fare}<input type="number" data-bm-input="fare" min="0" max="5000" step="1" value="${stage.fare}" required></label></div>
        <div data-bm-traffic aria-live="polite"></div>${length?"<p>"+length+"</p>":""}<p>${w.hour}</p><p>${w.time}</p><p>${w.method}</p>`;
      flowNumbers();
    }

    function renderPlanning(w) {
      planning.querySelector("h3").textContent = w.planning;
      section.querySelector("[data-bm-plan-link]").textContent = w.planning;
      for (const block of planning.querySelectorAll("[data-bm-plan-lang]")) {
        block.hidden = block.dataset.bmPlanLang !== language;
        if (block.hidden) continue;
        const first = data.appraisal.stages.first;
        block.querySelector("[data-bm-bridge-baseline]").textContent =
          w.bridgeBaseline(display(first.fare,2), display(data.appraisal.socialRate,2));
        block.querySelector("[data-bm-bridge-sensitivity]").innerHTML = [4500,5000,first.daily].map((daily,i) => {
          const result = bkkLifecycle.evaluate({...first,daily}, data.appraisal);
          const label = i === 2 ? "<small>" + w.baseline + "</small>" : "";
          return `<tr><th scope="row">${display(daily)}${label}</th><td>${display(result.npv,1)}</td></tr>`;
        }).join("");
      }
    }

    function translate() {
      const next=(host?.dataset.lang || new URLSearchParams(location.search).get("lang"))==="en"?"en":"ru";
      if (next===language) return;
      language=next; section.lang=next;
      const w=words[next], source=data.map.sources;
      section.querySelector("h2").textContent=w.heading;
      section.querySelector("[data-bm-intro]").textContent=w.intro;
      mapElement.setAttribute("aria-label",w.heading);
      zoomIn.setAttribute("aria-label",w.zoomIn);
      zoomOut.setAttribute("aria-label",w.zoomOut);
      const opts=Object.keys(packages).map((key,i)=>`<option value="${key}" ${key===scenario?"selected":""}>${w.names[i]}</option>`);
      const years=[2030,2036,2042,2050].map(n=>`<option value="${n}" ${n===year?"selected":""}>${n}</option>`);
      section.querySelector("[data-bm-selectors]").innerHTML=`<div class="bm-controls">
        <label>${w.scenario}<select data-bm-scenario>${opts.join("")}</select></label>
        <label>${w.year}<select data-bm-year>${years.join("")}</select></label>
        <button type="button" data-bm-context>${wide?w.reset:w.context}</button></div>`;
      section.querySelector("[data-bm-caption]").innerHTML=
        '<ul class="bm-legend">'+Object.values(data.map.routes).map(item=>
          `<li><i style="--bm-path:${item.color}" aria-hidden="true"></i>${item[next]}</li>`).join("")+
        `</ul><p>${w.price}</p>`;
      section.querySelector("[data-bm-sources]").innerHTML=`<p class="bm-links"><a href="${source.plan}">${w.source}</a>
        <a href="${source.ferry}">${w.schedule}</a><a href="#tw-bkk-scenarios">${w.results}</a>
        <a href="#tw-bkk-cba">${w.lifecycle}</a></p>`;
      renderMetrics(); renderFlow(); renderPlanning(w); setLayers();
    }

    function createMap() {
      if (map || !section.isConnected) return;
      const tileSize = 256, minZoom = 8, maxZoom = 17;
      const tileLayer = mapElement.querySelector(".bm-tiles");
      const overlay = mapElement.querySelector(".bm-overlay");
      mapElement.querySelector(".bm-credit").href = data.map.sources.openstreetmap;
      const tiles = new Map();
      let center, zoom, frame, pointer, adjusted = false;

      // Normalized Web Mercator coordinates shared by the raster and SVG layers.
      function project([latitude, longitude]) {
        const radians = latitude * Math.PI / 180;
        return [(longitude + 180) / 360, (1 - Math.asinh(Math.tan(radians)) / Math.PI) / 2];
      }

      function svg(tag, attributes = {}, parent = overlay) {
        const node = document.createElementNS(overlay.namespaceURI, tag);
        for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
        parent.append(node);
        return node;
      }

      const lineStyle = {fill:"none", "stroke-linecap":"round", "stroke-linejoin":"round"};
      const approaches = Object.entries(data.map.approaches).map(([key, points]) => ({
        points: points.map(project),
        shape: svg("polyline", {...lineStyle, stroke:data.map.routes[key].color,
          "stroke-width":2, "stroke-dasharray":"2 6", opacity:.65, "pointer-events":"none"})
      }));
      const crossings = Object.entries(data.map.routes).map(([key, item]) => {
        const group = svg("g", {class:"bm-crossing"});
        const title = svg("title", {}, group);
        const visible = svg("polyline", {...lineStyle, stroke:item.color,
          "stroke-dasharray":key === "ferry" ? "2 7" : "9 6", "pointer-events":"none"}, group);
        const hit = svg("polyline", {...lineStyle, stroke:"transparent", "stroke-width":20}, group);
        group.addEventListener("click", () => {
          if (!packages[scenario].includes(key)) {
            scenario = Object.keys(packages).find(option => packages[option].includes(key));
            section.querySelector("[data-bm-scenario]").value = scenario;
          }
          route = key;
          renderMetrics(); renderFlow(); setLayers();
        });
        return {key, item, group, title, visible, hit, points:item.coordinates.map(project)};
      });
      const pins = data.map.landmarks.map(item => {
        const marker = svg("circle", {r:4, fill:"#fff", stroke:"#405e71", "stroke-width":1});
        return {marker, item, title:svg("title", {}, marker), point:project(item.point)};
      });

      function styleRoutes() {
        const w = words[language];
        for (const {key, item, group, title, visible} of crossings) {
          const included = packages[scenario].includes(key);
          visible.setAttribute("stroke-width", key === route ? 6 : 4);
          visible.setAttribute("opacity", included ? .95 : .38);
          let label = item[language];
          if (included) {
            const daily = bkkLifecycle.evaluate(assumptions[key], data.appraisal).series
              .find(row => row.year === year)?.daily ?? 0;
            label += " · " + display(daily) + " " + (key === "ferry" ? w.riders : w.cars);
          }
          title.textContent = label;
          if (key === route && group !== overlay.lastElementChild) overlay.append(group);
        }
        for (const {item, title} of pins) title.textContent = item[language];
      }

      function drawTiles(left, top, width, height) {
        const level = Math.round(zoom);
        const count = 2 ** level;
        const size = tileSize * 2 ** (zoom - level);
        const visible = new Set();
        for (let y = Math.max(0, Math.floor(top / size)); y < Math.min(count, Math.ceil((top + height) / size)); y++) {
          for (let x = Math.max(0, Math.floor(left / size)); x < Math.min(count, Math.ceil((left + width) / size)); x++) {
            const key = level + "/" + x + "/" + y;
            visible.add(key);
            let image = tiles.get(key);
            if (!image) {
              image = document.createElement("img");
              image.alt = "";
              image.decoding = "async";
              image.addEventListener("error", () => { image.hidden = true; });
              image.src = "https://tile.openstreetmap.org/" + key + ".png";
              tiles.set(key, image);
              tileLayer.append(image);
            }
            Object.assign(image.style, {
              left:(x * size - left) + "px", top:(y * size - top) + "px",
              width:(size + .5) + "px", height:(size + .5) + "px"
            });
          }
        }
        for (const [key, image] of tiles) {
          if (visible.has(key)) continue;
          image.remove();
          tiles.delete(key);
        }
      }

      function draw() {
        frame = undefined;
        const width = mapElement.clientWidth, height = mapElement.clientHeight;
        if (!center || !width || !height) return;
        const scale = tileSize * 2 ** zoom;
        const left = center[0] * scale - width / 2, top = center[1] * scale - height / 2;
        const position = ([x, y]) => [x * scale - left, y * scale - top];
        const linePoints = points => points.map(point => position(point).join(",")).join(" ");
        overlay.setAttribute("viewBox", `0 0 ${width} ${height}`);
        drawTiles(left, top, width, height);
        for (const {shape, points} of approaches) shape.setAttribute("points", linePoints(points));
        for (const {visible, hit, points} of crossings) {
          const projected = linePoints(points);
          visible.setAttribute("points", projected);
          hit.setAttribute("points", projected);
        }
        for (const {marker, point} of pins) {
          const [x, y] = position(point);
          marker.setAttribute("cx", x);
          marker.setAttribute("cy", y);
        }
      }

      function scheduleDraw() {
        if (frame === undefined) frame = requestAnimationFrame(draw);
      }

      function setZoom(next, manual = true) {
        adjusted = manual;
        zoom = Math.min(maxZoom, Math.max(minZoom, next));
        zoomIn.disabled = zoom === maxZoom;
        zoomOut.disabled = zoom === minZoom;
        scheduleDraw();
      }

      function fitBounds() {
        if (!mapElement.clientWidth || !mapElement.clientHeight) return;
        const points = data.map.bounds.map(project);
        if (wide) points.push(...pins.map(pin => pin.point));
        const axes = [0,1].map(axis => points.map(point => point[axis]));
        const limits = axes.map(axis => [Math.min(...axis), Math.max(...axis)]);
        center = limits.map(([min, max]) => (min + max) / 2);
        const [dx, dy] = limits.map(([min, max]) => max - min);
        const width = Math.max(1, mapElement.clientWidth - 40);
        const height = Math.max(1, mapElement.clientHeight - 40);
        setZoom(Math.log2(Math.min(width / dx, height / dy) / tileSize), false);
      }

      function pan(dx, dy) {
        adjusted = true;
        const scale = tileSize * 2 ** zoom;
        center = [center[0] + dx / scale, center[1] + dy / scale]
          .map(value => Math.min(1, Math.max(0, value)));
        scheduleDraw();
      }

      overlay.addEventListener("pointerdown", event => {
        if (!event.isPrimary || event.button !== 0 || !center) return;
        pointer = {id:event.pointerId, x:event.clientX, y:event.clientY, moved:false};
      });
      overlay.addEventListener("pointermove", event => {
        if (event.pointerId !== pointer?.id) return;
        const dx = pointer.x - event.clientX, dy = pointer.y - event.clientY;
        if (!pointer.moved && Math.hypot(dx, dy) < 5) return;
        if (!pointer.moved) {
          overlay.setPointerCapture(event.pointerId);
          mapElement.dataset.dragging = "";
          pointer.moved = true;
        }
        pan(dx, dy);
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      });
      function endPan(event) {
        if (event.pointerId !== pointer?.id) return;
        pointer = undefined;
        delete mapElement.dataset.dragging;
      }
      overlay.addEventListener("pointerup", endPan);
      overlay.addEventListener("pointercancel", endPan);
      overlay.addEventListener("lostpointercapture", endPan);
      overlay.addEventListener("pointerleave", event => {
        if (!pointer?.moved) endPan(event);
      });

      zoomIn.addEventListener("click", () => setZoom(zoom + 1));
      zoomOut.addEventListener("click", () => setZoom(zoom - 1));
      mapElement.addEventListener("keydown", event => {
        if (event.target !== mapElement || !center || event.ctrlKey || event.metaKey || event.altKey) return;
        const step = {ArrowLeft:[-75,0], ArrowRight:[75,0], ArrowUp:[0,-75], ArrowDown:[0,75]}[event.key];
        if (step) pan(...step);
        else if (event.key === "+" || event.key === "-") setZoom(zoom + (event.key === "+" ? 1 : -1));
        else return;
        event.preventDefault();
      });

      map = {fitBounds, styleRoutes};
      fitBounds();
      styleRoutes();
      new ResizeObserver(() => {
        if (adjusted) scheduleDraw();
        else fitBounds();
      }).observe(mapElement);
    }

    section.addEventListener("change",event=>{
      const control=event.target;
      if (control.matches("[data-bm-scenario]")) {
        scenario=control.value;
        if (!packages[scenario].includes(route)) route=packages[scenario][0];
        renderMetrics(); renderFlow(); setLayers();
      } else if(control.matches("[data-bm-year]")) {
        year=Number(control.value);
        renderMetrics(); flowNumbers(); setLayers();
      } else if(control.matches("[data-bm-route]")) {
        route=control.value; renderFlow(); setLayers();
        section.querySelector("[data-bm-route]").focus();
      }
    });
    section.addEventListener("input",event=>{
      const control=event.target;
      if (!control.matches("[data-bm-input]")) return;
      if (control.validity.valid) {
        assumptions[route][control.dataset.bmInput]=control.valueAsNumber;
        setLayers();
      }
      flowNumbers();
    });
    section.addEventListener("click",event=>{
      const button=event.target.closest("[data-bm-context]");
      if(!button) return;
      wide=!wide;
      button.textContent=wide?words[language].reset:words[language].context;
      map?.fitBounds();
    });
    translate();
    if (host) new MutationObserver(translate).observe(host,{attributes:true,attributeFilter:["data-lang"]});
    if (location.hash==="#tw-bkk-map") section.scrollIntoView({block:"start"});
    if ("IntersectionObserver" in window) {
      const observer=new IntersectionObserver(entries=>{
        if (entries.some(e=>e.isIntersecting)) { observer.disconnect(); createMap(); }
      },{rootMargin:"500px"});
      observer.observe(mapElement);
    } else createMap();
  }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount,{once:true});
  else mount();
})();

