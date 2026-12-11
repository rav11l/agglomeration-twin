(() => {
  'use strict';
  const data = __CONNECTIVITY_FORECAST_DATA__;
  const id = 'tw-connectivity-forecast';
  const words = {
    ru: {
      title:'Сколько транспортная связность даст выпуску Татарстана', menu:'Связность и выпуск',
      intro:'Три сценария для Казанской, Камской и Альметьевской агломераций. На карте двойника 45 муниципалитетов, а в расчёте учитывается время поездки между их центрами.',
      period:'Годовой прирост добавленной стоимости при полном действии сценария',
      real:'Цены 2024 года', nominal:'Рубли 2027 года по ИПЦ', model:'Модель инфляции', baseline:'В ценах 2024 года',
      billion:'млрд ₽ в год', scenario:'Сценарий', sector:'Отрасль или канал', transport:'Изменение времени в пути',
      delta:'Годовой прирост ВДС', percent:'от ВРП 2024 года', accessibility:'Взвешенная доступность рабочих мест', pairs:'пар муниципалитетов',
      tour:'Туризм — ВДС от нового спроса', territory:'Производительность в трёх агломерациях', volume:'Новые туристские расходы в Татарстане',
      lowHigh:'Чувствительность к коэффициентам', nominalRange:'Диапазон по 31 траектории ИПЦ',
      priceLevels:'Средний уровень цен 2027 к 2024', noEstimate:'Нет оценки', method:'Как рассчитано', sources:'Данные и источники',
      release:'Код и данные выпуска 0.4.0', accounts:'Татарстанстат, ВРП и ВДС 2024', tourism:'Госпрограмма туризма Татарстана',
      elasticities:'Эластичности DfT TAG', macro:'DEL Macro, модели инфляции', cpi:'Росстат, ИПЦ 2025',
      cuts:['ядро и первый пояс','остальные связи первого пояса','подъезды из второго пояса'],
      regions:['Казанская','Камская','Альметьевская'],
      levels:'Время взято из дорожной матрицы OSRM. В сценарии сокращаются времена по заданным парам, доступность мест рассчитывается по всем 45 МО. Чем дольше поездка, тем меньше вес рабочих мест. Исходная занятость — работники организаций без субъектов малого предпринимательства за 2024 год.',
      product:'Для каждого МО изменение доступности переводится в прирост производительности по отраслевым эластичностям. География отраслевой ВДС приближена общей численностью работников. Коэффициенты взяты из международной практики или заданы как допущения. Местная причинная калибровка ещё нужна.',
      visitor:'Туристский эффект зависит от новых расходов, которые остаются в Татарстане после вытеснения. В итог входит местная добавленная стоимость этих расходов. Отраслевые строки оценивают производительность при исходном спросе.',
      prices:'Прогнозы DEL Macro дают ИПЦ на конец квартала. Из траекторий восстановлен среднегодовой уровень цен. Общий ИПЦ России используется как единая денежная шкала для трёх транспортных сценариев. Для отраслевых номинальных прогнозов нужны дефляторы выпуска.',
      limits:'Эффект сравнивается с сохранением исходной связности при прочих равных. В расчёт не входят стоимость проектов, экономия на грузовых перевозках и эффект строительных работ. Чувствительность показывает изменение результата при варьировании допущений.',
      groups:{'Основная':'Основные модели','Ориентир':'Наивный ориентир','VARX':'Нефтяные сценарии VARX','Остаток КПМ':'Затухающий остаток КПМ','Диагностика КПМ':'Параметры КПМ','Разовый шок ставки':'Разовый шок ставки'},
    },
    en: {
      title:'How better transport connections could lift Tatarstan’s output', menu:'Connectivity and output',
      intro:'Three scenarios for the Kazan, Kama and Almetyevsk agglomerations. The calculation uses travel times between the centres of 45 municipalities.',
      period:'Annual gross value added once each scenario is fully in effect',
      real:'2024 prices', nominal:'2027 rubles using CPI', model:'Inflation model', baseline:'At 2024 prices',
      billion:'bn RUB per year', scenario:'Scenario', sector:'Industry or channel', transport:'Change in travel time',
      delta:'Annual GVA gain', percent:'of 2024 GRP', accessibility:'Weighted access to jobs', pairs:'municipality pairs',
      tour:'Tourism — GVA from additional demand', territory:'Productivity in the three agglomerations', volume:'Additional tourism spending in Tatarstan',
      lowHigh:'Sensitivity to coefficients', nominalRange:'Range across 31 CPI paths', priceLevels:'Average 2027 price level relative to 2024',
      noEstimate:'No estimate', method:'Method', sources:'Data and sources', release:'Version 0.4.0 code and data',
      accounts:'Tatarstanstat, 2024 GRP and GVA', tourism:'Tatarstan tourism programme', elasticities:'DfT TAG elasticities',
      macro:'DEL Macro inflation models', cpi:'Rosstat, 2025 CPI',
      cuts:['core to first belt','other first-belt connections','connections from the second belt'],
      regions:['Kazan','Kama','Almetyevsk'],
      levels:'Baseline driving times come from the OSRM matrix. Each scenario applies cuts to selected pairs and calculates job accessibility across all 45 municipalities. Jobs carry less weight as travel time rises. Employment covers organisations excluding small businesses in 2024.',
      product:'Sector elasticities convert changes in municipal accessibility into productivity gains. Total employment is a proxy for the distribution of sector GVA. The elasticities combine international evidence and assumptions. Local causal calibration is still needed.',
      visitor:'Tourism gains depend on the extra spending retained in Tatarstan after displacement. The total includes local value added from that spending. The industry rows estimate productivity at baseline demand.',
      prices:'DEL Macro publishes quarter-end CPI inflation paths. These are converted to an average annual price level. Russian CPI gives the scenarios a common price scale. Nominal GVA projections by industry would require sector output deflators.',
      limits:'The reference case retains baseline connectivity. Project costs, freight savings and the construction of transport infrastructure sit outside the estimate. Sensitivity shows how results change when the coefficients vary.',
      groups:{'Основная':'Core models','Ориентир':'Naive benchmark','VARX':'Oil VARX scenarios','Остаток КПМ':'QPM residual persistence','Диагностика КПМ':'QPM parameters','Разовый шок ставки':'One-off policy-rate shock'},
    },
  };
  const style = `
    #${id}{--cf-ink:#193048;--cf-muted:#4f6171;--cf-line:#cbd6de;--cf-blue:#234d6c;--cf-wash:#eff5f7;--cf-paper:#fbfaf7;max-width:1080px;margin:38px auto;padding:0 18px;color:var(--cf-ink);font:15px/1.55 Inter,system-ui,sans-serif;scroll-margin-top:90px}
    #${id} *{box-sizing:border-box}#${id} h2{font:650 clamp(27px,4.5vw,43px)/1.12 Georgia,serif;margin:0 0 12px;color:var(--cf-ink);letter-spacing:-.02em}
    #${id} p{margin:0 0 11px}#${id} .cf-sub{color:var(--cf-muted)}
    #${id} .cf-controls{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:end;margin:18px 0 12px}#${id} label{min-width:0;display:grid;gap:4px;font-weight:650}
    #${id} select{font:inherit;color:var(--cf-ink);background:#fff;border:1px solid var(--cf-line);border-radius:4px;padding:8px 10px;min-height:42px;max-width:100%}
    #${id} select:focus-visible,#${id} a:focus-visible,#${id} summary:focus-visible,#${id} button:focus-visible{outline:3px solid #a4542c;outline-offset:2px}
    #${id} a{color:#235878;text-decoration:underline;text-underline-offset:3px}#${id} .cf-cases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:15px 0}
    #${id} .cf-case{min-width:0;cursor:pointer;background:var(--cf-paper);display:grid;gap:4px;text-align:left;border:1px solid var(--cf-line);border-left:3px solid #5685a0;border-radius:4px;padding:11px 12px;font:inherit;color:var(--cf-ink)}
    #${id} .cf-case[aria-pressed=true]{background:var(--cf-wash);border-color:#7297aa;border-left-color:#9e422b}#${id} .cf-case strong{font-size:clamp(21px,3vw,30px);font-variant-numeric:tabular-nums}
    #${id} .cf-case span,#${id} small{color:var(--cf-muted);font-size:13px}#${id} .cf-breakdown{margin:14px 0;padding:11px 13px;background:var(--cf-wash);border-left:3px solid #5685a0}#${id} .cf-breakdown p:last-child{margin-bottom:0}
    #${id} table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}#${id} th,#${id} td{text-align:left;border-bottom:1px solid var(--cf-line);padding:7px 8px;vertical-align:top}
    #${id} th:last-child,#${id} td:last-child{text-align:right;white-space:nowrap}#${id} thead{background:var(--cf-wash)}#${id} tbody tr:nth-child(even){background:#fbfaf7}#${id} tbody th{font-weight:500}
    #${id} details{margin-top:15px;border-top:1px solid var(--cf-line);padding-top:10px}#${id} summary{cursor:pointer;font-weight:650}#${id} details[open] summary{margin-bottom:12px}
    #${id} ul{padding-left:21px}#${id} [hidden]{display:none!important}
    @media(max-width:560px){#${id}{padding:0 12px}#${id} .cf-cases{grid-template-columns:1fr}#${id} .cf-case{grid-template-columns:1fr auto;align-items:baseline}#${id} .cf-case span{grid-column:1/-1}#${id} .cf-controls label{width:100%}}
  `;

  function create(tag, content, css) {
    const node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    if (css) node.className = css;
    return node;
  }

  function link(text, url) {
    const anchor = create('a',text);
    anchor.href = url;
    return anchor;
  }

  function mount() {
    const fallback = document.getElementById('cf-publication-fallback');
    if (document.getElementById(id)) return;
    const host = document.getElementById('dgl-tw');
    const section = create('section');
    section.id = id;
    section.setAttribute('aria-labelledby',`${id}-heading`);
    const heading = create('h2');
    heading.id = `${id}-heading`;
    const intro = create('p',undefined,'cf-sub');
    const period = create('p');
    const controls = create('div',undefined,'cf-controls');
    const basisLabel = create('label');
    const basisText = create('span');
    const basis = create('select');
    basisLabel.append(basisText,basis);
    const modelLabel = create('label');
    const modelText = create('span');
    const model = create('select');
    modelLabel.append(modelText,model);
    controls.append(basisLabel,modelLabel);
    const cases = create('div',undefined,'cf-cases');
    const detail = create('div');
    detail.setAttribute('aria-live','polite');
    const method = create('details');
    const sources = create('details');
    section.append(create('style',style),heading,intro,period,controls,cases,detail,method,sources);
    const after = host?.querySelector('#tw-access, #tw-aggtr');
    if (after) { after.after(section); fallback?.remove(); }
    else if (fallback) fallback.replaceWith(section);
    else document.body.append(section);

    const nav = host?.querySelector('#tw-nav');
    let menu;
    if (nav && !nav.querySelector(`a[href="#${id}"]`)) {
      const neighbor = nav.querySelector('a[data-t="tw-access"],a[data-t="tw-aggtr"]');
      menu = link('',`#${id}`);
      if (neighbor) neighbor.after(menu);
      else (nav.querySelector('.g:last-child') || nav).append(menu);
      menu.addEventListener('click', () => {
        const wrapper = nav.closest('details');
        if (wrapper && matchMedia('(max-width:1199px)').matches) wrapper.open = false;
      });
    }

    const lang = () => (host?.dataset.lang || new URLSearchParams(location.search).get('lang')) === 'en' ? 'en' : 'ru';
    let chosen = 1;
    let priceBasis = 'real';
    let chosenModel = 1;
    const percentOptions = {style:'percent',minimumFractionDigits:2,maximumFractionDigits:2};
    const priceRange = data.models.map(m=>m.prices[1]);

    function redraw() {
      const language = lang(), copy = words[language];
      const fmt = new Intl.NumberFormat(language==='ru'?'ru-RU':'en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
      const pct = new Intl.NumberFormat(language==='ru'?'ru-RU':'en-GB',percentOptions);
      const cut = new Intl.NumberFormat(language==='ru'?'ru-RU':'en-GB',{style:'percent',maximumFractionDigits:0});
      const factor = priceBasis==='real' ? 1 : data.models[chosenModel].prices[1];
      cases.replaceChildren(...data.cases.map((item,index)=>{
        const button = create('button',undefined,'cf-case');
        button.type = 'button';
        button.setAttribute('aria-pressed',String(index===chosen));
        button.append(create('b',item[language]),create('strong',fmt.format(item.total*factor)),create('span',copy.billion));
        button.addEventListener('click',()=>{
          chosen=index;
          redraw();
          cases.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
        });
        return button;
      }));
      const item = data.cases[chosen];
      const terms = item.time.flatMap((value,index)=>value?[`${copy.cuts[index]} −${cut.format(value)}`]:[]);
      const summary = create('div',undefined,'cf-breakdown');
      const pairLabel = language==='ru' && new Intl.PluralRules('ru').select(item.changed_pairs)==='few' ? 'пары муниципалитетов' : copy.pairs;
      summary.append(create('p',`${copy.transport} — ${terms.join(', ')}. ${item.changed_pairs} ${pairLabel}.`),
        create('p',`${copy.accessibility} +${pct.format(item.accessibility)}. ${copy.baseline} — ${pct.format(item.grp_share)} ${copy.percent}.`),
        create('p',`${copy.lowHigh} — ${item.sensitivity.map(n=>fmt.format(n*factor)).join('–')} ${copy.billion}.`));
      if (priceBasis==='nominal') {
        summary.append(create('p',`${copy.priceLevels} — ${pct.format(factor)}. ${copy.nominalRange} — ${fmt.format(item.total*Math.min(...priceRange))}–${fmt.format(item.total*Math.max(...priceRange))} ${copy.billion}.`));
      }
      const table = create('table');
      table.setAttribute('aria-label',copy.delta);
      const header = create('thead');
      const titleRow = create('tr');
      for (const title of [copy.sector,copy.billion]) {
        const th = create('th',title);
        th.scope = 'col';
        titleRow.append(th);
      }
      header.append(titleRow);
      const body = create('tbody');
      const rows = data.sectors.map((sector,index)=>[sector[language],item.sectors[index]]);
      rows.push([copy.tour,item.tourism_gva]);
      for (const [label,value] of rows) {
        const row = create('tr');
        const name = create('th',label);
        name.scope = 'row';
        row.append(name,create('td',value===null?copy.noEstimate:fmt.format(value*factor)));
        body.append(row);
      }
      table.append(header,body);
      const regional = ['Казанская','Камская','Альметьевская'].map((key,index)=>`${copy.regions[index]} ${fmt.format(item.group_gva[key]*factor)}`).join(' · ');
      const notes = create('div',undefined,'cf-breakdown');
      notes.append(create('p',`${copy.territory} — ${regional} ${copy.billion}.`),
        create('p',`${copy.volume} — ${fmt.format(item.tourism_spending*factor)} ${copy.billion}.`));
      detail.replaceChildren(summary,table,notes);
    }

    function translate() {
      const language=lang(), copy=words[language];
      heading.textContent=copy.title;
      intro.textContent=copy.intro;
      period.textContent=copy.period;
      if(menu) menu.textContent=copy.menu;
      basisText.textContent=language==='ru'?'Цены':'Price basis';
      modelText.textContent=copy.model;
      basis.replaceChildren(...[['real',copy.real],['nominal',copy.nominal]].map(([value,label])=>{
        const option=create('option',label); option.value=value; return option;
      }));
      basis.value=priceBasis;
      model.replaceChildren();
      const groups=new Map();
      for (const [index,row] of data.models.entries()) {
        if (!groups.has(row.group)) {
          const group=create('optgroup');
          group.label=copy.groups[row.group];
          groups.set(row.group,group);
          model.append(group);
        }
        const option=create('option',row[language]);
        option.value=String(index);
        groups.get(row.group).append(option);
      }
      model.value=String(chosenModel);
      modelLabel.hidden=priceBasis==='real';
      method.replaceChildren(create('summary',copy.method),...['levels','product','visitor','prices','limits'].map(key=>create('p',copy[key])));
      const list=create('ul');
      for(const [label,url] of [['release','https://github.com/rav11l/agglomeration-twin/blob/main/CONNECTIVITY_FORECAST.md'], ...[['accounts','accounts'],['tourism','tourism'],['elasticities','elasticity'],['macro','macro'],['cpi','cpi_anchor']].map(([label,key])=>[label,data.sources[key]])]) {
        const li=create('li'); li.append(link(copy[label],url)); list.append(li);
      }
      sources.replaceChildren(create('summary',copy.sources),list);
      redraw();
    }

    basis.addEventListener('change',()=>{priceBasis=basis.value;modelLabel.hidden=priceBasis==='real';redraw();});
    model.addEventListener('change',()=>{chosenModel=Number(model.value);redraw();});
    if(host) new MutationObserver(translate).observe(host,{attributes:true,attributeFilter:['data-lang']});
    translate();
    if(location.hash===`#${id}`) requestAnimationFrame(()=>section.scrollIntoView());
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
