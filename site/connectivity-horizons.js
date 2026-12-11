(() => {
  "use strict";
  const data = {"paths":{"central":{"2030":{"year":2030,"real_scale":1.12385801670408,"adoption":[1,1,0],"total":9.562855332915003,"cumulative_total":22.987275171665924,"manufacturing":1.8133074677024976,"cumulative_manufacturing":4.379728438354709,"tourism_gva":0.5671324709693799,"cumulative_tourism_gva":1.259673017167513},"2050":{"year":2050,"real_scale":1.6699938933708256,"adoption":[1,1,1],"total":25.256680118957146,"cumulative_total":362.76408202026096,"manufacturing":4.638106625762888,"cumulative_manufacturing":67.40270795174148,"tourism_gva":2.2472773824312524,"cumulative_tourism_gva":28.38279717022581}},"low":{"2030":{"year":2030,"real_scale":1.1128398008540399,"adoption":[1,1,0],"total":9.469101849258973,"cumulative_total":22.893521688009894,"manufacturing":1.7955299435093357,"cumulative_manufacturing":4.361950914161547,"tourism_gva":0.5615723487049742,"cumulative_tourism_gva":1.2541128949031073},"2050":{"year":2050,"real_scale":1.3578760410597788,"adoption":[1,1,1],"total":20.53626719617434,"cumulative_total":322.13228656747674,"manufacturing":3.771255624349497,"cumulative_manufacturing":59.89125347486092,"tourism_gva":1.827266630933323,"cumulative_tourism_gva":25.01493183832294}},"high":{"2030":{"year":2030,"real_scale":1.13487623255412,"adoption":[1,1,0],"total":9.656608816571032,"cumulative_total":23.08102865532195,"manufacturing":1.8310849918956593,"cumulative_manufacturing":4.3975059625478705,"tourism_gva":0.5726925932337856,"cumulative_tourism_gva":1.2652331394319187},"2050":{"year":2050,"real_scale":2.0497127135752953,"adoption":[1,1,1],"total":30.99947763164393,"cumulative_total":409.57157201299674,"manufacturing":5.692707114368475,"cumulative_manufacturing":76.05336124341113,"tourism_gva":2.758257404404003,"cumulative_tourism_gva":32.27485170995689}}},"tag":[{"id":"connections","total":2.505429122210392,"manufacturing":0.35741600688723774,"tourism_gva":0.08650800000000002},{"id":"corridors","total":9.231796611786596,"manufacturing":1.2289774772162598,"tourism_gva":0.50463},{"id":"network","total":17.09257984744161,"manufacturing":2.181513979755948,"tourism_gva":1.34568}],"cpi":{"count":31,"price_factor":[1.1920399399024126,1.2363985283546224],"corridors_at_full_effect":[10.143012130459347,10.520457286196034],"phased_2027":[1.6037482711911513,1.663427487601077]},"sources":{"regional_growth":"https://rt.rbc.ru/tatarstan/freenews/6accb1105bf075ae826186c2","tag":"https://www.gov.uk/government/publications/tag-unit-a2-4-productivity-impacts","m12":"https://rt.rbc.ru/tatarstan/freenews/64a542fd9a7947a38fbe2e68","elizabeth_line":"https://content.tfl.gov.uk/elizabeth-line-post-opening-evaluation-full-report.pdf#page=77","great_belt":"https://doi.org/10.1016/j.regsciurbeco.2025.104133","del_macro":"https://digitaleconomylab.ru/wp-2026-12"}};
  const words = {
    ru: {
      heading: "Транспортная связность к 2030 и 2050 годам",
      intro: "Сценарий предполагает запуск опорных коридоров к 2030 году и расширение сети в 2031–2050 годах.",
      unit: "Млрд ₽ в ценах 2024 года. Накопленная прибавка — сумма годовых эффектов с 2027 года.",
      year: "Год", annual: "За год", cumulative: "Накоплено",
      manufacturing: "Обрабатывающие производства за год", tourism: "Новый туристический спрос за год",
      basis: "До 2029 года использован опубликованный региональный прогноз и оценка 2025 года. С 2030 года расчёт предполагает базовый реальный рост ВРП на 2% в год.",
      sensitivity: "Чувствительность и публичные аналоги",
      growth: "При росте ВРП на 1–3% в год после 2029 года эффект за 2050 год составляет",
      accumulation: "накопленная прибавка",
      bill: "млрд ₽",
      tag: "Проверка с британской функцией транспортной доступности даёт для опорных коридоров",
      tagNote: "млрд ₽ за полный год на базе 2024 года. Автомобильное время здесь используется как приближение стоимости поездки.",
      annualPrice: "Пересчёт в цены 2027 года",
      full: "При полном эффекте опорных коридоров",
      inYear: "За сам 2027 год по графику запуска",
      cpi: "Диапазоны охватывают 31 траекторию ИПЦ DEL Macro.",
      method: "Методика и данные", budget: "Региональный прогноз", uk: "UK TAG",
      london: "Elizabeth line", m12: "Оценка М‑12",
    },
    en: {
      heading: "Transport connectivity in 2030 and 2050",
      intro: "This scenario assumes main corridors are in place by 2030, followed by network expansion in 2031–2050.",
      unit: "RUB billion at 2024 prices. Cumulative gains sum the annual effects from 2027.",
      year: "Year", annual: "Annual gain", cumulative: "Cumulative gain",
      manufacturing: "Annual manufacturing gain", tourism: "Annual gain from new tourist demand",
      basis: "The baseline through 2029 uses the published regional outlook and the 2025 estimate. From 2030 it assumes real GRP growth of 2% per year.",
      sensitivity: "Sensitivity and public comparators",
      growth: "With annual GRP growth of 1–3% after 2029, the 2050 annual gain is",
      accumulation: "cumulative gain",
      bill: "billion RUB",
      tag: "The UK-style accessibility check gives",
      tagNote: "billion RUB for one full year of the main-corridors scenario on the 2024 base. Driving time proxies for travel cost in this check.",
      annualPrice: "2027 purchasing-price comparison",
      full: "Full main-corridors effect",
      inYear: "Effect in 2027 under the rollout",
      cpi: "Ranges span 31 DEL Macro consumer-price paths.",
      method: "Method and data", budget: "Regional outlook", uk: "UK TAG",
      london: "Elizabeth line", m12: "M‑12 appraisal",
    },
  };

  function mount() {
    if (document.getElementById("tw-connectivity-horizons")) return;
    const fallback = document.getElementById("cf-horizons-fallback");
    const preceding = document.getElementById("tw-connectivity-forecast");
    const host = document.getElementById("dgl-tw");
    const section = document.createElement("section");
    section.id = "tw-connectivity-horizons";
    section.setAttribute("aria-labelledby", "ch-title");
    const method = "https://github.com/rav11l/agglomeration-twin/blob/main/CONNECTIVITY_HORIZONS.md";
    const css = `<style>
      #tw-connectivity-horizons{--ch-ink:#15181c;--ch-blue:#1d3c5c;--ch-line:#dfd9d0;--ch-paper:#fbfaf7;max-width:1080px;margin:30px auto;padding:22px 18px;color:var(--ch-ink);background:var(--ch-paper);font:15px/1.55 Inter,system-ui,sans-serif;scroll-margin-top:90px}
      #tw-connectivity-horizons h2{margin:0 0 12px;color:var(--ch-blue);font:600 clamp(25px,4vw,38px)/1.15 "Source Serif 4",Georgia,serif}
      #tw-connectivity-horizons p{margin:8px 0}#tw-connectivity-horizons .ch-scroll{overflow-x:auto;margin:12px 0}
      #tw-connectivity-horizons table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
      #tw-connectivity-horizons td,#tw-connectivity-horizons th{text-align:left;padding:9px 8px;border-bottom:1px solid var(--ch-line)}
      #tw-connectivity-horizons th{color:var(--ch-blue)}#tw-connectivity-horizons td{white-space:nowrap}
      #tw-connectivity-horizons details{border-top:1px solid var(--ch-line);padding:10px 0;margin-top:8px}
      #tw-connectivity-horizons summary{color:var(--ch-blue);font-weight:600;cursor:pointer}
      #tw-connectivity-horizons a{color:var(--ch-blue);text-decoration:underline;text-underline-offset:.14em}
      #tw-connectivity-horizons .ch-links{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:.87em}
    </style>`;

    function render() {
      const language = (host?.dataset.lang || new URLSearchParams(location.search).get("lang")) === "en" ? "en" : "ru";
      const copy = words[language];
      const open = new Set([...section.querySelectorAll("details[open]")].map(node => node.dataset.key));
      const format = new Intl.NumberFormat(language === "ru" ? "ru-RU" : "en-GB", {
        minimumFractionDigits: 2, maximumFractionDigits: 2
      });
      const number = n => format.format(n);
      const range = (a, b) => `${number(a)}–${number(b)}`;
      const paths = data.paths;
      const rows = [2030, 2050].map(year => {
        const row = paths.central[year];
        return `<tr><th scope="row">${year}</th><td><strong>${number(row.total)}</strong></td><td><strong>${number(row.cumulative_total)}</strong></td><td>${number(row.manufacturing)}</td><td>${number(row.tourism_gva)}</td></tr>`;
      }).join("");
      section.lang = language;
      section.innerHTML = `${css}
        <h2 id="ch-title">${copy.heading}</h2><p>${copy.intro}</p><p id="ch-unit">${copy.unit}</p>
        <div class="ch-scroll" role="region" aria-labelledby="ch-title" tabindex="0">
          <table aria-describedby="ch-unit">
            <thead><tr>${[copy.year,copy.annual,copy.cumulative,copy.manufacturing,copy.tourism].map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <p>${copy.basis}</p>
        <details data-key="sensitivity"${open.has("sensitivity") ? " open" : ""}>
          <summary>${copy.sensitivity}</summary>
          <p>${copy.growth} ${range(paths.low[2050].total,paths.high[2050].total)} ${copy.bill}, ${copy.accumulation} — ${range(paths.low[2050].cumulative_total,paths.high[2050].cumulative_total)} ${copy.bill}.</p>
          <p>${copy.tag} ${number(data.tag[1].total)} ${copy.tagNote}</p>
          <p class="ch-links"><a href="${data.sources.tag}">${copy.uk}</a><a href="${data.sources.elizabeth_line}">${copy.london}</a><a href="${data.sources.m12}">${copy.m12}</a></p>
        </details>
        <details data-key="prices"${open.has("prices") ? " open" : ""}>
          <summary>${copy.annualPrice}</summary>
          <p>${copy.full} — ${range(...data.cpi.corridors_at_full_effect)} ${copy.bill}.</p>
          <p>${copy.inYear} — ${range(...data.cpi.phased_2027)} ${copy.bill}. ${copy.cpi}</p>
        </details>
        <p class="ch-links"><a href="${method}">${copy.method}</a><a href="${data.sources.regional_growth}">${copy.budget}</a><a href="${data.sources.del_macro}">DEL Macro</a></p>`;
    }
    render();
    if (preceding) {
      preceding.after(section);
      fallback?.remove();
    } else if (fallback) {
      fallback.replaceWith(section);
    } else {
      document.body.append(section);
    }
    if (host) new MutationObserver(render).observe(host,{attributes:true,attributeFilter:["data-lang"]});
    if (location.hash === "#tw-connectivity-horizons") {
      requestAnimationFrame(() => section.scrollIntoView({block:"start"}));
    }
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount,{once:true});
  else mount();
})();
