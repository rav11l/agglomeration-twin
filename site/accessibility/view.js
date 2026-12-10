
(() => {
  const section = document.getElementById('tw-access');
  if (!section) return;
  const host = section.closest('#dgl-tw');
  const $ = id => section.querySelector('#' + id);
  const pick = (ru, en) => host?.dataset.lang === 'en' ? en : ru;
  const format = value => typeof value === 'number' ? value.toLocaleString(pick('ru-RU', 'en-GB')) : pick('нет данных', 'no data');
  const words = {
    title:['Транспорт и потоки','Transport and flows'],
    intro:['Расчётный четверг по коридору Нурлаты — Нижние Вязовые — Зеленодольск — Казань. Расписания просмотрены 10.12.2026.','A modelled Thursday for the Nurlaty–Nizhniye Vyazovye–Zelenodolsk–Kazan corridor. Timetables checked 10 December 2026.'],
    round:['Поездка туда и обратно','Return journey'], from:['Откуда','From'], to:['Куда','To'],
    start:['Готов к выезду с','Ready to leave at'], deadline:['Нужно прибыть к','Arrive by'],
    return:['Обратно не раньше','Return no earlier than'], stay:['Минимум на месте, мин','Minimum stay, min'],
    mode:['Вид транспорта','Mode'], all:['Автобус и электричка','Bus and rail'], rail:['Электричка','Rail'], bus:['Автобус','Bus'],
    estimates:['Включить расчётные времена автобуса и прохода к платформе','Include estimated bus and platform walking times'],
    calculate:['Рассчитать','Calculate'],
    method:['Расчёт от остановки до остановки, с ожиданием и запасом 3 минуты на каждую посадку. Пять минут между автобусом и платформой в Нижних Вязовых — допущение. Подходы из жилых кварталов, городские пересадки и отмены рейсов пока вне расчёта.','Stop-to-stop calculation includes waiting and three minutes per boarding. The bus-to-platform walk in Nizhniye Vyazovye is a five-minute assumption. Walks from residential areas, city transfers and cancellations are outside the calculation.'],
    busBoard:['Отправления автобусов по данным перевозчика','Bus departures published by the operator'],
    flowTitle:['Расселение, рабочие места и поездки между зонами','Residents, jobs and trips between zones'],
    flowIntro:['Исходный срез ИПП РТ за 2022 год охватывает шесть муниципалитетов. Загрузите свой срез, чтобы посмотреть направленные потоки и рассчитать доступность рабочих мест за 45 и 60 минут по расписанию выше.','The 2022 IPP RT baseline covers six municipalities. Load a dataset to view directional flows and calculate access to jobs within 45 and 60 minutes using the timetable above.'],
    load:['Загрузить данные по зонам (JSON)','Load zone data (JSON)'],
    schemaTitle:['Формат файла и коды остановок','File format and stop IDs'],
    schemaText:['Значение null означает пропуск. Для каждой пары требуется одна запись или пропуск. Коды остановок указаны ниже. walk_minutes — путь от остановки до рабочих мест зоны. Файл обрабатывается на устройстве.','Use null for missing values. Enter a single row per directed pair or omit it. Stop IDs appear below. walk_minutes is the walk from the stop to the zone’s jobs. The file stays on your device.']
  };
  const data = JSON.parse($('ta-data').textContent);
  const {prepare, parseZones, parseTime, clock, earliest, roundTrip, jobAccess} = TwinAccess;
  const network = prepare(data.transport);
  const baseline = parseZones(data.baseline, network.nodes);
  let active = baseline;
  let uploadSequence = 0;
  let importStatus = '';
  const stop = id => {
    const item = network.stops.get(id);
    return item ? pick(item.ru, item.en) : pick('конечная в Зеленодольске уточняется','Zelenodolsk terminus unspecified');
  };
  const basenames = id => {
    const item = baseline.zones.get(id);
    return item ? pick(item.name,item.en) : id;
  };
  const name = id => active === baseline ? basenames(id) : active.zones.get(id)?.name;
  const add = (parent, tag, value) => {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = value;
    parent.append(el);
    return el;
  };
  const link = (parent, url, label) => {
    const a = add(parent, 'a', label);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  };
  function fill(select, ids, label, initial) {
    const selection = ids.includes(select.value) ? select.value : initial;
    select.replaceChildren();
    for (const id of ids) {
      const option = add(select,'option',label(id));
      option.value = id;
    }
    if (ids.includes(selection)) select.value = selection;
  }
  function options() {
    return {allowEstimates:$('ta-estimates').checked,mode:$('ta-mode').value};
  }
  function path(container, label, result, ready) {
    add(container,'p',label + ' · ' + clock(result.arrival) + ' · ' + (result.arrival-ready) + ' ' + pick('мин','min'));
    const list = add(container,'ol');
    for (const leg of result.path) {
      const mode = leg.mode === 'walk' ? pick('Пешком','Walk') : pick(...words[leg.mode]) + ' ' + leg.route;
      const desc = clock(leg.departAt) + '–' + clock(leg.arriveAt) + ' · ' + stop(leg.from) + ' → ' + stop(leg.to);
      const item = add(list,'li',mode + ' · ' + desc + (leg.estimated ? pick(' (оценка) ',' (estimate) ') : ' '));
      link(item,leg.source,pick('источник','source'));
    }
  }
  function trip() {
    const out = $('ta-trip-result');
    out.replaceChildren();
    const start = parseTime($('ta-start').value), deadline = parseTime($('ta-deadline').value);
    const back = parseTime($('ta-return').value), stay = $('ta-stay').valueAsNumber;
    const from = $('ta-from').value, to = $('ta-to').value;
    if (!$('ta-trip').checkValidity() || from === to || start > deadline) {
      add(out,'p',pick('Выберите разные остановки и проверьте окно поездки.','Choose different stops and check the journey times.'));
      return;
    }
    const result = roundTrip(network,from,to,start,deadline,back,stay,options());
    const labels = {
      'outward-missing': ['В загруженном расписании путь туда не найден','No outward journey in the loaded timetable'],
      late: ['Самый ранний вариант прибывает после заданного времени','The earliest option arrives after the deadline'],
      'return-missing': ['В загруженном расписании нет подходящего возврата в тот же день','No matching same-day return in the loaded timetable'],
      'round-trip': ['Поездка туда и обратно складывается','A return journey is available']
    };
    add(out,'strong',pick(...labels[result.status]));
    if (result.outward) path(out,pick('Туда, прибытие','Outward arrival'),result.outward,start);
    if (result.back) path(out,pick('Обратно, прибытие','Return arrival'),result.back,result.backStart);
  }
  function flows() {
    const out = $('ta-flow-result');
    out.replaceChildren();
    const from = $('ta-flow-from').value, to = $('ta-flow-to').value;
    const zone = active.zones.get(to);
    add(out,'p',active.period + ' · ' + active.geography + ' · ' + active.definition);
    add(out,'strong',name(from) + ' → ' + name(to) + ' · ' + format(active.flows.get(from)?.get(to)));
    add(out,'p',active.unit + ' · ' + pick('В обратную сторону','Reverse direction') + ' · ' +
      format(active.flows.get(to)?.get(from)));
    add(out,'p',name(to) + ' · ' + pick('жители','residents') + ' ' + format(zone.residents) + ' · ' +
      pick('рабочие места','jobs') + ' ' + format(zone.jobs));
    if (active === baseline) {
      add(out,'p',pick('Росстат, 2024. Жители на 1 января. Работники организаций без МСП',
        'Rosstat, 2024. Residents on 1 January. Employees of organisations excluding SMEs') + ' · ' + format(zone.employees));
    }
    link(add(out,'p'),active.source,pick('Источник набора','Dataset source'));
    const start = parseTime($('ta-start').value), origin = $('ta-from').value;
    if (active === baseline || !Number.isFinite(start) || ![...active.zones.values()].some(row => row.stop !== null)) {
      add(out,'p',pick('Для порогов 45 и 60 минут нужны рабочие места по зонам и привязки зон к сети.',
        'The 45- and 60-minute thresholds require zonal jobs and links to the network.'));
      return;
    }
    const arrivals = earliest(network,origin,start,options());
    for (const horizon of [45,60]) {
      const result = jobAccess(active,origin,arrivals,start,horizon);
      const count = result.reached === result.unknownJobs && result.reached > 0 ? null : result.jobs;
      add(out,'p',horizon + ' ' + pick('мин от','min from') + ' ' + stop(origin) + ' · ' + format(count) + ' ' +
        pick('рабочих мест в зонах с данными','jobs in zones with data') + ' · ' +
        pick('доступно зон','zones reached') + ' ' + result.reached + ' · ' +
        pick('без числа мест','with unknown jobs') + ' ' + result.unknownJobs + ' · ' +
        pick('вне сети зон','unlinked zones') + ' ' + result.unmapped);
    }
  }
  function board() {
    const container = $('ta-board');
    container.replaceChildren();
    const table = add(container,'table'), head = add(add(table,'thead'),'tr');
    for (const label of [pick('Маршрут','Route'),pick('Направление','Direction'),pick('Отправления','Departures')]) add(head,'th',label).scope='col';
    const tbody = add(table,'tbody');
    for (const row of data.transport.boards) {
      const tr = add(tbody,'tr');
      add(tr,'td',row.route);
      add(tr,'td',stop(row.from) + ' → ' + stop(row.to));
      add(tr,'td',row.departures.join(', '));
    }
  }
  function render() {
    for (const element of section.querySelectorAll('[data-a]')) element.textContent = pick(...words[element.dataset.a]);
    const ids = [...network.stops.keys()];
    if (data.transport.service_date) {
      section.querySelector('[data-a="intro"]').textContent =
        pick('Сервисная дата GTFS','GTFS service date') + ' · ' + data.transport.service_date + ' · ' + data.transport.timezone;
      section.querySelector('[data-a="method"]').textContent =
        pick('Расчёт включает ожидание, загруженные пешеходные связи и 3 минуты на посадку.',
             'The calculation includes waiting, the supplied walking links and three minutes per boarding.');
    }
    section.querySelector('summary[data-a="busBoard"]').parentElement.hidden = !data.transport.boards.length;
    fill($('ta-from'),ids,stop,ids.includes('nurlaty') ? 'nurlaty' : ids[0]);
    fill($('ta-to'),ids,stop,ids.includes('kazan-pass') ? 'kazan-pass' : ids[1]);
    const zones = [...active.zones.keys()];
    fill($('ta-flow-from'),zones,name,zones.includes('зеленодольский') ? 'зеленодольский' : zones[0]);
    fill($('ta-flow-to'),zones,name,zones.includes('казань') ? 'казань' : (zones[1] || zones[0]));
    $('ta-import-status').textContent = importStatus === 'ok' ? pick('Файл загружен','File loaded') :
      importStatus === 'error' ? pick('Файл не прошёл проверку формата. Показан предыдущий набор.','Invalid dataset format. The previous dataset is still shown.') : '';
    const sources = $('ta-sources');
    sources.replaceChildren();
    if (data.transport.service_date) link(sources,data.transport.sources[0],pick('Источник GTFS','GTFS source'));
    else {
      link(sources,data.transport.sources[0],pick('Расписание ЗПАТП','Bus operator timetable'));
      sources.append(' · ');
      link(sources,'https://sodruzhestvoppk.ru/passazhiram/raspisanie-elektrichek',pick('Расписание ППК «Содружество»','Sodruzhestvo rail timetable'));
    }
    $('ta-schema').textContent = JSON.stringify(data.sample,null,2) + '\n\n' + ids.map(id => id + ' · ' + stop(id)).join('\n');
    trip();
    flows();
    board();
  }
  $('ta-trip').addEventListener('submit',event => {event.preventDefault(); trip(); flows();});
  $('ta-trip').addEventListener('change',() => {trip(); flows();});
  $('ta-flow-from').addEventListener('change',flows);
  $('ta-flow-to').addEventListener('change',flows);
  $('ta-file').addEventListener('change',async event => {
    const sequence = ++uploadSequence;
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 12_000_000) throw new Error('size');
      const uploaded = parseZones(JSON.parse((await file.text()).replace(/^\uFEFF/,'')),network.nodes);
      if (sequence !== uploadSequence) return;
      active = uploaded;
      importStatus = 'ok';
    } catch {
      if (sequence !== uploadSequence) return;
      importStatus = 'error';
    }
    render();
  });
  if (host) new MutationObserver(render).observe(host,{attributes:true,attributeFilter:['data-lang']});
  render();
})();
