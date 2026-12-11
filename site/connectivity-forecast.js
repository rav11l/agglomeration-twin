(() => {
  'use strict';
  const data = {"version":"0.4.0","sources":{"accounts":"https://16.rosstat.gov.ru/storage/mediabank/Стат%20справочник_2025.pdf#page=17","tourism":"https://pravo.tatarstan.ru/file/npa/2025-11/1705335/npa_1705336.pdf#page=3","elasticity":"https://assets.publishing.service.gov.uk/media/5a804ff5e5274a2e87db9176/webtag-productivity-impacts-tag-unit-a24.pdf#page=28","macro":"https://digitaleconomylab.ru/del-macro","inflation_paper":"https://digitaleconomylab.ru/wp-2026-12","cpi_anchor":"https://rosstat.gov.ru/storage/mediabank/3_16-01-2026.html"},"cases":[{"id":"connections","ru":"Расписания и пересадки","en":"Timetables and transfers","time":[0.08,0,0],"tourism":[0.2,0.02,0.45],"total":2.5382738155373885,"grp_share":0.00046465063159169376,"sectors":[0.04084201053815457,0.11405878552728531,0.4942132311766327,0.021168115217945968,0.2709518747897084,0.27493646118367465,0.17332950813753403,0.04781503672759559,0.2893805868618025,0.7131164461951562,0.011953759181898898,null],"tourism_gva":0.08650800000000002,"tourism_spending":0.19224000000000002,"group_gva":{"Камская":1.0374390088386205,"Альметьевская":0.3111409825291585,"Вне поясов":0.0,"Казанская":1.1031858241696095},"accessibility":0.02305581063724116,"changed_pairs":16,"sensitivity":[1.2864385077686944,3.7901091233060833]},{"id":"corridors","ru":"Опорные коридоры","en":"Main corridors","time":[0.2,0.2,0],"tourism":[0.35,0.05,0.6],"total":8.508953258134717,"grp_share":0.0015576296305682233,"sectors":[0.13333763477238125,0.37236973613262564,1.6134666841816503,0.06910792046129517,0.884581381904578,0.8975899316384689,0.5658719134242521,0.15610259680669022,0.9447459244238233,2.328123885187279,0.039025649201672556,null],"tourism_gva":0.50463,"tourism_spending":1.1214,"group_gva":{"Камская":3.8131408233869757,"Альметьевская":1.1714762224832957,"Вне поясов":0.0,"Казанская":3.019706212264445},"accessibility":0.0772549690641382,"changed_pairs":55,"sensitivity":[4.355402629067358,12.662503887202075]},{"id":"network","ru":"Расширенная сеть","en":"Extended network","time":[0.3,0.3,0.15],"tourism":[0.5,0.08,0.7],"total":15.12381585298938,"grp_share":0.002768531332259049,"sectors":[0.2295189720558921,0.6409737146438937,2.777319512469012,0.1189580038094563,1.5226624487610405,1.5450545435957617,0.9740561253103716,0.2687051380166542,1.626225887371626,4.007485222451507,0.06717628450416355,null],"tourism_gva":1.34568,"tourism_spending":2.9903999999999997,"group_gva":{"Камская":6.1603474183861575,"Альметьевская":2.0357445416934046,"Вне поясов":0.0,"Казанская":5.582043892909818},"accessibility":0.136661191765697,"changed_pairs":122,"sensitivity":[7.83104392649469,22.416587779484068]}],"sectors":[{"code":"A","ru":"Сельское хозяйство","en":"Agriculture","share":0.041,"elasticity":0.008,"origin":"assumption"},{"code":"B","ru":"Добыча полезных ископаемых","en":"Mining","share":0.229,"elasticity":0.004,"origin":"assumption"},{"code":"C","ru":"Обрабатывающие производства","en":"Manufacturing","share":0.189,"elasticity":0.021,"origin":"TAG"},{"code":"D–E","ru":"Энергетика и водоснабжение","en":"Energy and water","share":0.017,"elasticity":0.01,"origin":"assumption"},{"code":"F","ru":"Строительство","en":"Construction","share":0.064,"elasticity":0.034,"origin":"TAG"},{"code":"G","ru":"Торговля и авторемонт","en":"Trade and vehicle repair","share":0.092,"elasticity":0.024,"origin":"TAG proxy"},{"code":"H","ru":"Транспорт и хранение","en":"Transport and storage","share":0.058,"elasticity":0.024,"origin":"TAG proxy"},{"code":"I, R","ru":"Гостиницы, общепит, культура и досуг","en":"Hotels, restaurants, culture and recreation","share":0.016,"elasticity":0.024,"origin":"TAG proxy"},{"code":"J","ru":"Информация и связь","en":"Information and communications","share":0.028,"elasticity":0.083,"origin":"TAG proxy"},{"code":"K, M, N","ru":"Финансы, наука и деловые услуги","en":"Finance, science and business services","share":0.069,"elasticity":0.083,"origin":"TAG proxy"},{"code":"S","ru":"Прочие услуги","en":"Other services","share":0.004,"elasticity":0.024,"origin":"TAG proxy"},{"code":"L, O–Q","ru":"Недвижимость и социальные отрасли","en":"Real estate and public services","share":0.193,"elasticity":null,"origin":"unestimated"}],"models":[{"ru":"ARIMA","en":"ARIMA","group":"Основная","rates":[0.06557960767148542,0.06844593273081294,0.07051475644999027,0.0682372239243568,0.0682372239243568,0.0682372239243568,0.0682372239243568,0.0682372239243568],"prices":[1.152774459896161,1.2314387226527008,1.3076077973430376]},{"ru":"VAR","en":"VAR","group":"Основная","rates":[0.06536699205685952,0.06751790109130475,0.06896940363356402,0.06631364520062795,0.0663648239425603,0.06709030313467718,0.06784304252459103,0.06845334961828733],"prices":[1.1527353738704298,1.2297421809155429,1.3052253920638188]},{"ru":"DSGE","en":"DSGE","group":"Основная","rates":[0.06336787736789773,0.06170253741817504,0.05804173078014673,0.04948934684771064,0.04506226110901459,0.04274103062269112,0.041507886953314366,0.040843492910721306],"prices":[1.1523677836681736,1.2153035115407367,1.2627014855804555]},{"ru":"КПМ линейная","en":"Linear QPM","group":"Основная","rates":[0.060358785642616736,0.05276295630345418,0.04128611592130051,0.024462951211929863,0.015211228781995306,0.012256802906865321,0.014152753039189508,0.01929964693903695],"prices":[1.1518141936710222,1.1939688998435178,1.2126225468171243]},{"ru":"КПМ асимметричная","en":"Asymmetric QPM","group":"Основная","rates":[0.06166006942062396,0.05679140987975781,0.04896676746359851,0.035910160200022335,0.028667661350652626,0.025340343817671463,0.024677280677255317,0.025848267877344754],"prices":[1.15205363670086,1.2036522167306662,1.2333402936404987]},{"ru":"Наивный ориентир","en":"Naive benchmark","group":"Ориентир","rates":[0.0635,0.0635,0.0635,0.0635,0.0635,0.0635,0.0635,0.0635],"prices":[1.152392082634155,1.2251064028463465,1.2953770840817675]},{"ru":"Brent −10%","en":"Brent −10%","group":"VARX","rates":[0.06885398646439249,0.07236469646596541,0.0746289888213123,0.07282105219978223,0.07016718615360672,0.07023286576168515,0.07078800158360737,0.07108015251492479],"prices":[1.1533761850915047,1.2363985283546224,1.3154865780877705]},{"ru":"Brent, база","en":"Brent, baseline","group":"VARX","rates":[0.06879460435937139,0.0718194213526316,0.07402332881049734,0.07217935652000167,0.06951869439465024,0.06999826663742545,0.07054817319180175,0.07082113768885544],"prices":[1.1533652762100675,1.2357379217536772,1.3144791836178713]},{"ru":"Brent +10%","en":"Brent +10%","group":"VARX","rates":[0.06874088955328872,0.07132639886748111,0.07347573675243442,0.07159920282457316,0.06893240077624832,0.0697860902164612,0.07033126829591829,0.07058688423738406],"prices":[1.153355408333085,1.2351406504386646,1.3135685519380684]},{"ru":"КПМ линейная, ρ=0,25","en":"Linear QPM, ρ=0.25","group":"Остаток КПМ","rates":[0.06235541297812017,0.05639468683224563,0.045890460178384884,0.029444429344180265,0.01825789535797201,0.013446994705450138,0.013933953271247418,0.018145781060728956],"prices":[1.1521815568959206,1.1989312508530763,1.217854903574701]},{"ru":"КПМ линейная, ρ=0,5","en":"Linear QPM, ρ=0.5","group":"Остаток КПМ","rates":[0.06435579990985989,0.06103648896798496,0.05282061783819204,0.037871648125381054,0.025485514237884904,0.018233183021024522,0.01610610864269924,0.01808199319925632],"prices":[1.1525494585079685,1.2066757277093032,1.228544444759479]},{"ru":"КПМ линейная, ρ=0,75","en":"Linear QPM, ρ=0.75","group":"Остаток КПМ","rates":[0.0663599535168834,0.06670155644137861,0.06287205825867401,0.052112790928529204,0.04125015200003362,0.03298657633963388,0.02811685795782745,0.026480635550478648],"prices":[1.1529178993764968,1.2189833486752455,1.2538863782469123]},{"ru":"КПМ асимметричная, ρ=0,25","en":"Asymmetric QPM, ρ=0.25","group":"Остаток КПМ","rates":[0.06358136386985767,0.060258033171150444,0.05337252483053827,0.04076972821634261,0.031829152532020046,0.026986411292466036,0.0252451828643251,0.025669846885478],"prices":[1.1524070461111047,1.2084814903090493,1.2392138921789395]},{"ru":"КПМ асимметричная, ρ=0,5","en":"Asymmetric QPM, ρ=0.5","group":"Остаток КПМ","rates":[0.06550613530060294,0.06469816379019618,0.06000932792062752,0.048941068074829265,0.03905628478114247,0.03223391018741601,0.028435128676691936,0.027082636264417835],"prices":[1.1527609533553578,1.2159938457978168,1.250719669805349]},{"ru":"КПМ асимметричная, ρ=0,75","en":"Asymmetric QPM, ρ=0.75","group":"Остаток КПМ","rates":[0.06743439000511217,0.0701239303755722,0.06964410661540132,0.0627051966789643,0.05455202618556171,0.04726852133422839,0.04157783111204609,0.03758341107344559],"prices":[1.1531153592062546,1.227906276544615,1.2769764588142127]},{"ru":"Нейтральная ставка 6%","en":"Neutral rate 6%","group":"Диагностика КПМ","rates":[0.06148044753239992,0.05628006347506922,0.048042345462353093,0.03456488640660767,0.027102462473380363,0.02375048570906,0.023199090189768626,0.024559564391414653],"prices":[1.1520205892033764,1.2024925859302278,1.230616659637874]},{"ru":"Нейтральная ставка 7,5%","en":"Neutral rate 7.5%","group":"Диагностика КПМ","rates":[0.06175284553961605,0.057053494534910376,0.04943869723600569,0.036595816358212165,0.02946404581580053,0.026149996180952685,0.025432283693369685,0.0265083260935572],"prices":[1.1520707055082209,1.2042440028995431,1.234731572173082]},{"ru":"Нейтральная ставка 8%","en":"Neutral rate 8%","group":"Диагностика КПМ","rates":[0.061848304687457896,0.05732159373501719,0.04991990065026899,0.037293943402223285,0.030273682263544474,0.026973344158293455,0.02620122179280858,0.027181240656181514],"prices":[1.1520882675901754,1.2048471672794812,1.2361494761530802]},{"ru":"Нейтральная ставка 8,5%","en":"Neutral rate 8.5%","group":"Диагностика КПМ","rates":[0.06194713525809531,0.05759749932233331,0.05041333077052245,0.03800858329271602,0.03110093508657978,0.02781445835925223,0.02698742298164017,0.027869223935027367],"prices":[1.152106449560581,1.2054652951226923,1.2376012113543153]},{"ru":"Вес инфляции 0,35","en":"Inflation weight 0.35","group":"Диагностика КПМ","rates":[0.059660163607388815,0.05335777545535552,0.045158616752186,0.0326412689143643,0.028443353468434174,0.02792737926487735,0.029167579636950602,0.03128204991465268],"prices":[1.151685616693191,1.2000205064611582,1.2336410931430488]},{"ru":"Вес инфляции 0,75","en":"Inflation weight 0.75","group":"Диагностика КПМ","rates":[0.0636680003928883,0.06109729482720003,0.05494942187477014,0.04253044517759827,0.0329315270456161,0.026029990302445582,0.02159451041396214,0.019358455071725077],"prices":[1.152422978993158,1.209926481282759,1.237220431717513]},{"ru":"Продолжение динамики разрыва","en":"Carry over the output gap trend","group":"Диагностика КПМ","rates":[0.061776746577686434,0.05703972954043984,0.04932476351056117,0.0363433989685393,0.02903360442513333,0.025599253674531926,0.024827036912468115,0.02589880948418248],"prices":[1.1520751027308302,1.2040564147555106,1.233933110943723]},{"ru":"Нулевой начальный разрыв","en":"Zero initial output gap","group":"Диагностика КПМ","rates":[0.06204116286827796,0.057594872376783623,0.050119219750169614,0.037300622544820694,0.02983249593094254,0.02615956903613909,0.025148278563897532,0.02600517711576362],"prices":[1.1521237475769945,1.204952355666461,1.2352367712778884]},{"ru":"VAR +1 п. п.","en":"VAR +1 pp","group":"Разовый шок ставки","rates":[0.06536699205685952,0.06742428273213547,0.06870227919107218,0.0658399385216443,0.06568466010413644,0.0663172204267543,0.06708515199495449,0.067774994592398],"prices":[1.1527353738704298,1.2293676430357197,1.3040471448154616]},{"ru":"VAR −1 п. п.","en":"VAR −1 pp","group":"Разовый шок ставки","rates":[0.06536699205685952,0.06761152766126458,0.06923659484438711,0.06678756241593096,0.06704542188955716,0.06786394632953752,0.06860147134121793,0.069132135601582],"prices":[1.1527353738704298,1.2301168816265853,1.3064047237122511]},{"ru":"DSGE +1 п. п.","en":"DSGE +1 pp","group":"Разовый шок ставки","rates":[0.05892978750744528,0.05440107963509427,0.04891034050831343,0.0392374365939013,0.038415235610723894,0.03842524843058072,0.03870391277488309,0.03902121316443615],"prices":[1.1515511754860117,1.2050543552817523,1.2486166814340858]},{"ru":"DSGE −1 п. п.","en":"DSGE −1 pp","group":"Разовый шок ставки","rates":[0.06782456774544003,0.06905455592884586,0.0672526152518905,0.05984239054817163,0.05175183504694654,0.04707474956658782,0.04431943044105177,0.04266896864899553],"prices":[1.1531870551466552,1.2256433451358604,1.2769452636697496]},{"ru":"КПМ линейная +1 п. п.","en":"Linear QPM +1 pp","group":"Разовый шок ставки","rates":[0.060358785642616736,0.05230247324808471,0.03994051366506141,0.022016827298684916,0.01163563141466133,0.008114255824670253,0.010086442492748295,0.015833208912051658],"prices":[1.1518141936710222,1.1920399399024126,1.206616337476309]},{"ru":"КПМ линейная −1 п. п.","en":"Linear QPM −1 pp","group":"Разовый шок ставки","rates":[0.060358785642616736,0.05322364086423645,0.04263345928235108,0.026914929747172314,0.018799463996530635,0.01641637255989404,0.018235433354359898,0.022777913869123145],"prices":[1.1518141936710222,1.1959024412061046,1.2186591296130238]},{"ru":"КПМ асимметричная +1 п. п.","en":"Asymmetric QPM +1 pp","group":"Разовый шок ставки","rates":[0.06166006942062396,0.056622125252662976,0.04847540187886724,0.03501521673093424,0.027344564326224428,0.02376581095643674,0.02302919583636602,0.024251282975807094],"prices":[1.15205363670086,1.2029435018241046,1.2309487553817364]},{"ru":"КПМ асимметричная −1 п. п.","en":"Asymmetric QPM −1 pp","group":"Разовый шок ставки","rates":[0.06166006942062396,0.05696339832105559,0.049466287464502746,0.036822145414055825,0.030022357044336888,0.02696609113594256,0.026399699512985115,0.027537128807988143],"prices":[1.15205363670086,1.2043751652189711,1.2358213970787761]}],"periods":["2026Q4","2027Q1","2027Q2","2027Q3","2027Q4","2028Q1","2028Q2","2028Q3"]};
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
