(() => {
  'use strict';

  const routeMarkup = "\n<style>\n#tw-geopark-routes{margin:18px 0 0; padding:clamp(14px,2.5vw,24px); border:1px solid var(--line,#deded7); border-radius:10px; background:var(--paper,#fbfaf7); scroll-margin-top:116px}\n#tw-geopark-routes h4,#tw-geopark-routes h5{margin:0 0 8px}\n#tw-geopark-routes p{margin:0 0 .65rem}\n#tw-geopark-routes .geo-stops{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:8px;margin:0 0 14px;padding:0;list-style:none}\n#tw-geopark-routes .geo-stops li{border-top:3px solid #557e9b;padding:8px;background:var(--card,#fff)}\n#tw-geopark-routes .geo-stops li:nth-child(n+3){border-top-style:dashed;border-top-color:#a46b3a}\n#tw-geopark-routes .geo-stops small{display:block;margin-top:4px;line-height:1.45}\n#tw-geopark-routes .geo-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px;margin:10px 0}\n#tw-geopark-routes .geo-fields label{display:grid;align-content:space-between;gap:5px;font-size:.9rem}\n#tw-geopark-routes input{box-sizing:border-box;width:100%;min-height:38px;padding:6px 8px;border:1px solid #767676;border-radius:5px;background:var(--card,#fff);color:var(--ink,#15181c);font:inherit}\n#tw-geopark-routes details{margin:12px 0}\n#tw-geopark-routes summary{cursor:pointer;font-weight:600}\n#tw-geopark-routes dl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;margin:12px 0}\n#tw-geopark-routes dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}\n#tw-geopark-routes .geo-map{margin:0 0 14px}\n#tw-geopark-routes .geo-map svg{display:block;width:100%;max-height:245px;background:var(--card,#fff);border:1px solid var(--line,#deded7);border-radius:5px;font:600 17px system-ui,sans-serif}\n#tw-geopark-routes .geo-map figcaption{margin-top:5px;font-size:.85rem;color:var(--muted,#5f6873)}\n</style>\n<h4 id=\"tw-geopark-routes-title\"><span lang=\"ru\">Геопарк · маршрут и визит-центры</span><span lang=\"en\">Geopark route and visitor centres</span></h4>\n<p><span lang=\"ru\">Работы по инфраструктуре заявлены на 2027–2028 годы. Включение в сеть геопарков ЮНЕСКО намечено на 2029 год. Границы проекта согласуются.</span><span lang=\"en\">Infrastructure works are planned for 2027–2028. The target for joining the UNESCO Global Geoparks Network is 2029. The proposed boundaries are subject to approval.</span></p>\n<h5><span lang=\"ru\">Точки маршрута</span><span lang=\"en\">Route stops</span></h5>\n<figure class=\"geo-map\">\n<svg viewBox=\"0 0 620 252\" role=\"img\" aria-labelledby=\"geo-map-title\">\n<title id=\"geo-map-title\">Шугурово · Shugurovo — Лениногорск · Leninogorsk — Карабаш · Karabash — Альметьевск · Almetyevsk</title>\n<path d=\"M36 48V18m-5 6 5-6 5 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n<text x=\"46\" y=\"24\">N</text>\n<path d=\"M120 211L334 166\" fill=\"none\" stroke=\"#416c8d\" stroke-width=\"4\"/>\n<path d=\"M334 166L465 124L335 46\" fill=\"none\" stroke=\"#9e5d31\" stroke-width=\"4\" stroke-dasharray=\"9 6\"/>\n<g fill=\"currentColor\">\n<circle cx=\"120\" cy=\"211\" r=\"5\"/><circle cx=\"334\" cy=\"166\" r=\"5\"/><circle cx=\"465\" cy=\"124\" r=\"5\"/><circle cx=\"335\" cy=\"46\" r=\"5\"/>\n<text x=\"120\" y=\"236\" text-anchor=\"middle\"><tspan lang=\"ru\">Шугурово</tspan><tspan lang=\"en\">Shugurovo</tspan></text>\n<text x=\"334\" y=\"193\" text-anchor=\"middle\"><tspan lang=\"ru\">Лениногорск</tspan><tspan lang=\"en\">Leninogorsk</tspan></text>\n<text x=\"453\" y=\"105\"><tspan lang=\"ru\">Карабаш</tspan><tspan lang=\"en\">Karabash</tspan></text>\n<text x=\"335\" y=\"27\" text-anchor=\"middle\"><tspan lang=\"ru\">Альметьевск</tspan><tspan lang=\"en\">Almetyevsk</tspan></text>\n</g>\n</svg>\n<figcaption><span lang=\"ru\">Схема маршрута. Сплошная линия — первый этап, пунктир — варианты расширения. Положение будущих визит-центров показано примерно.</span><span lang=\"en\">Route schematic. The solid line shows the first stage and dashed lines show expansion options. Proposed visitor centre locations are approximate.</span></figcaption>\n</figure>\n<ul class=\"geo-stops\"><li><a href=\"https://muzneft.tatneft.ru/kontakti/muzey-nefti-g-leninogorsk/?lang=ru\" target=\"_blank\" rel=\"noopener noreferrer\"><span lang=\"ru\">Лениногорск</span><span lang=\"en\">Leninogorsk</span></a><small><span lang=\"ru\">Музей нефти и археологические коллекции</span><span lang=\"en\">Oil Museum and archaeological collections</span></small></li><li><a href=\"https://muzneft.tatneft.ru/kontakti/muzey-nefti-s-shugurovo/?lang=ru\" target=\"_blank\" rel=\"noopener noreferrer\"><span lang=\"ru\">Шугурово</span><span lang=\"en\">Shugurovo</span></a><small><span lang=\"ru\">Музей нефти и планируемый первый визит-центр</span><span lang=\"en\">Oil Museum and proposed first visitor centre</span></small></li><li><a href=\"https://www.openstreetmap.org/?mlat=54.698611&mlon=52.666111#map=12/54.698611/52.666111\" target=\"_blank\" rel=\"noopener noreferrer\"><span lang=\"ru\">Карабашское водохранилище</span><span lang=\"en\">Karabash Reservoir</span></a><small><span lang=\"ru\">Планируемый визит-центр. Адрес уточняется</span><span lang=\"en\">Proposed visitor centre. Exact location pending</span></small></li><li><a href=\"https://www.openstreetmap.org/search?query=Almetyevsk%2C%20Tatarstan\" target=\"_blank\" rel=\"noopener noreferrer\"><span lang=\"ru\">Альметьевск</span><span lang=\"en\">Almetyevsk</span></a><small><span lang=\"ru\">Визит-центр упомянут в репортаже. Адрес уточняется</span><span lang=\"en\">Visitor centre reported in the press. Exact location pending</span></small></li></ul>\n<p><span lang=\"ru\">Первый этап для проверки — поездка между двумя действующими музеями. Второй — подключение Карабашского водохранилища. Альметьевск можно проверить следующим этапом, когда уточнится площадка.</span><span lang=\"en\">Test the trip between the two existing museums first. Then assess adding Karabash Reservoir. Almetyevsk can be assessed as a later stage once the site is confirmed.</span></p>\n<details>\n<summary><span lang=\"ru\">Что даст подключение Карабаша?</span><span lang=\"en\">What would adding Karabash contribute?</span></summary>\n<p><span lang=\"ru\">Введите прибавку к первому маршруту за год. Используйте результаты пробных поездок, опросов и смету. Оставьте неизвестные значения пустыми.</span><span lang=\"en\">Enter the annual additions compared with the first route. Use pilot trips, surveys and cost estimates. Leave unknown values blank.</span></p>\n<div class=\"geo-fields\"><label for=\"geo-trips\"><span lang=\"ru\">Дополнительные поездки в год</span><span lang=\"en\">Additional trips per year</span><input id=\"geo-trips\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label><label for=\"geo-nights\"><span lang=\"ru\">Дополнительные ночёвки в год</span><span lang=\"en\">Additional overnight stays per year</span><input id=\"geo-nights\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label><label for=\"geo-outbound\"><span lang=\"ru\">Дополнительное время в пути туда, мин</span><span lang=\"en\">Extra outbound travel time, min</span><input id=\"geo-outbound\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label><label for=\"geo-return\"><span lang=\"ru\">Дополнительное время в пути обратно, мин</span><span lang=\"en\">Extra return travel time, min</span><input id=\"geo-return\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label><label for=\"geo-investment\"><span lang=\"ru\">Разовые вложения в подключение, ₽</span><span lang=\"en\">One-off investment, RUB</span><input id=\"geo-investment\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label><label for=\"geo-operating\"><span lang=\"ru\">Годовые расходы на содержание, ₽</span><span lang=\"en\">Annual operating costs, RUB</span><input id=\"geo-operating\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label><label for=\"geo-revenue\"><span lang=\"ru\">Годовые доходы оператора, ₽</span><span lang=\"en\">Annual operator revenue, RUB</span><input id=\"geo-revenue\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label><label for=\"geo-spend\"><span lang=\"ru\">Траты у местного бизнеса на дополнительную поездку, ₽</span><span lang=\"en\">Local business spending per additional trip, RUB</span><input id=\"geo-spend\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\"></label></div>\n<dl aria-live=\"polite\">\n<dt><span lang=\"ru\">Дополнительное время в обе стороны, мин</span><span lang=\"en\">Extra round-trip travel time, min</span></dt><dd><output data-geo-result=\"time\">—</output></dd>\n<dt><span lang=\"ru\">Годовые расходы за вычетом доходов оператора, ₽</span><span lang=\"en\">Annual cost less operator revenue, RUB</span></dt><dd><output data-geo-result=\"gap\">—</output></dd>\n<dt><span lang=\"ru\">Расходы на содержание на дополнительную поездку, ₽</span><span lang=\"en\">Operating costs per additional trip, RUB</span></dt><dd><output data-geo-result=\"cost\">—</output></dd>\n<dt><span lang=\"ru\">Дополнительный оборот местного бизнеса за год, ₽</span><span lang=\"en\">Additional annual sales for local businesses, RUB</span></dt><dd><output data-geo-result=\"sales\">—</output></dd>\n</dl>\n<p><span lang=\"ru\">Ночёвки и разовые вложения учитываются отдельно. Сравните также нагрузку на памятники и долю заказов у местных поставщиков.</span><span lang=\"en\">Overnight stays and one-off investment are tracked separately. Also compare pressure on heritage sites and the share of contracts going to local suppliers.</span></p>\n</details>\n<p><a href=\"https://realnoevremya.ru/articles/412862-kakim-budet-geopark-yunesko-na-yugo-vostoke-tatarstana\" target=\"_blank\" rel=\"noopener noreferrer\"><span lang=\"ru\">Репортаж «Реального времени», 16.12.2026</span><span lang=\"en\">Realnoe Vremya report, 16 Dec 2026</span></a> · <a href=\"https://www.tatar-inform.ru/news/geopark-yunesko-na-yugo-vostoke-tatarstana-a-cto-krome-nefti-6052504\" target=\"_blank\" rel=\"noopener noreferrer\"><span lang=\"ru\">Отчёт «Татар-информа»</span><span lang=\"en\">Tatar-inform report</span></a></p>";

  function mount() {
    const archaeology = document.getElementById('tw-southeast-archaeology');
    if (!archaeology) return false;
    if (document.getElementById('tw-geopark-routes')) return true;

    const panel = document.createElement('section');
    panel.id = 'tw-geopark-routes';
    panel.setAttribute('aria-labelledby', 'tw-geopark-routes-title');
    panel.innerHTML = routeMarkup;
    archaeology.append(panel);

    const mine = archaeology.querySelector('a[href="https://pro-speleo.ru/load/4-1-0-32"]')?.closest('.sea-card');
    if (mine) {
      const context = document.createElement('p');
      context.innerHTML = "<span lang=\"ru\">Медные рудники Сармановского района обсуждаются в составе геопарка. Участие рудника и режим посещения уточняются.</span><span lang=\"en\">Copper mines in Sarmanovsky District are being considered for the geopark. Inclusion of this mine and visitor access are subject to confirmation.</span> <a href=\"https://publications.hse.ru/articles/1229989917\" target=\"_blank\" rel=\"noopener noreferrer\"><span lang=\"ru\">Исследование рудника</span><span lang=\"en\">Study of the mine</span></a>";
      mine.append(context);
    }

    function number(id) {
      const field = panel.querySelector('#geo-' + id);
      return field.value !== '' && field.validity.valid ? field.valueAsNumber : null;
    }

    function show(id, value, format) {
      panel.querySelector('[data-geo-result="' + id + '"]').value =
        Number.isFinite(value) ? format.format(value) : '—';
    }

    function calculate() {
      const language = document.documentElement.lang.startsWith('en') ? 'en-GB' : 'ru-RU';
      const format = new Intl.NumberFormat(language, {maximumFractionDigits: 0});
      const outbound = number('outbound');
      const inbound = number('return');
      const operating = number('operating');
      const revenue = number('revenue');
      const trips = number('trips');
      const spend = number('spend');

      show('time', outbound !== null && inbound !== null ? outbound + inbound : null, format);
      show('gap', operating !== null && revenue !== null ? operating - revenue : null, format);
      show('cost', operating !== null && trips > 0 ? operating / trips : null, format);
      show('sales', trips !== null && spend !== null ? trips * spend : null, format);
    }

    panel.addEventListener('input', calculate);
    new MutationObserver(calculate).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang']
    });
    calculate();

    if (location.hash === '#tw-geopark-routes') requestAnimationFrame(() => panel.scrollIntoView());
    return true;
  }

  if (mount()) return;
  const observer = new MutationObserver(() => {
    if (mount()) observer.disconnect();
  });
  observer.observe(document.documentElement, {childList: true, subtree: true});
  setTimeout(() => observer.disconnect(), 15000);
})();
