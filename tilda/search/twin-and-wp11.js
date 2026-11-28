(() => {
  'use strict';
  const key = 'del-search-wp11-035';
  if (document.getElementById(key)) return;
  const img = 'https://cdn.jsdelivr.net/gh/rav11l/agglomeration-twin@316be4baab7e1f2a1fb54ab9612d053e4f5c77d0/site/twin-map-search-v0.3.5.png';
  const css = document.createElement('style');
  css.id = key;
  css.textContent = 'a:is(.gh-i,.dsi)[href^="/agglomeration-twin"]:not([href*="#"])>.m::after{content:"";display:block;width:76px;height:51px;margin:6px 0 0 auto;background:white url('+img+') center/contain no-repeat}@media(max-width:480px){a:is(.gh-i,.dsi)[href^="/agglomeration-twin"]:not([href*="#"])>.m::after{width:60px;height:40px}}';
  document.head.append(css);
  const rows = [
  [
    "t",
    "Двойник агломераций Татарстана",
    "Tatarstan agglomeration twin",
    "45 муниципалитетов. Первый пояс — границы агломерации, второй — соседние районы для сравнения.",
    "45 municipalities. The first belt shows the agglomeration, the second shows neighbouring districts for comparison.",
    "/agglomeration-twin",
    "v0.3.5 · 28.11.2026",
    "карта траты 2024 жильё занятость 10 401 вакансия первый пояс второй пояс 1 пояс 2 пояс Казанская Камская Альметьевская Казань Набережные Челны Альметьевск map spending housing employment 10,401 vacancies Kazan Kama Almetyevsk"
  ],
  [
    "t",
    "Культурный слой двойника Татарстана",
    "Cultural layer of the Tatarstan twin",
    "14 геоточек. Расстояние до ближайшего объекта и население в пределах выбранного времени в пути.",
    "14 locations. Distance to the nearest cultural site and the population within the selected travel time.",
    "/agglomeration-twin#tw-culture",
    "v0.3.5 · 28.11.2026",
    "культура культурный слой культурные объекты наследие ЮНЕСКО музей музеи доступность Татарстана Татарстан culture heritage UNESCO museum accessibility"
  ],
  [
    "i",
    "WP-2026-11 · Как пшеница Татарстана выходит к морю",
    "WP-2026-11 · How Tatarstan’s wheat reaches the sea",
    "Четыре отправки пшеницы, две карты маршрутов и калькулятор зимнего рейса и цифрового контракта ЕАЭС.",
    "Four wheat shipments, two route maps and a calculator for winter shipping and an EAEU digital contract.",
    "/wp-2026-11",
    "v0.2 · 28.11.2026",
    "WP11 WP-11 WP 11 WP 2026 11 доклад 11 пшеница зерно зерновой экспорт Волго-Дон зимняя навигация порт Кавказ Новороссийск Владивосток wheat grain exports winter navigation Volga Don"
  ]
];
  const groups = {t:['Инструменты','Instruments'],i:['Инсайты и публикации','Insights and papers']};
  const fold = value => value.toLowerCase().replace(/ё/g,'е').replace(/[‐‑‒–—]/g,'-').replace(/\s+/g,' ').trim();
  function makeRow(row, en, itemClass) {
    const a = document.createElement('a'), url = new URL(row[5],location.origin);
    url.searchParams.set('lang',en?'en':'ru'); a.href=url.pathname+url.search+url.hash; a.className=itemClass;
    const title=document.createElement('b'), summary=document.createElement('small'), body=document.createElement('span'), version=document.createElement('span');
    title.textContent=row[1+en]; summary.textContent=row[3+en]; version.className='m'; version.textContent=row[6];
    body.append(title,summary); a.append(body,version); return a;
  }
  function refresh(panel) {
    if (!panel || panel.hidden) return;
    const local=panel.id==='dspanel', box=panel.querySelector(local?'#dsres':'.gh-res');
    if (!box) return;
    const query=fold(panel.querySelector('input').value), scope=panel.querySelector('select').value;
    const en=Number((local?document.documentElement.getAttribute('data-lang'):panel.closest('[data-ghl]')?.getAttribute('data-ghl'))==='en'||document.documentElement.lang==='en');
    const headingClass=local?'dsg':'gh-g', itemClass=local?'dsi':'gh-i';
    for(const a of box.querySelectorAll('a')) {
      const u=new URL(a.href);
      if(rows.some(r=>u.pathname+u.hash===r[5])) a.remove();
      if(u.pathname==='/wp' && a.querySelector('small')) a.querySelector('small').textContent=en?'All 11 working papers':'Все 11 рабочих докладов';
    }
    for(const g of ['t','i']) {
      if(scope!=='all' && scope!==g)continue;
      const matched=rows.filter(r=>r[0]===g&&(!query||fold(r.slice(1).join(' ')).includes(query)));
      if(!matched.length)continue;
      const headers=[...box.querySelectorAll('.'+headingClass)];
      let head=headers.find(h=>groups[g].includes(h.textContent.trim()));
      if(!head){head=document.createElement('div');head.className=headingClass;head.textContent=groups[g][en];
        const next=g==='t'?headers.find(h=>groups.i.includes(h.textContent.trim())):null;box.insertBefore(head,next||null);}
      head.after(...matched.map(r=>makeRow(r,en,itemClass)));
      if(scope==='all'&&!query){let n=0;for(let el=head.nextElementSibling;el&&el.matches('a');){const next=el.nextElementSibling;if(++n>3)el.remove();el=next;}}
    }
    for(const h of box.querySelectorAll('.'+headingClass)) if(!h.nextElementSibling?.matches('a'))h.remove();
    if(box.querySelector('a'))box.querySelector(local?'.dsempty':'.gh-empty')?.remove();
  }
  const attached=new WeakSet();
  function attach() {
    document.querySelectorAll('.gh-panel,#dspanel').forEach(panel=>{
      const box=panel.querySelector('.gh-res,#dsres');
      if(!box||attached.has(box))return;
      attached.add(box);
      const observer=new MutationObserver(()=>{
        observer.disconnect();
        try{refresh(panel);}finally{observer.observe(box,{childList:true});}
      });
      refresh(panel);
      observer.observe(box,{childList:true});
    });
  }
  for(const event of ['input','change','click'])document.addEventListener(event,attach,true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attach,{once:true});else attach();
})();
