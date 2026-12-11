(() => {
  "use strict";
  const data = __HORIZON_DATA__;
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
