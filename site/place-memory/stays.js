/* Digital Economy Lab | Memory of place, two stays in the twin's glamping directory */
(() => {
'use strict';
const twin=document.getElementById('dgl-tw');
if(!twin || document.getElementById('tw-stay-memory'))return;
const visit='https://www.visit-tatarstan.com/guides/otkryvaya-tatarstan-avtomarshrut-po-gostepriimnoy-respublike/';
const atlas='https://commons.wikimedia.org/wiki/File:Atlas_of_Russian_Empire_(1800)._Kazan_governorate.jpg';
const sheet='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Atlas_of_Russian_Empire_%281800%29._Kazan_governorate.jpg/1280px-Atlas_of_Russian_Empire_%281800%29._Kazan_governorate.jpg';
const places=[
{
 id:'the-kamsky',hash:'#tw-memory-kamsky',name:['The Камский','The Kamsky'],
 title:['Камское Устье','Kamskoye Ustye'],district:['Камско-Устьинский район','Kamsko-Ustyinsky District'],
 address:['ул. Большая Волга, 4','4 Bolshaya Volga Street'],site:'https://thekamsky.ru/',
 point:[55.201335,49.285763],near:[55.200776,49.298187],landmark:['Гора Лобач','Mount Lobach'],
 intro:['С высокого берега у Камского Устья видно, как Кама впадает в Волгу. У слияния двух рек выросло рыбацкое село Богородское. Вдоль берега тянулись амбары, где зерно ждало перегрузки на суда.',
 'Across from the high right bank of the Volga, the Kama joins the river. The fishing village of Bogorodskoye grew at this junction. Crews approaching the landing could see rows of warehouses where grain awaited transfer.'],
 history:'https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/gorodskie-poseleniya/kamskoe-uste',
 events:[
 [['Начало XVII века','Early 1600s'],['Рыбацкое Богородское','A fishing settlement'],['Село основали рыбаки. Под именем Богородское посёлок стоит искать в описаниях Тетюшского уезда.','Fishing sustained the early settlement. Look for the name Bogorodskoye in historical records of Tetyushi District.']],
 [['1897','1897'],['Грузы меняют суда','Transferring cargo'],['За год с пристани отправили до полумиллиона пудов грузов, прежде всего зерна. Здесь же ремонтировали суда обоих речных направлений.','The landing shipped up to half a million poods of goods that year, mainly grain. Boats from both rivers came here for repairs.']],
 [['1939','1939'],['Посёлок у пристани','A port town'],['Камское Устье получило статус посёлка городского типа. Старое название сохранилось в исторических описаниях села и его церкви.','Kamskoye Ustye became an urban-type settlement. The former village name survives in descriptions of its church and riverside community.']],
 [['1991–1992','1991–1992'],['Склон и музей','A hillside and a museum'],['В 1991 году у горы Лобач появился природный заказник. Годом позже в посёлке открылся краеведческий музей.','Mount Lobach became a nature sanctuary in 1991. The local history museum opened in town the following year.']]
 ],
 photo:['Богородское на открытке','Bogorodskoye on a postcard','https://sobory.ru/photo/463051'],
 photoText:['На фотооткрытке 1900-х годов виден старый храм Рождества Богородицы. Сравните его силуэт с тем, как сегодня выглядит берег со стороны воды.','A postcard from the 1900s shows the old Church of the Nativity of the Virgin. Compare its silhouette with the riverfront as seen from the water today.'],
 voice:['Голос с Волги','A voice from the Volga','https://kamskoe-ustie.ru/news/istoriya/ctoby-na-vodnyx-putiax-vse-bylo-v-poriadke-kamskoe-slusaet'],
 testimony:['Наиля Молчанская вспоминает, как в детстве слушала переговоры с судами на береговой радиостанции. В 2024 году диспетчер Ирина Савельева рассказала ей, как четыре раза в сутки экипажам передавали сводки погоды.','Nailya Molchanskaya remembers listening to ship traffic as a child at the shore radio station. In 2024, dispatcher Irina Savelyeva told her how the team broadcast weather reports to crews four times a day.'],
 credit:['Наиля Молчанская · «Волжские зори», 14 июля 2024','Nailya Molchanskaya · Volzhskiye Zori, 14 July 2024'],
 study:['Три слоя стоянки','Three layers at a campsite','https://archtat.ru/content/uploads/2022/07/AVUR-1-tom_ispr.pdf#page=35'],
 studyText:['В 1986 году археологи исследовали стоянку Камское Устье II. В разрезе различили три культурных слоя. Самый глубокий относится к позднему палеолиту. Находки описывают историю склона у Лобача. Сведений о раскопках на участке отеля в источнике нет.',
 'Excavators at Kamskoye Ustye II identified three occupation layers in 1986. The deepest dates to the Upper Palaeolithic. The study concerns a slope by Mount Lobach. It provides no evidence of excavation on the hotel property.'],
 science:['Институт археологии АН РТ · том I, PDF','Institute of Archaeology, Tatarstan · Vol. I, PDF'],
 field:['Посмотрите на слияние со стороны Лобача. Где вы видите два направления судового хода? В музее можно уточнить, как менялось положение пристани.','From the Lobach area, look for the two directions of river traffic. The local museum is a good place to ask how the landing moved over time.']
},
{
 id:'ak-su',hash:'#tw-memory-aksu',name:['Ак Су','Ak Su'],
 title:['Бело-Безводное','Belo-Bezvodnoye'],district:['Зеленодольский район','Zelenodolsk District'],
 address:['семейная ферма','family farm'],site:'https://aksufarm.ru/',
 point:[55.931208,48.754906],near:[55.901995,48.728964],landmark:['Раифский монастырь','Raifa Monastery'],
 intro:['Через Бело-Безводное течёт Сумка. Ниже по течению она проходит через Раифское озеро. Жизнь села на лесной реке можно проследить по истории монастырской вотчины, сельской школы и нынешней семейной фермы.',
 'The Sumka flows through Belo-Bezvodnoye and onward through Lake Raifa. The village’s history along this forest river runs from a monastic estate and a village school to the family farm here today.'],
 history:'https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/zelenodolskij-rajon-1/belo-bezvodnoe',
 forest:'https://vkgz.ru/ru/zametki-po-istorii-zapovednika',
 events:[
 [['Конец XVII века','Late 1600s'],['Безводный Починок','Bezvodny Pochinok'],['Так называлось поселение на землях Раифской обители. Жители держали скот и обрабатывали землю. Среди ремёсел в селе были пчеловодство и кузнечное дело.','This was the first name of the settlement on the Raifa monastery estate. Residents raised livestock, farmed the land, tended bees and worked as blacksmiths.']],
 [['1855–1883','1855–1883'],['Учиться в своём селе','School in the village'],['В 1855 году на средства Раифского монастыря открылось училище. С 1883 года в селе работала земская школа. В 1904 году здесь учились 33 мальчика и 13 девочек.','The monastery funded a school in 1855. A local council school operated from 1883. By 1904 it taught 33 boys and 13 girls.']],
 [['1892–1960','1892–1960'],['Лес как лаборатория','The forest as a laboratory'],['В 1892 году студенты Казанского университета начали полевую практику в Раифском лесу. В 1960 году Раифское лесничество вошло в состав Волжско-Камского заповедника.','Kazan University botany students began fieldwork in Raifa Forest in 1892. In 1960, the forest became part of the Volga–Kama Nature Reserve.'],'forest'],
 [['Сегодня','Today'],['Берёзовая роща и ферма','A farm among birches'],['На ферме «Ак Су» гости живут в трёх домиках среди берёз и знакомятся с животными. Это современная страница сельской жизни. Границы старой вотчины требуют отдельного исследования.','The Ak Su family hosts guests in three cabins among birches and introduces them to its animals. The boundaries of the earlier estate remain a separate research question.'],'site']
 ],
 photo:['Раифская обитель','The Raifa monastery ensemble','https://sobory.ru/photo/528658'],
 photoText:['На снимке 1900-х годов виден ансамбль Раифского монастыря. Обитель владела землёй, где возникло село, а позднее оплатила открытие его школы. Фотография показывает соседнюю Раифу.','A photograph from the 1900s shows Raifa Monastery. The village grew on the monastery’s estate, and the monks later funded its school. The image depicts nearby Raifa.'],
 voice:['Как спасали лес','How the forest was saved','https://www.raifa.ru/vestnik/articles/?id=2409'],
 testimony:['Орнитолог Анвар Аюпов вспоминает август 2010 года. Когда в лесу возник очаг пожара, сотрудники заповедника и местные жители вместе остановили огонь.','Ornithologist Anvar Ayupov recalls August 2010, when residents and nature reserve staff worked together to put out a fire in the forest.'],
 credit:['Анвар Аюпов · «Раифский вестник»','Anvar Ayupov · Raifsky Vestnik'],
 study:['Что несёт Сумка','What the Sumka carries','https://tatarica.org/ru/razdely/priroda/gidrograficheskaya-set/ozera/raifskoe-ozero'],
 studyText:['Река приносит в Раифское озеро частицы почвы. После посадки леса на склонах и создания прудов на притоках заиление с 1990-х годов замедлилось. Публикаций о раскопках на самой ферме в подборке нет.','The river carries soil particles into Lake Raifa. Planting trees on slopes and creating ponds on tributaries helped slow sedimentation from the 1990s onward. The sources here document no excavation on the farm itself.'],
 science:['Tatarica · гидрология Раифского озера','Tatarica · hydrology of Lake Raifa'],
 field:['Сравните кромку леса у села с берегом озера в Раифе. Где деревья подходят вплотную к воде? Что меняется у открытых участков берега?','Compare the edge of the village forest with the shore at Raifa. Where do trees grow right down to the water? How do the open stretches of shoreline differ?']
}
];

const css=`
:host{display:block;font:400 16px/1.5 Jost,Arial,sans-serif;color:#142233;--rule:#d4d9d6;--sea:#18595b;--bronze:#815020;--ink:#142233;--muted:#46596b}
*{box-sizing:border-box}h2,h3,p,figure,summary{margin:0}button,a{color:inherit;font:inherit;cursor:pointer}button{border:none;background:none;padding:0}
a{color:#174665;text-decoration:underline;text-decoration-color:#8a9eaa;text-underline-offset:3px}
a:hover,button:hover{color:#833b1e}button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #b16c28;outline-offset:3px}
nav,.actions,.tabs,.marks,.sources,.row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
nav{border-top:1px solid #b8c6c6;background:#f7f4ee;padding:14px 0;gap:7px}
nav b,.tag{font-size:13px;font-weight:500;color:var(--bronze);text-transform:uppercase;letter-spacing:.08em}
nav b{margin-right:auto;padding-right:12px}nav a,.tabs button,.actions button,.marks button,.actions a{display:inline-flex;align-items:center;min-height:40px;border:1px solid var(--rule);padding:7px 14px;border-radius:5px;background:white;font:500 15px/1.35 Jost,Arial,sans-serif;text-decoration:none}
nav a[aria-current],.tabs [aria-pressed=true],.marks [aria-pressed=true]{background:#174665;border-color:#174665;color:white}
article{border:1px solid var(--rule);background:#fffefa;padding:clamp(14px,2.7vw,30px);container-type:inline-size}
.row{justify-content:space-between;gap:12px}h2,h3{font:600 39px/1.08 'Cormorant Garamond',Georgia,serif;text-wrap:balance;letter-spacing:-.015em}h2{font-size:clamp(34px,5cqw,52px);margin:8px 0}h3{font-size:27px;margin:6px 0 10px}
.lead{font-size:18px;max-width:64ch;margin:15px 0}.deck{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:clamp(16px,3cqw,32px);margin-top:20px}
.view{float:right;width:32%;margin:10px 0 8px 22px}.hero{display:flow-root;border-bottom:1px solid var(--rule);padding-bottom:20px}.sub,figcaption,.sources{color:var(--muted);font-size:14px}
aside{background:#f3f5ef;padding:19px;border-left:3px solid var(--sea)}aside p{margin:7px 0 10px}
.tabs{margin-top:14px}.tabs button{font-variant-numeric:tabular-nums}.tabs button:not([aria-pressed=true]){background:transparent}
.layer{margin:11px 0 0;background:#eef2ef;border:1px solid #dce2da;border-radius:4px;overflow:hidden}
.layer svg{display:block;width:100%;height:auto}.marks{gap:6px;margin:10px 0}.marks button{font-size:14px;min-height:38px;padding:6px 10px}
.art{background:#f6f2e9;position:relative}.art img{display:block;object-fit:contain;width:100%;height:auto;max-height:420px}
.legend{display:flex;gap:8px;align-items:baseline;justify-content:space-between;flex-wrap:wrap;margin:8px 0 0;font-size:15px}
.sources{gap:8px 16px;margin:12px 0}.story{position:relative;margin-left:8px;padding:0 0 22px 22px;border-left:1px solid #96b3ac}
.story:last-child{padding-bottom:0}.story:before{content:'';position:absolute;left:-5px;top:6px;background:#18595b;border-radius:50%;width:9px;height:9px}
.story h3{font-size:23px;margin:3px 0 5px}.story a,.story .date{font-size:14px;color:#46596b}.story .date{font-weight:500;color:#18595b}
details{padding:13px 0;border-top:1px solid var(--rule)}summary{cursor:pointer;font-weight:500;font-size:17px}details p{margin:9px 0}details a{font-size:15px}
.field{margin:22px 0 0;border-top:1px solid var(--rule);padding-top:17px}.field p{max-width:77ch;margin:8px 0 14px}
[hidden]{display:none!important}
@container(max-width:710px){.view{display:none}.deck{grid-template-columns:1fr}.lead{font-size:16px}.actions{gap:6px}.actions button,.actions a{font-size:14px;padding:7px 10px}.story{padding-left:17px}.row{gap:5px}h3{font-size:25px}}
@media(max-width:640px){nav b{flex:0 0 100%}nav{gap:5px}nav a{font-size:14px;padding:6px 9px;justify-content:center;flex:auto}.tabs button{font-size:14px;padding:7px 10px}}
@media print{body{margin:0}nav,.actions,.tabs,.marks,.art{display:none}article{border:0;padding:0}.deck{display:block}h2{font-size:30px}.story,aside,details,figure{break-inside:avoid}.layer{max-width:360px}summary{display:block}.sources{font-size:12px}}
`;

const home='#tw-place-memory',hashes=[home,...places.map(p=>p.hash)];
const host=document.createElement('div');
host.id='tw-stay-memory';
host.style.cssText='scroll-margin-top:16px;min-width:0;margin:18px 0 0';
const root=host.attachShadow({mode:'open'});
let lang=0,page=0,mark=0,layer=0;
const l=(ru,en)=>lang?en:ru, tr=x=>x[lang];
const a=(href,text)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
const mapLink=p=>`https://www.openstreetmap.org/?mlat=${p[0]}&mlon=${p[1]}#map=15/${p[0]}/${p[1]}`;
const colour=['#16565b','#8c451f'];
const coordinates=p=>p.join(', ');
function diagram(p){
 const [lat,lon]=p.point;
 const x=(p.near[1]-lon)*111.32*Math.cos((lat+p.near[0])*Math.PI/360),y=(lat-p.near[0])*111.32;
 const km=Math.hypot(x,y),scale=Math.min(204/Math.abs(x),121/Math.abs(y));
 const dx=x*scale,dy=y*scale;
 const distance=km.toLocaleString(lang?'en-GB':'ru-RU',{maximumFractionDigits:2});
 const points=[[190-dx/2,114-dy/2],[190+dx/2,114+dy/2]];
 const descriptions=[tr(p.name),tr(p.landmark)];
 return `<div class="layer">
 <svg viewBox="0 0 380 230" role="img" aria-label="${descriptions.join(' · ')}">
 <defs><pattern id="mesh" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" stroke="#d6dfd8" fill="none"/></pattern></defs>
 <rect width="380" height="230" fill="url(#mesh)"/>
 <path d="M348 52V19l-6 12 6-4 6 4-6-12" stroke="#46596b" stroke-width="1.6" fill="none"/><text x="348" y="69" text-anchor="middle" font-size="14" fill="#46596b">${l('С','N')}</text>
 <path d="M${points[0]}L${points[1]}" stroke="#537475" stroke-width="2" stroke-dasharray="6 5"/>
 ${points.map(([cx,cy],i)=>`<g transform="translate(${cx} ${cy})">
 <circle r="${i===mark?18:13}" fill="${colour[i]}" stroke="white" stroke-width="3"/>
 <text fill="white" text-anchor="middle" font-size="15" y="5">${i+1}</text>
 <text text-anchor="middle" fill="#142233" font-weight="500" font-family="Jost,Arial,sans-serif" font-size="16" y="${i===0?-26:36}">${descriptions[i]}</text></g>`).join('')}
 <g transform="translate(${page===1?190:270} ${page===1?80:114})"><rect x="-43" y="-15" width="86" height="29" rx="4" fill="#fffefa"/><text text-anchor="middle" font-size="16" fill="#174665" y="5">${distance} ${l('км','km')}</text></g>
 </svg></div>
 <figcaption>${l('Схема в масштабе. Расстояние по прямой между двумя ориентирами.','Scaled diagram showing straight-line distance between two landmarks.')}</figcaption>
 <div class="marks">${descriptions.map((t,i)=>`<button data-point="${i}" aria-pressed="${i===mark}">${i+1} · ${t}</button>`).join('')}</div>
 <div class="legend"><span>${coordinates(mark?p.near:p.point)}</span>${a(mapLink(mark?p.near:p.point),l('Открыть на карте','View on map'))}</div>
 <div class="sources">${a(visit,'Visit Tatarstan')}${page===2?a(p.site,tr(p.name)):''}</div>`;
}

function vignette(){
 const shore=page===1;
 const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-65" stroke="#25494a" stroke-width="2"/><path d="M0-78L-10-53l5-2-10 18 8-3-13 21 12-4-15 20L0-9 23-3 8-23l12 4L7-40l8 3L5-55l5 2Z" fill="${s>0.85?'#234f50':'#659080'}"/></g>`;
 return `<svg class="view" aria-hidden="true" viewBox="0 0 320 154" fill="none">
 <circle cx="${shore?104:190}" cy="54" r="34" fill="#f1d9ad"/>
 <path d="M0 85Q44 65 87 82T160 76Q215 51 272 69T320 64V121H0Z" fill="#dce4d9"/>
 <path d="M0 99Q45 87 80 92T167 90Q200 76 222 77T320 83V117H0Z" fill="#95b6ac"/>
 <path fill="#dbeae7" d="M0 102H320V139H0Z"/>
 ${shore?'<path d="M320 20L297 29 271 28 238 48 220 76 188 92 151 102H320Z" fill="#789789"/><path d="M320 36L288 49 264 75 228 84 210 104H320Z" fill="#305a59"/><path d="M320 72L290 99 256 103H320Z" fill="#173e4c"/><path d="M29 110H128L109 119H40Z M48 96H99L109 108H48Z M74 85H84V98H74Z" fill="#1a4251"/><path stroke="#fffefa" stroke-dasharray="4 4" stroke-width="3" d="M53 101h42"/><path d="M84 43q9-7 16 0 6-9 14-6m10 16q7-5 11 0 5-7 12-4" stroke="#5c6b65" stroke-width="1.7"/>':
 [[24,97,.88],[49,102,1.17],[77,97,.85],[118,104,.59],[154,93,.37],[239,94,.48],[272,104,.93],[301,101,1.14]].map(t=>tree(...t)).join('')+'<path d="M85 82L104 64 125 82V104H85Z" fill="#995730"/><path d="M80 83L104 61 129 83" stroke="#243f46" stroke-width="5"/><path d="M99 86h12v18H99Z" fill="#ffefc3"/>'}
 <path stroke="#5b8c88" stroke-width="1.5" d="M1 123h64m18 6h67m-82-3h21m89-17h96m-134 6h31m37 6h111m-79 11h33m-121-7h34"/>
 <path d="M320 112Q258 126 218 133T158 141H320Z" fill="#406862"/></svg>`;
}
function render(){
 const p=places[page-1],names=[l('Новая Портовая','Novaya Portovaya'),...places.map(v=>tr(v.name))];
 const label=l('Память места','Memory of place');
 const nav=`<nav aria-label="${label}"><b>${label}</b>${names.map((s,i)=>`<a href="${hashes[i]}" data-open="${i}" ${i===page?'aria-current="page"':''}>${s}</a>`).join('')}</nav>`;
 const open=[...root.querySelectorAll('details[open]')].map(d=>d.id);
 root.innerHTML=`<style>${css}</style>`+nav+(!p?'':`
 <article lang="${l('ru','en')}">
 <header class="hero">
 <div class="row"><span class="tag">${tr(p.district)}</span><div class="actions"><a href="#twin-glamping" data-return>← ${l('Глэмпинги','Glamping')}</a><button data-print>${l('Печать паспорта','Print profile')}</button></div></div>
 ${vignette()}<h2>${tr(p.title)}</h2>
 <p>${a(p.site,tr(p.name))} · ${tr(p.address)}</p><p class="lead">${tr(p.intro)}</p>
 </header>
 <div class="deck"><div>
 <div class="tag">${l('Территория','Location')}</div>
 <div class="tabs"><button data-layer="0" aria-pressed="${!layer}">${l('Два ориентира','Two landmarks')}</button><button data-layer="1" aria-pressed="${!!layer}">${l('Карта 1800 года','Map of 1800')}</button></div>
 <figure>${layer?`<div class="layer art"><a href="${atlas}" target="_blank" rel="noopener noreferrer"><img alt="${l('Казанская губерния, 1800 год','Kazan Governorate, 1800')}" src="${sheet}" width="1280" height="1039"></a></div>
 <figcaption>${l('А. М. Вильбрехт · Российский атлас, 1800. Карта губернии показывает речную сеть и уезды. Масштаб не позволяет определить границы современных участков.','A. M. Wilbrecht · Atlas of the Russian Empire, 1800. The provincial map shows rivers and districts. It cannot locate modern property boundaries.')}</figcaption><div class="sources">${a(atlas,l('Оригинал · Wikimedia Commons · PDM 1.0','Full scan · Wikimedia Commons · PDM 1.0'))}</div>`:diagram(p)}</figure>
 <aside><div class="tag">${l('Память очевидца','First-hand account')}</div><h3>${tr(p.voice)}</h3><p>${tr(p.testimony)}</p>${a(p.voice[2],tr(p.credit))}</aside>
 </div><div>
 <h3>${l('Как менялось место','Through time')}</h3>
 ${p.events.map(([when,title,body,src])=>`<div class="story"><div class="date">${tr(when)}</div><h3>${tr(title)}</h3><p>${tr(body)}</p>${a(p[src||'history'],src==='forest'?l('Волжско-Камский заповедник','Volga–Kama Nature Reserve'):src==='site'?tr(p.name):'Tatarica')}</div>`).join('')}
 </div></div>
 <div class="field"><div class="tag">${l('Архив и исследования','Archive and research')}</div><h3>${l('Что сохранилось','Reading the evidence')}</h3>
 <details id="photo" ${open.includes('photo')?'open':''}><summary>${l('Фотография · 1900-е','Photograph · 1900s')} · ${tr(p.photo)}</summary><p>${tr(p.photoText)}</p>${a(p.photo[2],l('Смотреть на Sobory.ru','View on Sobory.ru'))}</details>
 <details id="study" ${open.includes('study')?'open':''}><summary>${page===1?l('Археология','Archaeology'):l('Гидрология','Hydrology')} · ${tr(p.study)}</summary><p>${tr(p.studyText)}</p>${a(p.study[2],tr(p.science))}</details>
 <details id="field" ${open.includes('field')?'open':''}><summary>${l('На что посмотреть на месте','What to look for on site')}</summary><p>${tr(p.field)}</p>${a(visit,l('Путеводитель Visit Tatarstan','Visit Tatarstan guide'))}</details>
 </div>
 </article>`);
 const img=root.querySelector('img');
 if(img)img.onerror=()=>{img.hidden=true};
}


let port,glamping;
function scroll(){
 host.scrollIntoView({block:'start'});
}
function route(hash,move=true,push=false){
 const target=hashes.indexOf(hash);
 if(target<0)return;
 if(push && location.hash!==hash)history.pushState(null,'',location.pathname+location.search+hash);
 if(page!==target){page=target;mark=layer=0}
 if(port){
   if(page)port.style.setProperty('display','none','important');
   else port.style.removeProperty('display');
 }
 render();
 if(move)scroll();
}
function attachGlamping(){
 if(glamping)return;
 const area=document.getElementById('twin-glamping'),detail=area?.querySelector('.tg-detail');
 if(!detail)return;
 glamping=area;
 const update=()=>{
   const id=area.querySelector('[data-place][aria-pressed=true]')?.dataset.place;
   const place=places.find(p=>p.id===id);
   const links=detail.querySelector('.tg-links');
   if(!place||!links)return;
   let link=links.querySelector('[data-memory]');
   if(!link){
     link=document.createElement('a');link.dataset.memory='';links.append(link);
     link.style.cssText='font-size:15px;line-height:1.4;font-weight:500;text-decoration:underline;text-underline-offset:3px';
   }
   const title=l('Память места','Memory of place')+' · '+tr(place.title)+' →';
   if(link.textContent!==title)link.textContent=title;
   link.href=place.hash;
 };
 new MutationObserver(update).observe(detail,{childList:true,subtree:true});
 update();
}
function print(){
 const w=window.open('','_blank');if(!w)return;
 const p=places[page-1],doc=w.document;
 doc.documentElement.lang=l('ru','en');doc.title=tr(p.title)+' · '+tr(p.name);
 const s=doc.createElement('style');s.textContent=css+'body{color:#142233;max-width:1000px;margin:auto;font:16px/1.5 Arial,sans-serif} @page{size:A4;margin:14mm}';
 doc.head.append(s);
 const content=root.querySelector('article').cloneNode(true);
 content.querySelectorAll('details').forEach(d=>d.open=true);
 content.querySelectorAll('.actions,.tabs,.marks').forEach(n=>n.remove());
 content.querySelector('figure').innerHTML=diagram(p)+a(atlas,l('Карта губернии 1800 года · А. М. Вильбрехт','Map of the governorate, 1800 · A. M. Wilbrecht'));
 content.querySelector('.marks')?.remove();
 content.querySelector('figure').insertAdjacentHTML('beforeend','<p>'+tr(p.name)+' · '+coordinates(p.point)+'<br>'+tr(p.landmark)+' · '+coordinates(p.near)+'</p>');
 doc.body.append(content);w.opener=null;w.focus();w.print();
}
root.addEventListener('click',e=>{
 const el=e.target.closest('a,button');
 if(!el||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(el.hasAttribute('data-print')){print();return}
 if(el.hasAttribute('data-return')){
   if(!glamping)return;
   e.preventDefault();
   const id=places[page-1].id,button='.tg-list [data-place="'+id+'"]';
   if(!glamping.querySelector(button))glamping.querySelector('.tg-controls button')?.click();
   glamping.querySelector(button)?.click();
   history.pushState(null,'',location.pathname+location.search+'#twin-glamping');
   glamping.scrollIntoView({block:'start'});return;
 }
 if(el.hasAttribute('data-open')){
   e.preventDefault();route(hashes[+el.dataset.open],true,true);
   root.querySelector('[aria-current]')?.focus({preventScroll:true});return;
 }
 for(const key of ['point','layer']){
   if(el.dataset[key]===undefined)continue;
   if(key==='point')mark=+el.dataset.point;else layer=+el.dataset.layer;
   render();root.querySelector('[data-'+key+'][aria-pressed=true]').focus({preventScroll:true});
 }
});
function start(){
 port=document.getElementById('tw-place-memory');
 if(!port)return;
 port.before(host);
 const currentLanguage=()=>Number((twin.dataset.lang||document.documentElement.lang||'ru').startsWith('en'));
 lang=currentLanguage();
 const adjust=()=>port.style.scrollMarginTop=(16+host.offsetHeight)+'px';
 new ResizeObserver(adjust).observe(host);
 const updateLang=()=>{const next=currentLanguage();if(next!==lang){lang=next;render()}};
 new MutationObserver(updateLang).observe(twin,{attributes:true,attributeFilter:['data-lang']});
 function checkHash(){
   if(hashes.includes(location.hash))route(location.hash);
 }
 document.addEventListener('click',e=>{
   if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   const a=e.target.closest('a[href^="#"]');
   if(!a||!hashes.includes(a.hash))return;
   e.preventDefault();route(a.hash,true,true);
   const menu=a.closest('details');if(menu?.id==='tw-menu')menu.open=false;
 },true);
 window.addEventListener('hashchange',checkHash);
 route(hashes.includes(location.hash)?location.hash:home,false);
 attachGlamping();
 if(!glamping){
   const observer=new MutationObserver(()=>{attachGlamping();if(glamping)observer.disconnect()});
   observer.observe(twin,{childList:true,subtree:true});
   setTimeout(()=>observer.disconnect(),45000);
 }
 if(hashes.includes(location.hash)){
   requestAnimationFrame(checkHash);
   if(document.readyState!=='complete')window.addEventListener('load',()=>requestAnimationFrame(checkHash),{once:true});
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
