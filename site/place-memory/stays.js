/* Digital Economy Lab | Memory of place, all ten stays in the twin's glamping directory */
(() => {
'use strict';
const twin=document.getElementById('dgl-tw');
if(!twin || document.getElementById('tw-stay-memory'))return;
const visit='https://www.visit-tatarstan.com/guides/otkryvaya-tatarstan-avtomarshrut-po-gostepriimnoy-respublike/';
const atlas='https://commons.wikimedia.org/wiki/File:Atlas_of_Russian_Empire_(1800)._Kazan_governorate.jpg';
const sheet='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Atlas_of_Russian_Empire_%281800%29._Kazan_governorate.jpg/1280px-Atlas_of_Russian_Empire_%281800%29._Kazan_governorate.jpg';
const places=[
{
 id:'the-kamsky',reservoir:'https://tatarica.org/ru/razdely/priroda/gidrograficheskaya-set/vodohranilisha/kujbyshevskoe-vodohranilishe',hash:'#tw-memory-kamsky',name:['The Камский','The Kamsky'],
 title:['Камское Устье','Kamskoye Ustye'],district:['Камско-Устьинский район','Kamsko-Ustyinsky District'],
 address:['ул. Большая Волга, 4','4 Bolshaya Volga Street'],site:'https://thekamsky.ru/',
 point:[55.201335,49.285763],near:[55.200776,49.298187],landmark:['Гора Лобач','Mount Lobach'],
 intro:['С высокого берега у Камского Устья сегодня виден широкий плёс. Прежде здесь текла гораздо более узкая Волга. У слияния рек выросло рыбацкое село Богородское, а вдоль берега тянулись амбары, где зерно ждало перегрузки на суда.',
 'From the high bank at Kamskoye Ustye, a wide expanse of water now fills the view. The Volga once ran in a much narrower channel here. At its junction with the Kama stood the fishing village of Bogorodskoye, with riverside warehouses where grain awaited transfer.'],
 history:'https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/gorodskie-poseleniya/kamskoe-uste',
 events:[
 [['Начало XVII века','Early 1600s'],['Рыбацкое Богородское','A fishing settlement'],['Село основали рыбаки. Под именем Богородское посёлок стоит искать в описаниях Тетюшского уезда.','Fishing sustained the early settlement. Look for the name Bogorodskoye in historical records of Tetyushi District.']],
 [['1897','1897'],['Грузы меняют суда','Transferring cargo'],['За год с пристани отправили до полумиллиона пудов грузов, прежде всего зерна. Здесь же ремонтировали суда обоих речных направлений.','The landing shipped up to half a million poods of goods that year, mainly grain. Boats from both rivers came here for repairs.']],
 [['1939','1939'],['Посёлок у пристани','A port town'],['Камское Устье получило статус посёлка городского типа. Старое название сохранилось в исторических описаниях села и его церкви.','Kamskoye Ustye became an urban-type settlement. The former village name survives in descriptions of its church and riverside community.']],
 [['1955–1957','1955–1957'],['Пойма под водой','The flooded meadows'],['Заполнение водохранилища изменило береговую линию и работу пристани.','Filling the reservoir changed the shoreline and the way the landing operated.'],'reservoir'],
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
,
{
 "id": "utrau",
 "hash": "#tw-memory-utrau",
 "name": [
  "Утрау",
  "Utrau"
 ],
 "point": [
  55.8253,
  48.78
 ],
 "site": "https://go.kzn.ru/hotels/zagorodnyi-klub-utrau-1",
 "pointSrc": "https://tudano.pro/glemping/glemping-utrau/",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/zelenodolskij-rajon-1/oktyabrskij",
 "title": [
  "Октябрьский",
  "Oktyabrsky"
 ],
 "district": [
  "Зеленодольский район",
  "Zelenodolsk District"
 ],
 "address": [
  "Лесная Поляна, 1",
  "1 Lesnaya Polyana"
 ],
 "near": [
  55.838614,
  48.812695
 ],
 "landmark": [
  "Часовня",
  "Chapel"
 ],
 "nearSrc": "https://sobory.ru/article/?object=48674",
 "intro": [
  "В сосновый бор у Волги казанцы ехали на дачу, а астрономы привезли сюда телескопы. Оба сюжета сохранились в названиях одной железнодорожной платформы. Сначала её звали Лаврентьево, теперь — Обсерватория.",
  "Kazan families came to the Volga pinewoods for the summer. Astronomers came with telescopes. One railway stop tells both stories. Once named Lavrentyevo after a summer resident, it later became Observatoriya."
 ],
 "events": [
  [
   [
    "1894",
    "1894"
   ],
   [
    "Поезд к дачам",
    "The summer train"
   ],
   [
    "Для дачного посёлка открыли платформу Лаврентьево. В её названии осталось имя одного из первых дачевладельцев.",
    "A new platform served the riverside cottages. Its name honoured one of the first summer residents."
   ]
  ],
  [
   [
    "1899–1901",
    "1899–1901"
   ],
   [
    "Под новым куполом",
    "Under a new dome"
   ],
   [
    "Заработала метеостанция. За два года рядом выросли главный корпус обсерватории, павильоны инструментов и дома для сотрудников.",
    "A weather station opened. Over the next two years the university built an observatory, instrument pavilions and staff housing."
   ]
  ],
  [
   [
    "1919",
    "1919"
   ],
   [
    "Появление посёлка",
    "A new settlement"
   ],
   [
    "В этом году образовали современный посёлок. Позднее его называли и Краснооктябрьским.",
    "The modern settlement dates to this year. It was also known as Krasnooktyabrsky."
   ]
  ],
  [
   [
    "Сегодня",
    "Today"
   ],
   [
    "Берег в соснах",
    "Pines by the water"
   ],
   [
    "Клуб «Утрау» принимает гостей на волжском берегу. До посёлка по-прежнему можно добраться по железной дороге.",
    "Utrau welcomes guests among the pines on the Volga. The railway still serves the settlement."
   ],
   "site"
  ]
 ],
 "voice": [
  "Семья астрономов",
  "A family of astronomers",
  "https://media.kpfu.ru/news/nagrazhdenie-po-sluchayu-125-letiya-observatorii"
 ],
 "credit": [
  "КФУ · беседа с сотрудниками",
  "Kazan Federal University · interviews"
 ],
 "testimony": [
  "На встрече ветеранов обсерватории Юрий Нефедьев рассказал о выборе профессии. Его родители Анатолий и Антонина преподавали астрономию в Казани. Именем отца назван кратер у южного полюса Луны.",
  "At an observatory reunion, Yury Nefedyev spoke about how his parents, astronomers Anatoly and Antonina, shaped his vocation. A crater near the Moon’s south pole bears his father’s name."
 ],
 "photo": [
  "Здания обсерватории",
  "The observatory buildings",
  "https://dm.kpfu.ru/news/125-let-observatorii-engelgardta-ekskursiya-v-proshloe-i-nastoyashhee/"
 ],
 "photoText": [
  "КФУ сопоставил старые и современные виды обсерватории. Найдите купол и сравните, как за 125 лет изменился силуэт деревьев вокруг него.",
  "The university paired early and recent views of the observatory. Look for the dome and compare the surrounding tree line across 125 years."
 ],
 "study": [
  "Как измеряли время",
  "Keeping time",
  "https://dm.kpfu.ru/news/125-let-observatorii-engelgardta-ekskursiya-v-proshloe-i-nastoyashhee/"
 ],
 "studyText": [
  "Из городской обсерватории сюда перевезли меридианный круг 1846 года. Через такой инструмент наблюдали момент прохождения звезды через небесный меридиан.",
  "The university moved an 1846 meridian circle here from its city observatory. Observers used this instrument to time the passage of stars across the celestial meridian."
 ],
 "science": [
  "КФУ · коллекция инструментов",
  "Kazan Federal University · instruments"
 ],
 "field": [
  "На платформе найдите название «Обсерватория». Где среди сосен открывается самый широкий участок неба?",
  "Look for the Observatoriya station sign. Where does the widest stretch of sky open between the pines?"
 ],
 "photoLabel": [
  "Фото КФУ",
  "KFU photographs"
 ],
 "topic": [
  "Астрономия",
  "Astronomy"
 ],
 "voiceType": [
  "Люди науки",
  "Lives in science"
 ]
},
{
 "id": "minger",
 "hash": "#tw-memory-minger",
 "name": [
  "Мингер",
  "Minger"
 ],
 "point": [
  56.023212,
  50.325527
 ],
 "site": "https://minger.ru/contacts",
 "pointSrc": "https://biblioglobus.tours/rossiya/resorts/kazan/hotels/minger-med-spa---oo2fdaghcf.htm",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/sabinskij-rajon-1/minger",
 "title": [
  "Мингер",
  "Minger"
 ],
 "district": [
  "Сабинский район",
  "Sabinsky District"
 ],
 "address": [
  "село Мингер",
  "Minger village"
 ],
 "near": [
  56.021115,
  50.321323
 ],
 "landmark": [
  "Село Мингер",
  "Minger village"
 ],
 "nearSrc": "https://ruskarty.ru/minger-sabinskiy-rayon-respublika-tatarstan",
 "intro": [
  "В Мингере соседствуют деревянные дома с резными наличниками, круглый дом с куполом и высокая башня. В одном из дворов художник открыл гостям свою мастерскую.",
  "A round house with a dome, wooden window surrounds and a tall tower share the village skyline. They tell the stories of local craftspeople and an artist who opened his studio to visitors."
 ],
 "events": [
  [
   [
    "1678",
    "1678"
   ],
   [
    "Первое упоминание",
    "The written record"
   ],
   [
    "К этому году относится известное упоминание села. Позднее, помимо земледелия, здесь валяли войлок, шили одежду и головные уборы.",
    "The village appears in records from this year. Alongside farming, residents later made felt, clothes and hats."
   ]
  ],
  [
   [
    "Начало XX века",
    "Early 1900s"
   ],
   [
    "Школа и мельница",
    "School and mill"
   ],
   [
    "В селе были мечеть, начальная мусульманская школа, мельница и небольшая лавка.",
    "The village had a mosque, an elementary Muslim school, a mill and a small shop."
   ]
  ],
  [
   [
    "1938",
    "1938"
   ],
   [
    "Библиотека",
    "The library"
   ],
   [
    "Открылась сельская библиотека. С 2005 года она работает в многофункциональном центре.",
    "A village library opened. In 2005 it moved into the community centre."
   ]
  ],
  [
   [
    "2014",
    "2014"
   ],
   [
    "Сцена в родном селе",
    "A village stage"
   ],
   [
    "В библиотеке появилась комната-музей, посвящённая актёру Шаукату Биктемирову.",
    "A museum room in the library opened in honour of actor Shaukat Biktemirov."
   ]
  ]
 ],
 "voice": [
  "Круглый дом на улице Татарстан",
  "A round house on Tatarstan Street",
  "https://protatarstan.ru/news/derevni/minger-s-nego-nacinaetsia-rodina"
 ],
 "credit": [
  "Журнал «Татарстан» · репортаж",
  "Tatarstan magazine · field report"
 ],
 "testimony": [
  "Художник Файзрахман Камал встретил журналистов у дома с купольной крышей. Мастерскую он устроил чуть поодаль. В ней рядом с картинами стоят глиняные фигуры его работы.",
  "Artist Faizrakhman Kamal met reporters by his domed house. In his studio a short walk away, he displayed his clay figures alongside paintings."
 ],
 "photo": [
  "От наличников до купола",
  "From carved windows to a dome",
  "https://protatarstan.ru/news/derevni/minger-s-nego-nacinaetsia-rodina"
 ],
 "photoText": [
  "В фоторепортаже о Мингере можно рассмотреть дом художника и вещи, которые он создаёт.",
  "The village photo essay shows the artist’s home and the objects he makes."
 ],
 "study": [
  "На речной террасе",
  "On a river terrace",
  "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/sabinskij-rajon-1/minger"
 ],
 "studyText": [
  "Об археологическом прошлом села напоминает Мингерское селище булгарского времени. К северу от села, на террасе над речным лугом, нашли небольшой надгробный камень с рельефной надписью.",
  "Archaeologists recorded a Bulgar settlement near Minger. A stone bearing a relief inscription was also found north of the village. Both records concern the surrounding area."
 ],
 "science": [
  "Tatarica · Мингер",
  "Tatarica · Minger"
 ],
 "field": [
  "Сравните деревянные дома с силуэтом современной башни Мингер Тауэр. В каких деталях видна работа местного мастера?",
  "Compare the wooden houses with the silhouette of Minger Tower. Which details reveal the hand of a local craftsperson?"
 ],
 "photoLabel": [
  "Фоторепортаж",
  "Photo essay"
 ],
 "topic": [
  "Археология",
  "Archaeology"
 ],
 "voiceType": [
  "Мастерская",
  "In the studio"
 ]
},
{
 "id": "maslovka",
 "hash": "#tw-memory-maslovka",
 "name": [
  "Масловка",
  "Maslovka"
 ],
 "point": [
  55.425977,
  50.017715
 ],
 "site": "https://xn--80aaf6adeqw.xn--p1acf/",
 "pointSrc": "https://turbazy.ru/list/respublika_tatarstan/maslovka.html",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/rybno-slobodskij-rajon-1/maslovka",
 "title": [
  "Масловка",
  "Maslovka"
 ],
 "district": [
  "Рыбно-Слободский район",
  "Rybno-Slobodsky District"
 ],
 "address": [
  "ул. Пролетарская, 121",
  "121 Proletarskaya Street"
 ],
 "near": [
  55.428166,
  50.017523
 ],
 "landmark": [
  "Старый храм",
  "Old church"
 ],
 "nearSrc": "https://sobory.ru/article/?object=21383",
 "intro": [
  "По кирпичной церкви на правом берегу Камы можно узнать Масловку на старых фотографиях. В документах село встречается и под другим именем — Богословское. Глина здесь служила и в строительстве, и в гончарном деле.",
  "A brick church on the right bank of the Kama helps identify Maslovka in photographs. Earlier records also call the village Bogoslovskoye. Local crafts linked clay to both buildings and pottery."
 ],
 "events": [
  [
   [
    "Первая половина XVII века",
    "Early 1600s"
   ],
   [
    "На месте старого селения",
    "An earlier settlement"
   ],
   [
    "Масловка возникла там, где уже жили люди во времена Казанского ханства.",
    "Maslovka grew on the site of a settlement dating to the Kazan Khanate."
   ]
  ],
  [
   [
    "1753",
    "1753"
   ],
   [
    "Храм над Камой",
    "A church above the Kama"
   ],
   [
    "На средства Ивана Родионова построили церковь Иоанна Богослова. Кирпичный храм стал приметой села.",
    "Ivan Rodionov funded the Church of St John the Theologian. The brick building became a village landmark."
   ]
  ],
  [
   [
    "XIX век",
    "19th century"
   ],
   [
    "Глина и рыбные ловли",
    "Clay and fishing grounds"
   ],
   [
    "Жители делали глиняную посуду, а рыбаки арендовали места для лова. В 1868 году в селе открылась земская школа.",
    "Villagers made pottery and fishers leased fishing grounds. A local council school opened in 1868."
   ]
  ],
  [
   [
    "С 2005 года",
    "Since 2005"
   ],
   [
    "Возвращение храма",
    "Restoration"
   ],
   [
    "Началось восстановление здания, закрытого в советские годы.",
    "Restoration began on the church, which had closed during the Soviet period."
   ]
  ]
 ],
 "voice": [
  "Как менялся кирпичный фасад",
  "A changing brick façade",
  "https://www.tatmitropolia.ru/hramy_tatarstana/kazan_eparhiya/rybno-slobodinskoe/?id=73080"
 ],
 "credit": [
  "Татарстанская митрополия · описание храма",
  "Tatarstan Metropolia · building history"
 ],
 "testimony": [
  "В начале XX века стены оштукатурили. Часть фигурных деталей кладки при этом исчезла. Нынешний фасад хранит следы нескольких перестроек.",
  "The walls were plastered in the early 20th century. Some decorative brickwork disappeared in the process. The façade reflects several stages of alteration."
 ],
 "photo": [
  "Церковь Иоанна Богослова",
  "Church of St John the Theologian",
  "https://sobory.ru/article/?object=21383"
 ],
 "photoText": [
  "В каталоге есть снимки разных лет. Сравните наличники, цвет стен и состояние колокольни.",
  "The catalogue includes views from different years. Compare the window surrounds, wall colour and condition of the bell tower."
 ],
 "study": [
  "Островные стоянки",
  "The Ostrovnye sites",
  "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/rybno-slobodskij-rajon-1/maslovka"
 ],
 "studyText": [
  "У Масловки известны стоянки позднего бронзового века. На одном из местонахождений есть также следы неолита. Энциклопедия описывает несколько памятников в окрестностях села.",
  "Several Late Bronze Age sites lie near Maslovka. One locality also preserves Neolithic evidence. The records cover the wider village surroundings."
 ],
 "science": [
  "Tatarica · Масловка",
  "Tatarica · Maslovka"
 ],
 "field": [
  "С какого места на берегу виден храм? Сравните силуэт на фоне неба с фотографиями из каталога.",
  "From where on the bank can you see the church? Compare its outline against the sky with the catalogue photographs."
 ],
 "photoLabel": [
  "Фотографии храма",
  "Church photographs"
 ],
 "topic": [
  "Археология",
  "Archaeology"
 ],
 "voiceType": [
  "Архитектура",
  "Architecture"
 ]
},
{
 "id": "urman",
 "hash": "#tw-memory-urman",
 "name": [
  "Urman Camp",
  "Urman Camp"
 ],
 "point": [
  56.0245,
  48.904025
 ],
 "site": "https://urman.camp/",
 "pointSrc": "https://broni.travel/respublika-tatarstan/zelenodolskij-rajon/glemping-urman-camp-urman-kemp-bolshoj-kulbash/",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/zelenodolskij-rajon-1/bolshoj-kulbash",
 "title": [
  "Большой Кульбаш",
  "Bolshoy Kulbash"
 ],
 "district": [
  "Зеленодольский район",
  "Zelenodolsk District"
 ],
 "address": [
  "окрестности села",
  "village outskirts"
 ],
 "near": [
  56.02861,
  48.88056
 ],
 "landmark": [
  "Б. Кульбаш",
  "Bolshoy Kulbash"
 ],
 "nearSrc": "https://www.komandirovka.ru/cities/bolshoy-kulbash/",
 "intro": [
  "От лесных домиков Urman Camp до Большого Кульбаша — около полутора километров по прямой. В старых описаниях село на Петьялке встречается под именем Сентяк. Плотники работали с деревом, а из лыка мастера плели рогожу и кули.",
  "Urman Camp stands about a kilometre and a half from the village as the crow flies. Older records call this settlement on the Petyalka Sentyak. Carpenters worked timber, while other villagers wove bast mats and sacks."
 ],
 "events": [
  [
   [
    "Вторая половина XVII века",
    "Late 1600s"
   ],
   [
    "Поселение на Петьялке",
    "Beside the Petyalka"
   ],
   [
    "К этому времени относят основание села. Название Сентяк помогает искать его в старых документах.",
    "The village dates to this period. Sentyak is a useful name to look for in early records."
   ]
  ],
  [
   [
    "1803",
    "1803"
   ],
   [
    "Мечеть и приход",
    "Mosque and parish"
   ],
   [
    "В селе образовали мусульманский приход и построили мечеть.",
    "A Muslim congregation was established and a mosque built in the village."
   ]
  ],
  [
   [
    "1909",
    "1909"
   ],
   [
    "Уроки в медресе",
    "At the madrasa"
   ],
   [
    "В медресе учились 30 мальчиков и 20 девочек. В то время в селе работали две ветряные мельницы и кузница.",
    "Thirty boys and twenty girls studied at the madrasa. Two windmills and a smithy served the village around this time."
   ]
  ],
  [
   [
    "1930",
    "1930"
   ],
   [
    "Сельское хозяйство",
    "Collective farming"
   ],
   [
    "В селе появился колхоз «Урал». Позднее хозяйства в округе занимались птицеводством и овощеводством.",
    "The Ural collective farm was formed. Poultry and vegetable farms later operated in the area."
   ]
  ]
 ],
 "voice": [
  "Три имени одного села",
  "Three names for one village",
  "https://fpd.tatarstan.ru/file/fpd/File/%D0%97%D0%B5%D0%BB%D0%B5%D0%BD%D0%BE%D0%B4%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%B8%D0%B9%20%D1%80%D0%B0%D0%B9%D0%BE%D0%BD.%20%D0%AF%D1%88%D0%B5%D0%BB%20%D2%AE%D0%B7%D3%99%D0%BD%20%D1%80%D0%B0%D0%B9%D0%BE%D0%BD%D1%8B.pdf#page=1"
 ],
 "credit": [
  "Двуязычный каталог названий РТ · PDF",
  "Bilingual place names of Tatarstan · PDF"
 ],
 "testimony": [
  "В татарском названии Олы Күлбаш первое слово означает «большой». На современной карте ему соответствует Большой Кульбаш. В дореволюционных записях полезно проверить и вариант Сентяк.",
  "The first word of the Tatar name Олы Күлбаш means “large”. Maps in Russian use Bolshoy Kulbash. Records from before 1917 may also use Sentyak."
 ],
 "photo": [
  "Село в архиве Panoramio",
  "The village in the Panoramio archive",
  "https://www.komandirovka.ru/cities/bolshoy-kulbash/"
 ],
 "photoText": [
  "Снимок хранится в фотокаталоге села. Точная дата съёмки в карточке не указана.",
  "A village photo survives in a catalogue that credits Panoramio. The entry does not specify when it was taken."
 ],
 "study": [
  "Ремёсла лесного края",
  "Woodland crafts",
  "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/zelenodolskij-rajon-1/bolshoj-kulbash"
 ],
 "studyText": [
  "В историческом описании рядом с земледелием и животноводством перечислены пчеловодство, плотницкое дело и плетение рогож. Так лес обеспечивал село материалом для строительства и упаковки урожая.",
  "The historical record lists beekeeping, carpentry and mat weaving alongside farming. Woodland supplied materials for building and for packing the harvest."
 ],
 "science": [
  "Tatarica · Большой Кульбаш",
  "Tatarica · Bolshoy Kulbash"
 ],
 "field": [
  "Где при въезде в село лес сменяется полями? Обратите внимание на деревянные ворота и хозяйственные постройки.",
  "Where does forest give way to fields on the approach to the village? Look for wooden gates and farm buildings."
 ],
 "photoLabel": [
  "Фотоархив",
  "Photo archive"
 ],
 "topic": [
  "Промыслы",
  "Crafts"
 ],
 "voiceType": [
  "Топонимика",
  "Place names"
 ]
},
{
 "id": "geometria",
 "hash": "#tw-memory-geometria",
 "name": [
  "Геометрия",
  "Geometry Glamp"
 ],
 "point": [
  55.5584,
  49.3166
 ],
 "site": "https://geoglamp.ru/contacts",
 "pointSrc": "https://tudano.pro/glemping/glemping-geometriya/",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/laishevskij-rajon-1/kirbi",
 "title": [
  "Кирби",
  "Kirbi"
 ],
 "district": [
  "Лаишевский район",
  "Laishevsky District"
 ],
 "address": [
  "ул. Татарстан, 5",
  "5 Tatarstan Street"
 ],
 "near": [
  55.560815,
  49.316332
 ],
 "landmark": [
  "Село Кирби",
  "Kirbi village"
 ],
 "nearSrc": "https://yandex.com/maps/geo/selo_kirbi/53101120/",
 "intro": [
  "У озера в Кирби стоят геокупола. В старой части села, на улице Горького, над деревянной мечетью поднимается восьмигранный минарет. Две формы помогают увидеть, как менялся облик села.",
  "Geodesic domes stand by the lake at Kirbi. In the old village, an octagonal minaret rises above the wooden mosque on Gorky Street. The two shapes frame a walk through the village’s history."
 ],
 "events": [
  [
   [
    "Казанское ханство",
    "Kazan Khanate"
   ],
   [
    "Село у Мёши",
    "Near the Myosha"
   ],
   [
    "История Кирби прослеживается до времён ханства. От села до Мёши около трёх километров.",
    "Records of Kirbi go back to the Khanate. The village is about three kilometres from the Myosha River."
   ]
  ],
  [
   [
    "1873–1908",
    "1873–1908"
   ],
   [
    "Две постройки",
    "Two buildings"
   ],
   [
    "По данным энциклопедии, мечеть 1873 года сгорела в 1907-м. В следующем году купец С. С. Губайдуллин оплатил строительство новой.",
    "Tatarica dates the earlier mosque to 1873. It burnt down in 1907, and merchant S. S. Gubaydullin funded a replacement the next year."
   ]
  ],
  [
   [
    "Начало XX века",
    "Early 1900s"
   ],
   [
    "Мельница и медресе",
    "A mill and a madrasa"
   ],
   [
    "В селе действовали медресе, ветряная мельница и шесть торговых лавок.",
    "The village had a madrasa, a windmill and six small shops."
   ]
  ],
  [
   [
    "2009",
    "2009"
   ],
   [
    "Школьный музей",
    "A school museum"
   ],
   [
    "В школе открылся музей боевой славы и военно-морского флота. Его основал Ш. Х. Сунгатов.",
    "Sh. Kh. Sungatov founded a museum of military and naval history at the school."
   ]
  ]
 ],
 "voice": [
  "Краски деревянной мечети",
  "The colours of the mosque",
  "https://laishevskyi.ru/news/kultura/piat-xramov-laisevskogo-raiona-stanut-obieektami-kulturnogo-naslediia"
 ],
 "credit": [
  "Районная газета · наследие Лаишевского района",
  "District newspaper · local heritage"
 ],
 "testimony": [
  "В описании памятника районная газета обращает внимание на сочетание нескольких цветов на деревянных фасадах. Восьмигранный минарет реставрировали в 1990-е годы.",
  "The district newspaper draws attention to the colours on the wooden façades. The octagonal minaret was restored in the 1990s."
 ],
 "photo": [
  "Деревянная мечеть",
  "The wooden mosque",
  "https://kazan.travel/news/ekspress-novosti/5-novykh-obektov-kulturnogo-naslediya-laishevskogo-rayona/"
 ],
 "photoText": [
  "Первый объект в обзоре — мечеть на улице Горького. Высоту её минарета меняли несколько раз. Снимок предоставил Комитет РТ по охране объектов культурного наследия.",
  "The first building in the survey is the mosque on Gorky Street. The height of its minaret changed several times. The photo comes from Tatarstan’s heritage protection committee."
 ],
 "study": [
  "Крестьянские семьи в 1932 году",
  "Village families in 1932",
  "https://tatarica.org/ru/razdely/biblioteka-tatarika/nauchnyj-tatarstan/2021/osobennosti-kollektivizacii-v-rajonah-tassr-na-primere-raskulachivaniya-krestyan-sela-kirbi-laishevskogo-rajona"
 ],
 "studyText": [
  "А. Б. Насибуллина изучила архивные документы 1932 года о раскулачивании крестьян Кирби. По материалам одного села исследовательница показывает последствия коллективизации для местных хозяйств.",
  "A. B. Nasibullina studied 1932 records of the dispossession of peasant families in Kirbi. Her case study traces the effects of collectivisation on village households."
 ],
 "science": [
  "«Научный Татарстан» · 2021",
  "Scientific Tatarstan · 2021"
 ],
 "field": [
  "Сравните силуэты купола и минарета. На какой улице башня впервые становится видна над крышами домов?",
  "Compare the outlines of a dome and the minaret. On which street does the tower first appear above the rooftops?"
 ],
 "photoLabel": [
  "Фотография",
  "Photograph"
 ],
 "topic": [
  "Архив",
  "Archives"
 ],
 "voiceType": [
  "Архитектура",
  "Architecture"
 ]
},
{
 "id": "lebedino",
 "hash": "#tw-memory-lebedino",
 "name": [
  "Lebedino ECO",
  "Lebedino ECO"
 ],
 "point": [
  55.23,
  49.8162
 ],
 "site": "https://lebedino.ru/contacts/",
 "pointSrc": "https://tudano.pro/glemping/glemping-lebedino-eco/",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/alekseevskij-rajon/lebedino",
 "title": [
  "Лебедино",
  "Lebedino"
 ],
 "district": [
  "Алексеевский район",
  "Alekseyevsky District"
 ],
 "address": [
  "берег Камы",
  "Kama riverbank"
 ],
 "near": [
  55.225505,
  49.835626
 ],
 "landmark": [
  "Троицкий храм",
  "Trinity Church"
 ],
 "nearSrc": "https://sobory.ru/article/?object=22169",
 "intro": [
  "У нынешнего Лебедина две истории. Старое и Новое Лебедино долго существовали рядом. В документах у каждого села были свои имена, а в 1930-е годы они стали одним селом.",
  "Today’s Lebedino has two histories. Old and New Lebedino stood side by side for generations. Each had its own names in the records until they merged in the 1930s."
 ],
 "events": [
  [
   [
    "Середина XVII века",
    "Mid-1600s"
   ],
   [
    "Старое Лебедино",
    "Old Lebedino"
   ],
   [
    "Возникло первое из двух сёл. В следующем столетии его называли также Новая Пановка и Русские Шигалки.",
    "The older settlement was founded. In the following century records also called it Novaya Panovka and Russkiye Shigalki."
   ]
  ],
  [
   [
    "XVIII век",
    "18th century"
   ],
   [
    "Сластиха",
    "Slastikha"
   ],
   [
    "Появилось Новое Лебедино. В старых источниках оно встречается под названием Сластиха.",
    "New Lebedino was established. Early sources also refer to it as Slastikha."
   ]
  ],
  [
   [
    "1877–1884",
    "1877–1884"
   ],
   [
    "Храм и школа",
    "Church and school"
   ],
   [
    "Прихожане Старого Лебедина собрали деньги на деревянную Троицкую церковь. Через семь лет открылась школа Братства святителя Гурия.",
    "Old Lebedino parishioners paid for a wooden Trinity Church. Seven years later the Brotherhood of St Guriy opened a school."
   ]
  ],
  [
   [
    "1930-е годы",
    "1930s"
   ],
   [
    "Одна точка на карте",
    "One name on the map"
   ],
   [
    "Два села объединили. Теперь прежние названия помогают различать их в архивных записях.",
    "The villages merged. The older names help distinguish them in archival records."
   ]
  ]
 ],
 "voice": [
  "Новые дома на берегу",
  "New houses by the river",
  "https://www.tatar-inform.ru/news/tkackii-cex-glemping-i-xram-s-kolokolom-tri-tonny-cto-posmotret-v-poselke-alekseevskoe-5898196"
 ],
 "credit": [
  "«Татар-информ» · репортаж из района",
  "Tatar-inform · district report"
 ],
 "testimony": [
  "Руководитель глэмпинга Ильнур Гимадеев рассказал журналистам о планах обустроить пляж. В репортаже сохранилось описание первых двух типов домов — с крутой крышей до земли и в скандинавском стиле.",
  "Manager Ilnur Gimadeyev told reporters about plans for a beach. Their account describes two kinds of cabins at the time of the visit, steep-roofed A-frames and Scandinavian-style houses."
 ],
 "photo": [
  "Утраченная Троицкая церковь",
  "The lost Trinity Church",
  "https://sobory.ru/article/?object=36088"
 ],
 "photoText": [
  "В 2012 году в новой церкви пересняли фотографию прежней. Старое здание утрачено. Нынешнюю деревянную церковь построили неподалёку в 2008–2012 годах.",
  "A photograph of the lost church was copied inside the new one in 2012. The present wooden church was built nearby between 2008 and 2012."
 ],
 "study": [
  "Находки у села",
  "Finds near the village",
  "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/alekseevskij-rajon/lebedino"
 ],
 "studyText": [
  "В окрестностях Лебедина известны памятники неолита и бронзового века. Их описывает Татарская энциклопедия. В школе с 1999 года работает краеведческий музей.",
  "The Tatar Encyclopaedia records Neolithic and Bronze Age sites around Lebedino. The school has had a local history museum since 1999."
 ],
 "science": [
  "Tatarica · Лебедино",
  "Tatarica · Lebedino"
 ],
 "field": [
  "Сравните старую фотографию с нынешней церковью. Как менялись пропорции колокольни и крыши?",
  "Compare the archival photograph with the present church. How have the proportions of the bell tower and roof changed?"
 ],
 "photoLabel": [
  "Архивный снимок",
  "Archive photograph"
 ],
 "topic": [
  "Археология",
  "Archaeology"
 ],
 "voiceType": [
  "У берега",
  "On the waterfront"
 ]
},
{
 "id": "tarlovka",
 "hash": "#tw-memory-tarlovka",
 "name": [
  "Тарловка",
  "Tarlovka"
 ],
 "point": [
  55.753164,
  52.324682
 ],
 "site": "https://tarlovka-glemping.clients.site/",
 "pointSrc": "https://glampingi.ru/glamping/glemping-tarlovka",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/elabuzhskij-rajon/tarlovka",
 "title": [
  "Тарловка",
  "Tarlovka"
 ],
 "district": [
  "Елабужский район",
  "Yelabuga District"
 ],
 "address": [
  "у Санаторной улицы",
  "near Sanatornaya Street"
 ],
 "near": [
  55.75466,
  52.325564
 ],
 "landmark": [
  "Остановка",
  "Bus stop"
 ],
 "nearSrc": "https://pravo.tatarstan.ru/file/npa/2023-11/1311692/npa_1311693.pdf#page=7",
 "intro": [
  "От остановки «Тарловка» начинается знакомство с Санаторной улицей. Её название хранит историю берега, где сначала стояла купеческая дача, затем открылся санаторий, а в годы войны лечили раненых.",
  "The Tarlovka bus stop marks Sanatornaya Street. Its name recalls the sequence of buildings and uses along this bank, from a merchant’s summer house to a sanatorium and a wartime hospital."
 ],
 "events": [
  [
   [
    "XIX век",
    "19th century"
   ],
   [
    "Чёрный Ключ",
    "Chyorny Klyuch"
   ],
   [
    "На правом берегу Камы упоминается починок Тарловка Новая. Его второе название — Чёрный Ключ. Местные жители делали кирпич.",
    "A small settlement called Novaya Tarlovka, also known as Chyorny Klyuch, appears in records. Residents made bricks."
   ]
  ],
  [
   [
    "Начало XX века",
    "Early 1900s"
   ],
   [
    "Дача Стахеева",
    "Stakheyev’s summer house"
   ],
   [
    "Купец Д. А. Стахеев построил для своей семьи дачу. В начале 1920-х здесь устроили дом отдыха для рабочих Бондюжского химического завода.",
    "Merchant D. A. Stakheyev built a summer house for his family. In the early 1920s it became a holiday home for workers at the Bondyuga chemical plant."
   ]
  ],
  [
   [
    "1928",
    "1928"
   ],
   [
    "Санаторный берег",
    "A sanatorium on the bank"
   ],
   [
    "Дом отдыха преобразовали в санаторий «Тарловский». Здесь применяли кумысолечение.",
    "The holiday home became the Tarlovsky Sanatorium. Its treatments included fermented mare’s milk, or kumys."
   ]
  ],
  [
   [
    "1941–1945",
    "1941–1945"
   ],
   [
    "Госпиталь № 4089",
    "Hospital No. 4089"
   ],
   [
    "В санатории разместили эвакогоспиталь. По данным энциклопедии, лечение здесь прошли около десяти тысяч человек.",
    "The sanatorium became an evacuation hospital. According to Tatarica, around ten thousand patients received treatment there."
   ]
  ]
 ],
 "voice": [
  "Мастерские при госпитале",
  "Hospital workshops",
  "https://rmbic.tatarstan.ru/file/rmbic/File/2%2822%29.pdf#page=60"
 ],
 "credit": [
  "«Подвиг медиков Татарии» · госпиталь № 4089, PDF",
  "Medical Workers of Tataria · Hospital No. 4089, PDF"
 ],
 "testimony": [
  "В госпитале на 300 коек работали два отделения. Для трудотерапии открыли столярную, сапожную и валяльную мастерские. Справочник сохранил и имена врачей, руководивших госпиталем.",
  "The 300-bed hospital had two departments. Patients took part in occupational therapy in woodworking, shoemaking and felt-making workshops. A medical history volume records the names of the doctors in charge."
 ],
 "photo": [
  "Деревянный корпус в 1950-е",
  "The wooden building in the 1950s",
  "https://rmbic.tatarstan.ru/file/rmbic/File/2%2822%29.pdf#page=60"
 ],
 "photoText": [
  "В разделе о госпитале № 4089 есть снимок послевоенного санатория. На фасаде видна резьба, на крыльце стоят две сотрудницы в белых халатах.",
  "The section on Hospital No. 4089 includes a post-war photograph of the sanatorium. Look for the carved woodwork and two staff members in white coats on the steps."
 ],
 "study": [
  "Воинское захоронение",
  "The wartime burial ground",
  "https://mincult.tatarstan.ru/file/pub/pub_338697.pdf#page=20"
 ],
 "studyText": [
  "Историко-культурная экспертиза описывает захоронение умерших от ран в госпитале санатория «Тарловский». Памятное место находится на территории национального парка «Нижняя Кама».",
  "A heritage assessment documents the graves of soldiers who died of their wounds at the hospital. The memorial site is in Nizhnyaya Kama National Park."
 ],
 "science": [
  "Минкультуры РТ · акт экспертизы, PDF",
  "Tatarstan Ministry of Culture · assessment, PDF"
 ],
 "field": [
  "Найдите на указателях название Санаторной улицы. Какие ещё слова на карте напоминают о прежнем назначении берега?",
  "Look for the name Sanatornaya on street signs. Which other names on the map recall the former uses of this riverside?"
 ],
 "photoLabel": [
  "Фотоархив · PDF",
  "Archive photograph · PDF"
 ],
 "topic": [
  "Военная история",
  "Wartime history"
 ],
 "voiceType": [
  "Из фондов",
  "From the archives"
 ]
},
{
 "id": "bushido",
 "hash": "#tw-memory-bushido",
 "name": [
  "Бушидо Парк",
  "Bushido Park"
 ],
 "point": [
  54.7004,
  52.6563
 ],
 "site": "https://glamping116.ru/",
 "pointSrc": "https://tudano.pro/glemping/glemping-bushido-park-karabash/",
 "history": "https://tatarica.org/ru/razdely/municipalnye-obrazovaniya/municipalnye-rajony/bugulminskij-rajon/karabash",
 "title": [
  "Карабашское водохранилище",
  "Karabash Reservoir"
 ],
 "district": [
  "Бугульминский район",
  "Bugulminsky District"
 ],
 "address": [
  "у посёлка Карабаш",
  "near Karabash"
 ],
 "near": [
  54.695461,
  52.57595
 ],
 "landmark": [
  "Карабаш",
  "Karabash"
 ],
 "nearSrc": "https://ruskarty.ru/karabash-bugulminskiy-rayon-respublika-tatarstan",
 "intro": [
  "Карабашским морем местные жители называют водохранилище на Бугульминском Зае. Воду здесь собирали для нефтяных промыслов. Теперь на берегу работают базы отдыха, среди них «Бушидо Парк».",
  "Locals call this stretch of the Bugulminsky Zay the Karabash Sea. The reservoir supplied the oilfields. Today its shores also host holiday camps, including Bushido Park."
 ],
 "events": [
  [
   [
    "Начало XVIII века",
    "Early 1700s"
   ],
   [
    "На пересечении дорог",
    "At a crossroads"
   ],
   [
    "Торговые и военные пути у Карабаша стали частью Оренбургского тракта.",
    "Trade and military routes near Karabash became part of the Orenburg road."
   ]
  ],
  [
   [
    "1748",
    "1748"
   ],
   [
    "Карабаш в документах",
    "Karabash in the records"
   ],
   [
    "К этому году относится известное письменное упоминание посёлка. Само поселение возникло раньше.",
    "A written record mentions Karabash in this year. The settlement predates it."
   ]
  ],
  [
   [
    "1957",
    "1957"
   ],
   [
    "Новая береговая линия",
    "A new shoreline"
   ],
   [
    "На Зае выше посёлка создали водохранилище. В том же году Карабаш получил статус посёлка городского типа.",
    "A reservoir was formed upstream on the Zay. Karabash became an urban-type settlement that year."
   ]
  ],
  [
   [
    "Сегодня",
    "Today"
   ],
   [
    "Отдых у воды",
    "Staying by the water"
   ],
   [
    "На берегу «Бушидо Парк» установил геокупола. Отсюда видно, как водоём вытянут вдоль речной долины.",
    "Bushido Park’s domes overlook the long stretch of water following the river valley."
   ],
   "site"
  ]
 ],
 "voice": [
  "Кто проверял бетон",
  "Who tested the concrete?",
  "https://bugulma-tatarstan.ru/news/news/istoriia-poiavleniia-karabasskogo-vodoxranilishha"
 ],
 "credit": [
  "Света Андреева · история строительства",
  "Sveta Andreyeva · construction history"
 ],
 "testimony": [
  "По рассказу районной газеты, жительница Карабаша Мария Лупандина во время строительства проверяла в лаборатории качество бетона. Женщины из посёлка также вручную переносили камни для стройки.",
  "The district newspaper records how local resident Maria Lupandina tested concrete in a laboratory during construction. Women from the settlement also carried stones to the site by hand."
 ],
 "photo": [
  "Карабашское море",
  "The Karabash Sea",
  "https://bugulma-tatarstan.ru/news/news/istoriia-poiavleniia-karabasskogo-vodoxranilishha"
 ],
 "photoText": [
  "В иллюстрированной публикации районной газеты собраны сведения о строительстве водохранилища и появлении зон отдыха.",
  "An illustrated district newspaper feature covers the construction of the reservoir and the development of recreation on its banks."
 ],
 "study": [
  "Вода для нефтяных пластов",
  "Water for the oilfields",
  "https://tatarica.org/ru/razdely/priroda/gidrograficheskaya-set/vodohranilisha/karabashskoe-vodohranilishe"
 ],
 "studyText": [
  "По данным Tatarica, длина водохранилища 8,7 км, наибольшая ширина 1,2 км. Воду закачивали за контур залежи, чтобы поддерживать давление в нефтяном пласте. В окрестностях Карабаша археологи также выявили древние стоянки и курганы.",
  "Tatarica gives the reservoir’s length as 8.7 km and its maximum width as 1.2 km. Water was injected around oil deposits to maintain pressure in the rock. Archaeologists also identified early campsites and burial mounds near Karabash."
 ],
 "science": [
  "Tatarica · Карабашское водохранилище",
  "Tatarica · Karabash Reservoir"
 ],
 "field": [
  "Посмотрите вдоль водоёма, затем поперёк. Где в очертаниях берегов читается прежняя долина реки?",
  "Look first along the water and then across it. Where can you still trace the old river valley in the shoreline?"
 ],
 "photoLabel": [
  "Фото и очерк",
  "Photo feature"
 ],
 "topic": [
  "Гидрология",
  "Hydrology"
 ],
 "voiceType": [
  "Люди стройки",
  "Construction workers"
 ]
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

nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px 8px}
nav a,nav b{justify-content:center;text-align:center;padding:7px 4px;margin:0;font-size:14px}
nav b{text-align:left;letter-spacing:.045em;font-size:13px}
nav select,nav .browse{display:none}
@media(max-width:930px){
 nav{display:grid;grid-template-columns:1fr 40px 40px;gap:5px}
 nav b{grid-column:1/-1;padding:0 0 6px}
 nav a{display:none}
 nav select,nav .browse{display:block;border:1px solid #baccc9;background:white;color:#174665;font:500 16px/1.25 Jost,Arial,sans-serif;border-radius:4px;min-width:0;height:42px;padding:0 9px;width:100%}
 nav .browse{font-size:22px}
}
.river{margin-top:22px;border-bottom:1px solid var(--rule)}
.river h3{font-size:32px}.river .era{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:14px 0 0}
.river{scroll-margin-top:16px}
.swipe{margin:12px 0 18px}
.map-help{max-width:100%;margin:0 0 12px;text-wrap:pretty}
.compare{--span:100%;--shift:0%;--dy:0%;--ht:100%;position:relative;isolation:isolate;overflow:hidden;background:#e8eee9;aspect-ratio:2080/1160;border-radius:5px;user-select:none;-webkit-user-select:none;color:#142233}
.compare[data-close]{--span:165%;--ht:165%;--shift:-21%;--dy:-33%}
.compare .face,.compare .scan,.compare .mapline,.compare .sheet,.compare .wiper{position:absolute;inset:0;height:100%;width:100%;display:block;pointer-events:none}
.compare .face{overflow:hidden;overflow:clip}
.compare .sheet{width:var(--span);height:var(--ht);left:var(--shift);top:var(--dy)}
.compare .before{clip-path:inset(0 calc(100% - var(--cut)) 0 0)}
.compare .scan{max-width:none}
.compare .course{stroke:#9e421c;stroke-width:2.5;stroke-dasharray:7 6;stroke-linecap:round;fill:none;vector-effect:non-scaling-stroke}
.compare .course.halo{stroke:#fff4dc;stroke-width:4.8;stroke-dasharray:none;opacity:.87}
.compare[data-no-lines] .mapline{display:none}
.compare .town,.compare .lake{position:absolute;transform:translate(-50%,-50%);font:500 clamp(14px,1.42cqw,20px)/1.07 Jost,Arial,sans-serif;text-align:center;white-space:nowrap;color:#1a3744;text-shadow:0 0 2px white,0 0 3px #fff,0 1px 5px white}
.compare .lake{font:italic clamp(17px,2.1cqw,28px)/1.2 Georgia,serif;color:#144254;letter-spacing:.02em;text-shadow:none}
.compare .pt{position:absolute;transform:translate(-50%,-50%);border-radius:50%;width:9px;height:9px;background:#1d4656;border:2px solid #fff}
.compare .main .pt{width:13px;height:13px;background:#91411f}
.compare .main .town{font-weight:500;font-size:clamp(16px,1.85cqw,25px);text-align:right;transform:translate(-100%,-50%);margin-left:-12px}
.compare[data-close] .extra{display:none}
.compare[data-close] .lake{left:62%!important;top:47%!important}
.compare .tributary{position:absolute;transform:translate(-50%,-50%);font:italic 500 clamp(14px,1.55cqw,22px)/1.2 Jost,Arial,sans-serif;color:#63301c;letter-spacing:.03em;text-shadow:0 0 3px #f7f3de,0 0 5px white}
.compare[data-no-lines] .tributary{display:none}
.compare .when,.compare .scale,.compare .north{position:absolute;display:block;pointer-events:none;line-height:1.15;background:#fffdf6;color:#183347;border-radius:3px;box-shadow:0 1px 8px #152b3c33}
.compare .when{top:14px;left:14px;color:#fff;font-size:16px;font-weight:500;padding:8px 14px;background:#71411f}
.compare .when.today{left:auto;right:14px;background:#174f60}
.compare .north{bottom:14px;right:14px;padding:6px;font-size:14px;text-align:center}
.compare .north svg{display:block;margin:2px auto 0}
.compare .scale{bottom:14px;left:14px;width:calc(var(--span) * .12019231);min-width:0;font-size:14px;text-align:center;padding:4px 0 6px}
.compare .scale:after{display:block;content:"";height:5px;border:solid #132d40;border-width:0 2px 2px;margin:1px 0 -4px}
.compare .wiper{pointer-events:auto;appearance:none;-webkit-appearance:none;border:0;margin:0;padding:0;background:transparent;cursor:ew-resize;touch-action:pan-y pinch-zoom;opacity:0;z-index:2}
.compare .wiper::-webkit-slider-thumb{-webkit-appearance:none;width:2px;height:100%}
.compare .wiper::-moz-range-thumb{width:2px;height:100%;border:0}
.compare .divider{position:absolute;bottom:0;top:0;left:var(--cut);width:3px;background:#fff;transform:translateX(-50%);box-shadow:0 0 0 1px #143b5070,0 0 7px #0a1c43aa;pointer-events:none}
.compare .knob{position:absolute;left:clamp(23px,var(--cut),100% - 23px);top:50%;transform:translate(-50%,-50%);width:46px;height:46px;background:#fff;border:2px solid #174665;color:#174665;box-shadow:0 2px 10px #102c4970;border-radius:50%;display:grid;place-items:center;pointer-events:none}
.compare .wiper:hover~.knob,.compare .wiper:active~.knob{color:white;background:#174665;border-color:#fff}
.compare .wiper:focus-visible~.knob{outline:3px solid #9d4420;outline-offset:2px}
.compare:has(.wiper:focus-visible){outline:3px solid #174665;outline-offset:3px}
.mapbar,.mapbar .modes,.mapbar label,.map-credit{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.mapbar{margin:12px 0 10px;justify-content:space-between}
.mapbar button,.mapbar label{min-height:42px;padding:6px 13px;font:500 15px/1.25 Jost,Arial,sans-serif}
.mapbar button{background:#fffefa;border:1px solid #bfcbc9;border-radius:4px;color:#174665}
.mapbar button:hover{background:#eff4f3}
.mapbar button[aria-pressed=true]{background:#174665;border-color:#174665;color:#fff}
.mapbar .modes{gap:5px}
.mapbar label{padding:4px 0;cursor:pointer;gap:7px;font-weight:400}
.mapbar input{accent-color:#174665;width:18px;height:18px;margin:0}
.mapbar label:before{order:1;content:'';width:30px;border-top:3px dashed #9e421c}
.mapbar .zoom{display:flex;align-items:center;gap:7px}
.map-note,.map-credit{font-size:14px;line-height:1.45;color:#43586a}
.map-credit{margin:7px 0 5px;gap:5px 14px}
.map-credit span{display:inline-flex;gap:5px 9px;flex-wrap:wrap}
.map-error{position:absolute;inset:0;background:#f4f1e9;padding:18px;z-index:3}
@container(max-width:890px){.compare[data-close] .minor,.compare[data-close] .lake{display:none}}
@container(max-width:790px){
 .mapbar{gap:4px 10px}.mapbar label{order:2}.mapbar .zoom{padding-inline:10px}
 .compare .extra{display:none}
}
@container(max-width:600px){
 .compare{aspect-ratio:1.12;--span:160.09852%;--shift:-13%}
 .compare[data-close]{--span:246.55172%;--shift:-45%;--ht:154%;--dy:-28%}
 .compare .when{top:9px;left:9px;font-size:14px;padding:6px 10px}.compare .when.today{right:9px}
 .compare .north{right:9px;bottom:9px}.compare .scale{left:9px;bottom:9px}
 .compare .minor,.compare .lake{display:none}
 .compare .main .town{font-size:15px;white-space:normal;max-width:6em;transform:translate(-100%,-100%);margin-left:-5px;margin-top:-10px!important}
 .compare .tributary{font-size:14px}
 .compare[data-close] .volga{top:64%!important;left:53.5%!important}
 .compare[data-close] .kama{top:34%!important;left:53%!important}
 .compare .knob{top:34%;height:40px;width:40px}
 .compare .course{stroke-width:2;stroke-dasharray:5 5}
 .compare .halo.course{stroke-width:3.8;stroke-dasharray:none}
 .mapbar button,.mapbar label{font-size:14px}
 .mapbar .modes{flex:1 0 100%;display:grid;grid-template-columns:1fr 1.28fr 1fr}
 .mapbar button{padding:6px 5px}.mapbar .zoom{order:3}
 .mapbar label:before{width:22px}
}
@container(max-width:355px){.mapbar .zoom{padding-inline:6px}.mapbar label:before{display:none}}
@media print{
 .swipe{break-inside:avoid}.map-help,.mapbar,.compare .knob,.compare .wiper{display:none}
 .compare{print-color-adjust:exact;-webkit-print-color-adjust:exact}
}
.river h4{font:600 23px/1.16 'Cormorant Garamond',Georgia,serif;margin:12px 0 8px}
.river .sub{background:#f4f1e9;padding:10px 14px;margin:3px 0 14px}
.river>p{max-width:84ch}
@container(max-width:660px){.river .era{grid-template-columns:1fr;gap:8px}}
@media print{nav,nav select,nav .browse{display:none}.river .era>div,.river .sub{break-inside:avoid}.hero{break-inside:avoid}}

.river{scroll-margin-top:84px}
.compare.local .marker-layer{z-index:1}
.compare.local .knob{z-index:1;top:72%}.compare.local.southern:not([data-close]) .knob{top:37%}
.compare.local .scale,.compare.local .north,.compare.local .when{z-index:1}
.compare.local .when{font-weight:400}
.compare.local .place-name[data-avoid]{visibility:hidden}
.compare.local .stay-mark span{font-weight:400}
.compare.local .scale{white-space:nowrap}
.map-note .ratio{white-space:nowrap}
@container(max-width:600px){
 .compare.local.southern:not([data-close]) .knob{top:37%}
}
@media print{.river .reading{break-inside:avoid}.river .map-credit{break-inside:avoid}}
.river .reading{font-size:17px;margin:10px 0;max-width:82ch}
.compare.local{--factor:1;--fit:1;--span:calc(var(--factor) * var(--fit) * 100%);--ht:calc(var(--factor) * 100%);--shift:clamp(calc(100% - var(--span)),calc(50% - var(--factor) * var(--fit) * var(--mx)),0%);--dy:clamp(calc(100% - var(--ht)),calc(50% - var(--factor) * var(--my)),0%)}
.compare.local[data-close]{--factor:1.7}
.compare.local .scale{width:calc(var(--span) * var(--ratio))}
.compare.local .town{font-size:clamp(14px,1.4cqw,19px);background:#fffcf1e6;border-radius:3px;padding:2px 5px;line-height:1.1;color:#133747;white-space:nowrap}
.compare.local .town.home{transform:translate(-50%,0);margin-top:14px;font-weight:500}
.compare.local .town.side{transform:translate(-10%,0);margin-top:17px}
.compare.local .town.west{transform:translate(-82%,0);margin-top:14px}
.compare.local .water-title{position:absolute;transform:translate(-50%,-50%);color:#144254;font:italic 20px Georgia,serif;text-align:center}
.compare.local[data-close] .extra,.compare.local[data-close] .water-title{display:none}
.compare.local .stay-mark i{position:absolute;transform:translate(-50%,-50%);width:16px;height:16px;background:#8e3917;border:2px solid #fffdf3;box-shadow:0 0 0 1px #783318,0 0 0 6px #fffaf578;border-radius:50%;font:500 clamp(14px,1.55cqw,18px)/1.25 Jost,Arial,sans-serif}
.compare.local .stay-mark span{position:absolute;bottom:22px;left:50%;transform:translateX(-35%);background:#753515;color:white;padding:4px 9px;white-space:nowrap;border:1px solid #fff9eb;border-radius:4px;box-shadow:0 1px 5px #12263b33}
.compare.local[data-no-mark] .stay-mark{display:none}
.mapbar .show-site:before{width:12px;height:12px;border:2px solid #fff;box-shadow:0 0 0 1px #873a13;border-radius:50%;background:#8e3917}
.mapbar .show-site,.mapbar .show-river{gap:8px}
@container(max-width:900px){.compare.local .extra,.compare.local .water-title{display:none}}
@container(max-width:600px){
 .compare.local{--fit:1.6009852}
 .compare.local[data-close]{--factor:1.52}
 .compare.local .town{font-size:14px}
 .compare.local .town.home,.compare.local .town.side,.compare.local .town.west{transform:translate(-50%,0);max-width:9em;white-space:normal}
 .compare.local .stay-mark span{transform:translateX(-50%)}
 .compare.local .knob{top:72%}
 .compare.local .stay-mark i{height:14px;width:14px}
 .compare.local .scale{font-size:13px}
 .mapbar.local{justify-content:flex-start;gap:4px 15px}
 .mapbar.local .show-river{order:4}
 .mapbar.local .zoom{margin-left:auto}
 .river h3{font-size:27px}
}

[hidden]{display:none!important}
@container(max-width:710px){.view{display:none}.deck{grid-template-columns:1fr}.lead{font-size:16px}.actions{gap:6px}.actions button,.actions a{font-size:14px;padding:7px 10px}.story{padding-left:17px}.row{gap:5px}h3{font-size:25px}}
@media(max-width:640px){nav b{flex:0 0 100%}nav{gap:5px}nav a{font-size:14px;padding:6px 9px;justify-content:center;flex:auto}.tabs button{font-size:14px;padding:7px 10px}}
@media print{body{margin:0}nav,.actions,.tabs,.marks,.art{display:none}article{border:0;padding:0}.deck{display:block}h2{font-size:30px}.story,aside,details,figure{break-inside:avoid}.layer{max-width:360px}summary{display:block}.sources{font-size:12px}}
`;


// Both images use the same Web Mercator grid. Only the clip moves when comparing.
const mapAssets=new URL('media/',document.currentScript?.src||document.baseURI);
// Coordinates refer to the registered Web Mercator images (2080 × 1160).
// Only the selected stay is loaded. The current marker always uses the directory point.
const sources46={
 kazan:['https://tat-map.ru/topograf/USSR1946/1-N-39_Kazan_1946.jpg','Казанский картограф · 1-N-39','Kazanskiy Kartograf · 1-N-39'],
 east:['https://tat-map.ru/topograf/USSR1946/2-N-39_Chistopol_1946.jpg','Чистополь · 2-N-39','Chistopol · 2-N-39'],
 tassr:['https://etomesto.com/map-kazan_tassr-1946-part1/','Карта Татарской АССР · Это Место','Map of the Tatar ASSR · Eto Mesto'],
 ussr:['https://elib.rgo.ru/handle/123456789/236722','Карта СССР · лист 11 · РГО','Map of the USSR · Sheet 11 · Russian Geographical Society']
};
const stays46={
 aksu:{
  view:[48.744,55.908,15,5],source:['kazan'],
  title:['От Бело-Безводного к Раифскому озеру','From Belo-Bezvodnoye to Lake Raifa'],
  read:['Найдите Бело-Безводное у кромки леса. К юго-западу Сумка проходит через Раифское озеро. Сравните очертания леса между селом и озером.','Find Belo-Bezvodnoye at the edge of the forest. The Sumka flows through Lake Raifa to the southwest. Compare the forest edge between the village and the lake.'],
  labels:[[1120,436,'Бело-Безводное','Belo-Bezvodnoye'],[977,625,'Раифа','Raifa'],[1652,808,'Осиново','Osinovo'],[568,852,'Айша','Aysha'],[824,312,'Маевка','Mayevka'],[1485,190,'Ивановское','Ivanovskoye']]
 },
 utrau:{
  view:[48.77,55.795,16,5],source:['kazan'],water:'kujbyshevskoe',
  title:['Волга между Октябрьским и Свияжском','The Volga between Oktyabrsky and Sviyazhsk'],
  read:['На старой карте найдите место, где Свияга впадала в Волгу. Переведите ползунок влево и посмотрите, как залив окружил Свияжск.','Find where the Sviyaga joined the Volga on the old map. Drag left to see how the bay came to surround Sviyazhsk.'],
  labels:[[1117,315,'Октябрьский','Oktyabrsky'],[602,742,'Свияжск','Sviyazhsk'],[685,286,'Васильево','Vasilyevo'],[1539,409,'Юдино','Yudino'],[941,878,'Иннополис','Innopolis'],[1335,694,'Набережные Моркваши','Naberezhnye Morkvashi'],[1873,764,'Верхний Услон','Verkhny Uslon']],
  line:'M-10 383 C180 435 324 322 475 454 S736 494 816 449 C882 393 1010 471 1018 543 S1090 654 1320 644 S1573 633 1733 643 C1898 649 1922 741 1919 851 S1950 1036 2060 1180'
 },
 minger:{
  view:[50.32,56.023,14,5],source:['tassr'],
  title:['Мингер и дорога в Богатые Сабы','Minger and the road to Bogatye Saby'],
  read:['Найдите Мингер в центре карты и Богатые Сабы к востоку от него. Сравните дорогу между ними с современным маршрутом.','Look for Мингер on the 1946 map of the Tatar ASSR. Find Bogatye Saby to the east and compare the road between the two settlements with the route today.'],
  labels:[[1053,593,'Мингер','Minger'],[1603,678,'Богатые Сабы','Bogatye Saby'],[1158,381,'Тимершик','Timershik'],[819,436,'Новый Мичан','Novy Michan'],[811,858,'Большой Шинар','Bolshoy Shinar'],[1485,1034,'Средние Сабы','Sredniye Saby'],[435,337,'Верхний Симет','Verkhny Simet']]
 },
 maslovka:{
  view:[50.013,55.399,17,5],source:['kazan','east'],water:'kujbyshevskoe',
  title:['Излучина Камы у Масловки','The bend of the Kama at Maslovka'],
  read:['Проследите поворот Камы от Рыбной Слободы к Сорочьим Горам. На стыке двух старых листов видны протоки и пойменные озёра. Найдите на современной карте мост через водохранилище.','Follow the bend from Rybnaya Sloboda to Sorochyi Gory. Look for channels and floodplain lakes where the two old sheets meet. Find the bridge across the reservoir on the modern map.'],
  labels:[[960,311,'Масловка','Maslovka'],[1514,151,'Рыбная Слобода','Rybnaya Sloboda'],[840,733,'Сорочьи Горы','Sorochyi Gory'],[1762,747,'Саконы','Sakony'],[1573,1055,'Лебяжье','Lebyazhye'],[337,776,'Шуран','Shuran'],[562,401,'Большая Елга','Bolshaya Yelga']],
  line:'M-10 730 C124 710 233 817 492 890 S757 978 847 935 Q915 899 926 794 C965 540 1066 551 1192 534 S1359 267 1540 248 C1643 226 1705 151 1769 183 S1925 298 2100 286'
 },
 urman:{
  view:[48.9,56.024,14,5],source:['tassr'],
  title:['Деревни вокруг Большого Кульбаша','Villages around Bolshoy Kulbash'],
  read:['Найдите Большой Кульбаш и соседний Юртыш. На карте 1946 года уместились даже небольшие деревни. Сравните, к каким из них по-прежнему ведут дороги из села.','Find Bolshoy Kulbash and nearby Yurtysh. Even small villages appear on the 1946 map. See which of them are still connected to the village by road.'],
  labels:[[970,546,'Большой Кульбаш','Bolshoy Kulbash'],[1156,399,'Юртыш','Yurtysh'],[1212,293,'Мемдель','Memdel'],[1185,787,'Бишня','Bishnya'],[751,664,'Большие Кургузи','Bolshiye Kurguzi'],[1772,529,'Большие Ковали','Bolshiye Kovali'],[617,906,'Большие Ключи','Bolshiye Klyuchi']]
 },
 geometria:{
  view:[49.311,55.56,15,5],source:['kazan'],
  title:['Кирби между озёрами и Мёшей','Kirbi between the lakes and the Mesha'],
  read:['На обоих слоях видно озеро у южной окраины Кирби. Сдвиньте ползунок на восток к долине Мёши и сравните изгибы реки у Караишева.','Look for the lake on the southern edge of Kirbi on both maps. Move the slider east to the Mesha valley and compare the bends near Karaishevo.'],
  labels:[[1065,571,'Кирби','Kirbi'],[1091,835,'Караишево','Karaishevo'],[1402,160,'Сокуры','Sokury'],[1752,463,'Каипы','Kaipy'],[1533,650,'Берёзовка','Beryozovka'],[548,756,'Никольское','Nikolskoye'],[687,607,'Сапуголи','Sapugoli']]
 },
 lebedino:{
  view:[49.739,55.247,15,5],source:['kazan'],water:'kujbyshevskoe',
  title:['От пойменных озёр до берега Лебедина','From floodplain lakes to the shore at Lebedino'],
  read:['К западу от Лебедина на старом листе видны цепочки озёр и узкие протоки. Переведите ползунок влево, чтобы увидеть, как близко вода подошла к селу.','West of Lebedino, the old sheet shows strings of lakes and narrow channels. Drag left to see how close the reservoir now comes to the village.'],
  labels:[[1407,731,'Лебедино','Lebedino'],[1060,912,'Берёзовая Грива','Beryozovaya Griva'],[1818,263,'Городок','Gorodok'],[1752,568,'Ивановский','Ivanovsky']],
  lake:[939,435,'Куйбышевское водохранилище','Kuybyshev Reservoir']
 },
 tarlovka:{
  view:[52.314,55.753,56,20],source:['ussr'],water:'nizhnekamskoe',
  title:['Кама у Тарловки и Набережных Челнов','The Kama at Tarlovka and Naberezhnye Chelny'],
  read:['Сравните узкое русло Камы выше Набережных Челнов с современным Нижнекамским водохранилищем. Ниже плотины найдите Елабугу у следующего изгиба реки.','Compare the narrow course of the Kama upstream from Naberezhnye Chelny with today’s Nizhnekamsk Reservoir. Look downstream from the dam for Yelabuga near the next bend.'],
  labels:[[1135,602,'Набережные Челны','Naberezhnye Chelny'],[749,571,'Елабуга','Yelabuga'],[483,802,'Нижнекамск','Nizhnekamsk'],[1038,299,'Менделеевск','Mendeleyevsk'],[1927,634,'Мензелинск','Menzelinsk'],[383,469,'Морты','Morty']],
  line:'M-5 924 C110 937 220 905 337 786 S390 604 467 690 S572 731 642 681 Q716 545 747 656 C819 758 937 691 996 678 S1086 610 1042 513 Q952 259 1075 378 C1325 494 1327 132 1455 160 S1702 250 1873 314 L2090 387'
 },
 bushido:{
  view:[52.56,54.768,42,15],source:['ussr'],water:'karabashskoe',
  title:['Карабаш до появления водохранилища','Karabash before the reservoir'],
  read:['Найдите Карабаш к юго-востоку от Альметьевска. На современной карте к востоку от посёлка видно узкое водохранилище на Бугульминском Зае. Чтобы рассмотреть его, нажмите «Приблизить».','Find Karabash southeast of Almetyevsk. Just east of the settlement, the modern map shows a narrow reservoir on the Bugulma Zay. Select “Zoom in” for a closer look.'],
  labels:[[1082,775,'Карабаш','Karabash'],[637,228,'Альметьевск','Almetyevsk'],[867,1026,'Лениногорск','Leninogorsk'],[1417,464,'Актюбинский','Aktyubinsky'],[1834,328,'Азнакаево','Aznakayevo'],[486,880,'Куакбаш','Kuakbash'],[1516,889,'Соколка','Sokolka']]
 }
};

const swipeState={cut:43,close:false,lines:true,pin:true};
const portMapHash='#tw-memory-port-map';
const mapPages=places.map(p=>p.hash+'-map');
const isStay=hash=>hashes.includes(hash)||mapPages.includes(hash)||hash===portMapHash;
function stayPoint(p,view){
 const [lng,lat,m]=view,rad=Math.PI/180;
 const unit=m/Math.cos(lat*rad),merc=y=>Math.asinh(Math.tan(y*rad));
 return [1040+6378137*(p.point[1]-lng)*rad/unit,580+6378137*(merc(lat)-merc(p.point[0]))/unit];
}
function mapStory(p,config){
 const id=p.hash.slice('#tw-memory-'.length);
 const extra=config.water?a('https://tatarica.org/ru/razdely/priroda/gidrograficheskaya-set/vodohranilisha/'+config.water+'-vodohranilishe',l('Tatarica · водохранилище','Tatarica · reservoir')):'';
 return `<section class="river" aria-labelledby="swipe-title">
 <div class="tag">${tr(p.name)} · ${l('1946 и сегодня','1946 and today')}</div>
 <h3 id="swipe-title">${tr(config.title)}</h3>
 ${riverMap(null,{...config,id,p,extra})}
 </section>`;
}
function riverMap(scan,site){
 const regional=site?.source[0]==='ussr';
 const scale=regional?l('1:2 500 000','1:2,500,000'):site?.source[0]==='tassr'?l('1:400 000','1:400,000'):l('1:300 000','1:300,000');
 const credits=site?site.source.map(k=>{const [url,ru,en]=sources46[k];return a(url,l(ru,en)+', 1946')}).join(''):a(scan,l('Казанский картограф · 1-N-39, 1946','Kazanskiy Kartograf · 1-N-39, 1946'));
 const [px,py]=site?stayPoint(site.p,site.view):[716,565.7];
 const coord=(x,y)=>`left:${x/20.8}%;top:${y/11.6}%`;
 const opts=site?`--mx:${px/20.8}%;--my:${py/11.6}%;--ratio:${site.view[3]*1000/(site.view[2]*2080)};`:'';
 const marker=site?`<div class="face marker-layer" aria-hidden="true"><div class="sheet stay-mark"><i style="${coord(px,py)}"><span>${tr(site.p.name)}</span></i></div></div>`:'';
 const modern=site?site.id+'-now.webp':'kama-osm.webp',past=site?site.id+'-1946.webp':'kama-1946.webp';
 const siteNote=site?[
   l('Метка показывает современное положение площадки на обеих картах.','The marker shows the present-day site on both maps.'),
   site.line?l('Пунктир обозначает примерное русло в 1946 году.','Dashes trace the approximate river course in 1946.'):'',
   l('Масштаб оригинала ','Original scale ')+'<span class="ratio">'+scale+'</span>.',
   regional?l('На обзорном листе смещения могут достигать нескольких километров.','Features on this regional sheet may be displaced by several kilometres.'):l('Мелкие детали могут не совпадать.','Small features may not align.')
 ].filter(Boolean).join(' '):'';

 const line=site?site.line:'M463 -4 C484 71 514 129 529 201 S559 316 621 362 C669 404 718 470 775 511 C804 539 837 535 874 572 C921 616 966 688 967 758 C974 865 882 957 813 1027 C767 1088 735 1115 650 1148 L568 1175 M1331 -4 C1324 28 1246 27 1265 109 C1275 149 1342 262 1275 294 C1237 309 1187 305 1149 274 C1080 210 1005 167 939 217 C908 242 895 258 865 293 C801 380 901 466 971 504 C1049 545 1102 590 1049 633 C1019 658 993 662 961 725';
 const label=(x,y,ru,en,mode='minor',dx=0,dy=-16)=>`<span class="${mode}" aria-hidden="true"><span class="pt" style="left:${x/20.8}%;top:${y/11.6}%"></span><span class="town" style="left:${x/20.8}%;top:${y/11.6}%;margin-top:${dy}px;${dx?'margin-left:'+dx+'px':''}">${l(ru,en)}</span></span>`;
 const labels=site?site.labels.map(([x,y,ru,en],i)=>{
  const home=i===0,edge=x>1740?'west':site.id==='tarlovka'&&home?'side':'home';
  const pt=home&&Math.hypot(x-px,y-py)<90?'':`<span class="pt" style="${coord(x,y)}"></span>`;
  return `<span class="place-name ${home?'centre':i<3?'minor':'extra'}" aria-hidden="true">${pt}<span class="town ${edge}" style="${coord(x,y)}">${l(ru,en)}</span></span>`;
 }).join('')+(site.lake?`<span class="water-title place-name" style="${coord(...site.lake)}">${l(...site.lake.slice(2))}</span>`:''):'';
 return `<div class="swipe" role="group" aria-label="${site?tr(site.title):l('Сравнение карт Камского Устья','Compare maps of Kamskoye Ustye')}">
 <p class="map-help" id="swipe-help">${site?l('Сдвиньте ползунок вправо, чтобы увидеть карту 1946 года, влево — современную.','Drag right to reveal the 1946 map or left to see the landscape today.'):l('Потяните ползунок влево, чтобы увидеть водохранилище, вправо — пойму 1946 года.','Drag left to see the reservoir or right to explore the floodplain in 1946.')}</p>
 <div class="compare${site&&py>670?' southern':''}${site?' local':''}" style="${opts}--cut:${swipeState.cut}%">
 <div class="face"><div class="sheet">
 <img class="scan" src="${new URL(modern,mapAssets)}" alt="${site?tr(site.p.title)+l(' · современная карта',' · modern map'):l('Куйбышевское водохранилище у Камского Устья. На месте поймы лежит широкий плёс.','Kuybyshev Reservoir at Kamskoye Ustye. Open water covers the former floodplain.')}" width="2080" height="1160" draggable="false">
 ${line?`<svg class="mapline" aria-hidden="true" viewBox="0 0 2080 1160" preserveAspectRatio="none"><path class="course halo" d="${line}"/><path class="course" d="${line}"/></svg>`:''}
 ${site?labels:`${label(716,565.7,'Камское Устье','Kamskoye Ustye','main',0,-3)}
 ${label(526,315,'Тенишево','Tenishevo','minor',-30,-18)}
 ${label(403,817,'Куйбышевский Затон','Kuybyshevsky Zaton','minor',0,19)}
 ${label(992,82,'Атабаево','Atabayevo','minor',0,19)}
 ${label(1564,927,'Измери','Izmeri','minor',0,18)}
 ${label(1714,880,'Коминтерн','Komintern','extra',25,-18)}
 ${label(275,503,'Большие Кармалы','Bolshiye Karmaly','extra')}
 ${label(295,940,'Кирельское','Kirelskoye','extra',0,16)}
 <span class="tributary kama" style="left:56%;top:32%">${l('Кама','Kama')}</span>
 <span class="tributary volga" style="left:53%;top:72%">${l('Волга','Volga')}</span>
 <span class="lake" style="left:73%;top:43%">${l('Куйбышевское<br>водохранилище','Kuybyshev<br>Reservoir')}</span>`}
 </div></div>
 <div class="face before"><div class="sheet"><img class="scan" src="${new URL(past,mapAssets)}" alt="${site?tr(site.p.title)+l(' · карта 1946 года',' · 1946 map'):l('Лист 1-N-39, 1946 год. Волга огибает Камское Устье и встречается с Камой у края лугов.','Sheet 1-N-39, 1946. The Volga curves past Kamskoye Ustye and meets the Kama beside the meadows.')}" width="2080" height="1160" draggable="false"></div></div>
 ${marker}<span class="when past">1946</span><span class="when today">${l('Сегодня','Today')}</span>
 <span class="north" aria-hidden="true">${l('С','N')}<svg width="16" height="19" viewBox="0 0 16 19"><path fill="#17394c" d="M8 0L16 19 8 15 0 19Z"/></svg></span>
 <span class="scale">${site?site.view[3]:5} ${l('км','km')}</span>
 <input type="range" min="0" max="100" step="1" value="${swipeState.cut}" class="wiper" aria-label="${l('Доля карты 1946 года','Share of the 1946 map')}" aria-describedby="swipe-help">
 <span class="divider"></span><span class="knob" aria-hidden="true"><svg width="28" height="24" viewBox="0 0 28 24"><path d="M9 6l-6 6 6 6m10-12 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
 <div class="map-error" hidden role="status">${l('Карта не загрузилась. Откройте исходные карты по ссылкам ниже.','The map could not load. Open the original maps using the links below.')}</div>
 </div>
 <div class="mapbar${site?' local':''}">
 <div class="modes"><button type="button" data-cut="100">1946</button><button type="button" data-cut="43">${l('Сравнить','Compare')}</button><button type="button" data-cut="0">${l('Сегодня','Today')}</button></div>
 ${site?`<label class="show-site"><input type="checkbox" class="show-marker" ${swipeState.pin?'checked':''}>${l('Глэмпинг','Glamping site')}</label>`:''}
 ${line?`<label class="show-river"><input type="checkbox" class="show-course" ${swipeState.lines?'checked':''}>${site?l('Русло 1946 года','1946 channel'):l('Русла 1946 года','1946 channels')}</label>`:''}
 <button class="zoom" type="button"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M13 13l6 6 M5 8h6"/><path class="more" d="M8 5v6"/></svg><span></span></button>
 </div>
 ${site?`<p class="reading">${tr(site.read)}</p>`:''}
 <p class="map-note">${site?siteNote:l('Пунктир на современной карте повторяет примерный ход Волги и Камы по листу 1946 года. На обеих картах север вверху. Масштаб исходного листа — 1:300 000. Мелкие детали могут не совпадать.','Dashes on the modern map trace the approximate courses of the Volga and Kama in 1946. North is up on both maps. Small features may differ at the original scale of 1:300,000.')}</p>
 <div class="map-credit">${credits}${site?.extra||''}
 ${a(site?mapLink(site.p.point):'https://www.openstreetmap.org/#map=11/55.199/49.37',l('Современная карта','Modern map'))}
 <span><a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer">OpenFreeMap</a><a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer">© OpenMapTiles</a><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">${l('© Участники OpenStreetMap','© OpenStreetMap contributors')}</a></span></div>
 </div>`;
}
let mapObserver;
function setupRiverMap(){
 mapObserver?.disconnect();
 const panel=root.querySelector('.swipe');if(!panel)return;
 const find=s=>panel.querySelector(s),box=find('.compare'),slider=find('.wiper'),lines=find('.show-course'),zoom=find('.zoom'),pin=find('.show-marker');
 // Suppress partial labels at the wipe, at the edge of a crop, and under the marker.
 const names=[...box.querySelectorAll('.place-name')];
 function fitNames(){
  if(!pin)return;
  const rect=e=>e.getBoundingClientRect(),frame=rect(box),edge=frame.left+frame.width*swipeState.cut/100;
  const used=[...box.querySelectorAll('.stay-mark i,.stay-mark span,.knob,.north,.when,.scale')].map(rect).filter(r=>r.width);
  const overlaps=(a,b)=>a.left<b.right+4&&b.left<a.right+4&&a.top<b.bottom+4&&b.top<a.bottom+4;
  for(const n of names){
   const r=rect(n.querySelector('.town')||n);
   const skip=!r.width||r.left<edge+3||r.right>frame.right-4||r.top<frame.top+4||r.bottom>frame.bottom-4||used.some(b=>overlaps(r,b));
   n.toggleAttribute('data-avoid',skip);
   if(!skip)used.push(r);
  }
 }
 if(pin){
  mapObserver=new ResizeObserver(fitNames);
  mapObserver.observe(box);
  mapObserver.observe(find('.stay-mark span'));
  document.fonts.ready.then(()=>{if(box.isConnected)fitNames()});
 }
 function change(value){
  const n=swipeState.cut=Number(value);
  slider.value=String(n);
  slider.setAttribute('aria-valuetext','1946 — '+n+'%, '+l('сегодня','today')+' — '+(100-n)+'%');
  box.style.setProperty('--cut',n+'%');
  find('.past').hidden=n<20;find('.today').hidden=n>74;
  fitNames();
  panel.querySelectorAll('[data-cut]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.cut===43?n>0&&n<100:n===+btn.dataset.cut)));
 }
 function resize(){
  box.toggleAttribute('data-close',swipeState.close);
  zoom.querySelector('span').textContent=swipeState.close?l('Общий вид','Overview'):pin?l('Приблизить','Zoom in'):l('У посёлка','Zoom in');
  zoom.setAttribute('aria-pressed',String(swipeState.close));
  fitNames();
  zoom.querySelector('.more').style.display=swipeState.close?'none':'';
 }
 function trace(){
  if(!lines)return;
  swipeState.lines=lines.checked;
  box.toggleAttribute('data-no-lines',!lines.checked);
 }
 slider.addEventListener('input',()=>change(slider.value));
 panel.querySelectorAll('[data-cut]').forEach(b=>b.addEventListener('click',()=>change(b.dataset.cut)));
 zoom.addEventListener('click',()=>{swipeState.close=!swipeState.close;resize()});
 if(pin){
  const show=()=>{swipeState.pin=pin.checked;box.toggleAttribute('data-no-mark',!pin.checked);fitNames()};
  show();pin.addEventListener('change',show);
 }
 lines?.addEventListener('change',()=>{trace();if(lines.checked&&swipeState.cut===100)change(43)});
 change(swipeState.cut);resize();trace();
 for(const im of panel.querySelectorAll('.scan')){
  const failed=()=>{find('.map-error').hidden=false;find('.mapbar').hidden=true;slider.disabled=true};
  im.addEventListener('error',failed,{once:true});if(im.complete&&!im.naturalWidth)failed();
 }
}

// The historic channel width is a local estimate. The reservoir maximum is a different measurement.
function riverStory(){
 const before="https://kamskoe-ustie.ru/news/istoriya/selo-bogorodskoe-istoricheskie-ocherki";
 const lake="https://tatarica.org/ru/razdely/priroda/gidrograficheskaya-set/vodohranilisha/kujbyshevskoe-vodohranilishe";
 const meadows="https://kamskoe-ustie.ru/news/istoriya/kamskoe-uste-istoriceskie-ocerki-cast-46";
 const pier="https://kamskoe-ustie.ru/news/istoriya/kamskoe-uste-istoricheskie-ocherki-chast-40";
 const map1946='https://tat-map.ru/topograf/USSR1946/1-N-39_Kazan_1946.jpg';
 return `<section class="river">
 <div class="tag">${l('Куйбышевское водохранилище','Kuybyshev Reservoir')}</div>
 <h3>${l('Как Волга стала шире','How the Volga widened')}</h3>
 ${riverMap(map1946)}
 <div class="era"><div>
 <h4>${l('До затопления · летняя Волга','Before flooding · the summer river')}</h4>
 <p>${l('По оценке местного краеведа Ивана Маховика, летом ширина Волги у Богородского не превышала 800 м. Весной вода разливалась примерно на километр. За руслом лежали пойменные луга.','Local historian Ivan Makhovik estimated that the Volga at Bogorodskoye was at most 800 m wide in summer. Spring floods spread across about a kilometre. Beyond the channel lay floodplain meadows.')}</p>
 <div class="sources">${a(before,l('Очерк о Богородском','An account of Bogorodskoye'))}</div></div>
 <div>
 <h4>${l('После 1957 года · широкий плёс','After 1957 · open water')}</h4>
 <p>${l('В 1955–1957 годах за плотиной у Жигулей заполнилось Куйбышевское водохранилище. Под водой оказались и прежнее русло, и луга. У устья Камы ширина водохранилища местами достигает 27 км.','Between 1955 and 1957, Kuybyshev Reservoir filled behind the dam at the Zhiguli Hills. Water covered the former channel and the surrounding meadows. The reservoir reaches a maximum width of 27 km near the mouth of the Kama.')}</p>
 <div class="sources">${a(lake,l('Tatarica · водохранилище','Tatarica · reservoir'))}</div></div></div>
 <div class="sub">${l('800 м — местная оценка летней ширины реки. 27 км — максимум по всему устьевому участку. Ширину до и после затопления оценивали по разным участкам.','The local estimate of 800 m describes the summer channel. The 27 km figure is the maximum across the estuary. The two figures do not describe a single measured cross-section.')}</div>
 <p>${l('Весной 1957 года вода зашла в овраги, правый берег начал осыпаться. Маховик вспоминал, что в шторм пароходы по нескольку дней не могли подойти к пристани. Чтобы попасть в Казань, люди добирались до других причалов, в том числе в Затоне имени Куйбышева.','In spring 1957, water reached into the ravines and sections of the right bank began to collapse. Makhovik recalled storms keeping steamers away from the landing for days. Travellers bound for Kazan had to reach other piers, including the one at Kuybyshevsky Zaton.')}</p>
 <div class="sources">${a(meadows,l('Иван Маховик · затопление поймы','Ivan Makhovik · the floodplain'))}${a(pier,l('О штормах и пристани','Storms and the landing'))}</div></section>`;
}
const regionalMaps={
  tarlovka:["https://commons.wikimedia.org/wiki/File%3AAtlas_of_Russian_Empire_%281800%29._Vyatka_governorate.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Atlas_of_Russian_Empire_%281800%29._Vyatka_governorate.jpg/1280px-Atlas_of_Russian_Empire_%281800%29._Vyatka_governorate.jpg",'Вятская губерния','Vyatka Governorate'],
  bushido:["https://commons.wikimedia.org/wiki/File%3AAtlas_of_Russian_Empire_%281800%29._Orenburg_governorate.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Atlas_of_Russian_Empire_%281800%29._Orenburg_governorate.jpg/1280px-Atlas_of_Russian_Empire_%281800%29._Orenburg_governorate.jpg",'Оренбургская губерния','Orenburg Governorate']
};
const chart=p=>regionalMaps[p.id]||[atlas,sheet,'Казанская губерния','Kazan Governorate'];
function historicMap(p){
 const [url,image,ru,en]=chart(p);
 return `<div class="layer art"><a href="${url}" target="_blank" rel="noopener noreferrer"><img alt="${l(ru,en)}, 1800" src="${image}" width="1280" height="1039"></a></div>
 <figcaption>${l(ru,en)} · ${l('А. М. Вильбрехт, «Российский атлас», 1800 год. По карте можно проследить течение рек и границы уездов.','A. M. Wilbrecht, Atlas of the Russian Empire, 1800. The map shows rivers and historic district boundaries.')}</figcaption>
 <div class="sources">${a(url,l('Оригинал · Wikimedia Commons · PDM 1.0','Full scan · Wikimedia Commons · PDM 1.0'))}</div>`;
}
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
 const flat=Math.abs(dx)>144&&Math.abs(dy)<90;
 const distance=km.toLocaleString(lang?'en-GB':'ru-RU',{maximumFractionDigits:2});
 const points=[[190-dx/2,114-dy/2],[190+dx/2,114+dy/2]];
 const descriptions=[tr(p.name),tr(p.landmark)];
 return `<div class="layer">
 <svg viewBox="0 0 380 230" role="img" aria-label="${descriptions.join(' · ')}">
 <defs><pattern id="mesh" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" stroke="#d6dfd8" fill="none"/></pattern></defs>
 <rect width="380" height="230" fill="url(#mesh)"/>
 <path d="M356 39V10l-6 12 6-4 6 4-6-12" stroke="#46596b" stroke-width="1.6" fill="none"/><text x="356" y="54" text-anchor="middle" font-size="14" fill="#46596b">${l('С','N')}</text>
 <path d="M${points[0]}L${points[1]}" stroke="#537475" stroke-width="2" stroke-dasharray="6 5"/>
 ${points.map(([cx,cy],i)=>`<g transform="translate(${cx} ${cy})">
 <circle r="${i===mark?18:13}" fill="${colour[i]}" stroke="white" stroke-width="3"/>
 <text fill="white" text-anchor="middle" font-size="15" y="5">${i+1}</text>
 <text text-anchor="middle" fill="#142233" font-weight="500" font-family="Jost,Arial,sans-serif" font-size="16" y="${(i===0)===(dy>=0)?-26:36}">${descriptions[i]}</text></g>`).join('')}
 <g transform="translate(${flat?190:271} ${flat?63:114})"><rect x="-43" y="-15" width="86" height="29" rx="4" fill="#fffefa"/><text text-anchor="middle" font-size="16" fill="#174665" y="5">${distance} ${l('км','km')}</text></g>
 </svg></div>
 <figcaption>${l('Ориентировочное расстояние по прямой. Север вверху.','Approximate straight-line distance. North is up.')}</figcaption>
 <div class="marks">${descriptions.map((t,i)=>`<button data-point="${i}" aria-pressed="${i===mark}">${i+1} · ${t}</button>`).join('')}</div>
 <div class="legend"><span>${coordinates(mark?p.near:p.point)}</span>${a(mapLink(mark?p.near:p.point),l('Открыть на карте','View on map'))}</div>
 <div class="sources">${a(p.pointSrc||(page===2?p.site:visit),l('Координаты площадки','Stay coordinates'))}${p.nearSrc||page===2?a(p.nearSrc||visit,l('Второй ориентир','Second landmark')):''}</div>`;
}

function placeArt(id, tree){
 const pines=arr=>arr.map(t=>tree(...t)).join('');
 const back=pines([[24,103,.92],[50,101,1.15],[77,103,.67],[277,101,.72],[301,102,.94]]);
 const windows=(x,y,n)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*15}" y="${y}" width="7" height="12" fill="#ffebbe"/>`).join('');
 const hut=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-29 0L0-58 29 0Z" fill="#a9643f"/><path d="M-27 0L0-58 17-56 46 0H27Z" fill="#163f4c"/><path d="M-13-6L0-36 13-6Z" fill="#fae2b1"/><path d="M0-41V0M-13-17H13" stroke="#7f4d32" stroke-width="2"/></g>`;
 const dome=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 0L-37-20 -20-37 0-42 20-37 37-20 40 0Z" fill="#ffedcc"/><path d="M-16 0L-25-21 0-31 25-21 16 0Z" fill="#588980"/><path stroke="#163f4c" stroke-width="2" d="M-40 0L-37-20 -20-37 0-42 20-37 37-20 40 0ZM-40 0L-25-21 -20-37 0-31 20-37 25-21 40 0M-37-20L-25-21 0-31 25-21 37-20M0-42V-31L-16 0 -25-21M0-31L16 0 25-21"/></g>`;
 const mill=`<path d="M115 103L122 58H146L153 103Z" fill="#965636"/><path d="M116 60L134 41 151 60Z" fill="#234857"/><g transform="translate(134 58) rotate(29)" fill="#254e50">${[0,90,180,270].map(r=>`<path transform="rotate(${r})" d="M-1 0V-45H8V-14H2V0Z"/>`).join('')}</g><circle cx="134" cy="58" r="5" fill="#f9e6c7"/>`;
 switch(id){
  case 'utrau':return back+'<path d="M124 102V70H196V102Z" fill="#b4754c"/><path d="M119 70a41 41 0 0 1 82 0Z" fill="#1e4f55"/><path d="M148 66Q148 38 170 31M120 69H201" stroke="#e8f0df" stroke-width="3"/><path d="M167 48L199 21" stroke="#183d4c" stroke-width="8"/>'+windows(134,79,4);
  case 'urman':return back+mill+pines([[194,103,.56],[230,104,.9]]);
  case 'lebedino':return back+hut(124,103,.86)+hut(193,103,1.32);
  case 'geometria':return back+dome(182,103,1.07)+'<path d="M94 102V49H106V102ZM91 48L100 16 109 48Z" fill="#285754"/><path d="M89 51H111M91 60H109" stroke="#e3ac69" stroke-width="3"/>';
  case 'bushido':return back+dome(133,102,1.21)+dome(218,102,.76)+'<path d="M30 122H104M42 129H80" stroke="#59968f" stroke-width="2"/>';
  case 'tarlovka':return back+'<path d="M74 102V68H239V102" fill="#a2613e"/><path d="M65 68L90 49H225L248 68Z" fill="#294f57"/><path d="M135 102V63L158 40 181 63V102Z" fill="#ce8651"/><path d="M131 63L158 37 185 63" stroke="#143745" stroke-width="5"/><path d="M151 102V80H165V102" fill="#183f4c"/>'+windows(84,79,3)+windows(190,79,3);
  case 'minger':return back+'<path d="M92 102V79Q124 28 156 79V102Z" fill="#96562f"/><path d="M88 81Q124 20 160 81Z" fill="#234a54"/><path fill="#a86841" d="M192 102V80H198V62H204V45H209V33H215V45H220V62H226V80H232V102Z"/><path d="M211 34L212 10 214 34M196 79H228M201 62H223M206 45H218" stroke="#22545a" stroke-width="3"/>'+windows(105,86,3);
  case 'maslovka':return back+'<path d="M95 102V76L105 57 99 44 143 44 137 57 147 76V102Q121 110 95 102Z" fill="#ad633b"/><path d="M103 62H139M96 79H146M95 85H147M99 45H143" stroke="#ffdeaa" stroke-width="3"/><path d="M174 78H229Q242 90 223 103H180Q161 89 174 78" fill="#935137"/><path d="M173 78H229M177 85H226" stroke="#edbf81" stroke-width="3"/>';
 }
}
function vignette(){
 const shore=['the-kamsky','utrau','maslovka','lebedino','tarlovka'].includes(places[page-1].id);
 const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-65" stroke="#25494a" stroke-width="2"/><path d="M0-78L-10-53l5-2-10 18 8-3-13 21 12-4-15 20L0-9 23-3 8-23l12 4L7-40l8 3L5-55l5 2Z" fill="${s>0.85?'#234f50':'#659080'}"/></g>`;
 return `<svg class="view" aria-hidden="true" viewBox="0 0 320 154" fill="none">
 <circle cx="${shore?104:190}" cy="54" r="34" fill="#f1d9ad"/>
 <path d="M0 85Q44 65 87 82T160 76Q215 51 272 69T320 64V121H0Z" fill="#dce4d9"/>
 <path d="M0 99Q45 87 80 92T167 90Q200 76 222 77T320 83V117H0Z" fill="#95b6ac"/>
 <path fill="#dbeae7" d="M0 102H320V139H0Z"/>
 ${page>2?placeArt(places[page-1].id,tree):shore?'<path d="M320 20L297 29 271 28 238 48 220 76 188 92 151 102H320Z" fill="#789789"/><path d="M320 36L288 49 264 75 228 84 210 104H320Z" fill="#305a59"/><path d="M320 72L290 99 256 103H320Z" fill="#173e4c"/><path d="M29 110H128L109 119H40Z M48 96H99L109 108H48Z M74 85H84V98H74Z" fill="#1a4251"/><path stroke="#fffefa" stroke-dasharray="4 4" stroke-width="3" d="M53 101h42"/><path d="M84 43q9-7 16 0 6-9 14-6m10 16q7-5 11 0 5-7 12-4" stroke="#5c6b65" stroke-width="1.7"/>':
 [[24,97,.88],[49,102,1.17],[77,97,.85],[118,104,.59],[154,93,.37],[239,94,.48],[272,104,.93],[301,101,1.14]].map(t=>tree(...t)).join('')+'<path d="M85 82L104 64 125 82V104H85Z" fill="#995730"/><path d="M80 83L104 61 129 83" stroke="#243f46" stroke-width="5"/><path d="M99 86h12v18H99Z" fill="#ffefc3"/>'}
 <path stroke="#5b8c88" stroke-width="1.5" d="M1 123h64m18 6h67m-82-3h21m89-17h96m-134 6h31m37 6h111m-79 11h33m-121-7h34"/>
 <path d="M320 112Q258 126 218 133T158 141H320Z" fill="#406862"/></svg>`;
}
function render(){
 const p=places[page-1],names=[l('Новая Портовая','Novaya Portovaya'),...places.map(v=>tr(v.name))];
 const label=l('Память места','Memory of place');
 const nav=`<nav aria-label="${label}"><b>${label}</b>
 ${names.map((s,i)=>`<a href="${hashes[i]}" data-open="${i}" ${i===page?'aria-current="page"':''}>${s}</a>`).join('')}
 <select aria-label="${l('Выбрать место','Choose a place')}">${names.map((s,i)=>`<option value="${i}" ${i===page?'selected':''}>${s}</option>`).join('')}</select>
 <button class="browse" data-open="${(page+names.length-1)%names.length}" aria-label="${l('Предыдущее место','Previous place')}">←</button>
 <button class="browse" data-open="${(page+1)%names.length}" aria-label="${l('Следующее место','Next place')}">→</button></nav>`;
 const open=[...root.querySelectorAll('details[open]')].map(d=>d.id);
 root.innerHTML=`<style>${css}</style>`+nav+(!p?'':`
 <article lang="${l('ru','en')}">
 <header class="hero">
 <div class="row"><span class="tag">${tr(p.district)}</span><div class="actions"><a href="#twin-glamping" data-return>← ${l('Глэмпинги','Glamping')}</a><a href="${p.hash}-map" data-map-link>1946 ${l('и сегодня','and today')}</a><button data-print>${l('Печать паспорта','Print profile')}</button></div></div>
 ${vignette()}<h2>${tr(p.title)}</h2>
 <p>${a(p.site,tr(p.name))} · ${tr(p.address)}</p><p class="lead">${tr(p.intro)}</p>
 </header>
 ${p.id==='the-kamsky'?riverStory():mapStory(p,stays46[p.hash.slice('#tw-memory-'.length)])}
 <div class="deck"><div>
 <div class="tag">${l('Территория','Location')}</div>
 <div class="tabs"><button data-layer="0" aria-pressed="${!layer}">${l('Два ориентира','Two landmarks')}</button><button data-layer="1" aria-pressed="${!!layer}">${l('Карта 1800 года','Map of 1800')}</button></div>
 <figure>${layer?historicMap(p):diagram(p)}</figure>
 <aside><div class="tag">${p.voiceType?tr(p.voiceType):l('Память очевидца','First-hand account')}</div><h3>${tr(p.voice)}</h3><p>${tr(p.testimony)}</p>${a(p.voice[2],tr(p.credit))}</aside>
 </div><div>
 <h3>${l('Как менялось место','Through time')}</h3>
 ${p.events.map(([when,title,body,src])=>`<div class="story"><div class="date">${tr(when)}</div><h3>${tr(title)}</h3><p>${tr(body)}</p>${a(p[src||'history'],src==='forest'?l('Волжско-Камский заповедник','Volga–Kama Nature Reserve'):src==='site'?tr(p.name):'Tatarica')}</div>`).join('')}
 </div></div>
 <div class="field"><div class="tag">${l('Архив и исследования','Archive and research')}</div><h3>${l('Что сохранилось','Reading the evidence')}</h3>
 <details id="photo" ${open.includes('photo')?'open':''}><summary>${p.photoLabel?tr(p.photoLabel):l('Фотография · 1900-е','Photograph · 1900s')} · ${tr(p.photo)}</summary><p>${tr(p.photoText)}</p>${a(p.photo[2],p.photoLabel?l('Открыть источник','View source'):l('Смотреть на Sobory.ru','View on Sobory.ru'))}</details>
 <details id="study" ${open.includes('study')?'open':''}><summary>${p.topic?tr(p.topic):page===1?l('Археология','Archaeology'):l('Гидрология','Hydrology')} · ${tr(p.study)}</summary><p>${tr(p.studyText)}</p>${a(p.study[2],tr(p.science))}${p.id==='bushido'?' · '+a(p.history,l('Археология Карабаша','Archaeology of Karabash')):''}</details>
 <details id="field" ${open.includes('field')?'open':''}><summary>${l('На что посмотреть на месте','What to look for on site')}</summary><p>${tr(p.field)}</p>${p.pointSrc?a(p.site,tr(p.name)):a(visit,l('Путеводитель Visit Tatarstan','Visit Tatarstan guide'))}</details>
 </div>
 </article>`);
 setupRiverMap();
 const img=root.querySelector('.art img');
 if(img)img.onerror=()=>{img.hidden=true};
}


let port,glamping;
function scroll(){
 host.scrollIntoView({block:'start'});
}
function route(hash,move=true,push=false){
 const mapPage=mapPages.indexOf(hash)+1;
 const target=hash===portMapHash?0:mapPage||hashes.indexOf(hash);
 if(target<0)return;
 if(push && location.hash!==hash)history.pushState(null,'',location.pathname+location.search+hash);
 if(page!==target){Object.assign(swipeState,{cut:43,close:false,lines:true,pin:true});page=target;mark=layer=0;root.querySelectorAll('details[open]').forEach(d=>d.open=false)}
 if(port){
   if(page)port.style.setProperty('display','none','important');
   else port.style.removeProperty('display');
 }
 render();
 if(move){
   if(mapPage)root.querySelector('.river')?.scrollIntoView({block:'start'});
   else if(hash===portMapHash)port?.shadowRoot?.querySelector('#port-compare')?.scrollIntoView({block:'start'});
   else scroll();
 }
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
   let maps=links.querySelector('[data-map-link]');
   if(!maps){
     maps=document.createElement('a');maps.dataset.mapLink='';maps.style.cssText=link.style.cssText;
     links.append(maps);
   }
   const comparison=l('1946 и сегодня','1946 and today')+' →';
   if(maps.textContent!==comparison)maps.textContent=comparison;
   maps.href=place.hash+'-map';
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
 content.querySelector('figure').innerHTML=diagram(p)+a(chart(p)[0],l('Карта губернии 1800 года · А. М. Вильбрехт','Map of the governorate, 1800 · A. M. Wilbrecht'));
 content.querySelector('.marks')?.remove();
 content.querySelector('figure').insertAdjacentHTML('beforeend','<p>'+tr(p.name)+' · '+coordinates(p.point)+'<br>'+tr(p.landmark)+' · '+coordinates(p.near)+'</p>');
 doc.body.append(content);w.opener=null;w.focus();
 const maps=[...content.querySelectorAll('.scan')];
 if(maps.length)Promise.allSettled(maps.map(im=>im.decode())).then(()=>{if(!w.closed)w.print()});else w.print();
}
root.addEventListener('change',e=>{
 if(e.target.localName==='select'){
   route(hashes[+e.target.value],true,true);
   root.querySelector('select').focus({preventScroll:true});
 }
});
root.addEventListener('click',e=>{
 const el=e.target.closest('a,button');
 if(!el||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(el.hasAttribute('data-map-link')){
   e.preventDefault();route(el.hash,true,true);
   root.querySelector('.wiper')?.focus({preventScroll:true});return;
 }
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
   root.querySelector(el.localName==='button'?'select':'[aria-current]')?.focus({preventScroll:true});return;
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
 const updateLang=()=>{const next=currentLanguage();if(next!==lang){lang=next;render();if(mapPages.includes(location.hash))root.querySelector('.river')?.scrollIntoView({block:'start'})}};
 new MutationObserver(updateLang).observe(twin,{attributes:true,attributeFilter:['data-lang']});
 function checkHash(){
   if(isStay(location.hash))route(location.hash);
 }
 document.addEventListener('click',e=>{
   if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   const a=e.target.closest('a[href^="#"]');
   if(!a||!isStay(a.hash))return;
   e.preventDefault();route(a.hash,true,true);
   const menu=a.closest('details');if(menu?.id==='tw-menu')menu.open=false;
 },true);
 window.addEventListener('hashchange',checkHash);
 route(isStay(location.hash)?location.hash:home,false);
 attachGlamping();
 if(!glamping){
   const observer=new MutationObserver(()=>{attachGlamping();if(glamping)observer.disconnect()});
   observer.observe(twin,{childList:true,subtree:true});
   setTimeout(()=>observer.disconnect(),45000);
 }
 if(isStay(location.hash)){
   requestAnimationFrame(checkHash);
   if(document.readyState!=='complete')window.addEventListener('load',()=>requestAnimationFrame(checkHash),{once:true});
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
