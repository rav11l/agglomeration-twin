/* Digital Economy Lab · archaeology gallery for Tilda T123. */
(function () {
  const mount = document.getElementById('tw-heritage-collection');
  if (!mount || mount.dataset.ready) return;
  const template = document.createElement('template');
  template.innerHTML = `<section id="tw-heritage-collection" class="hg-ru" aria-labelledby="hg-title">
<style>
#tw-heritage-collection{max-width:1120px;margin:32px auto;padding:clamp(14px,3vw,36px);box-sizing:border-box;background:#fbfaf7;color:#17212c;font:16px/1.55 Inter,system-ui,sans-serif}
#tw-heritage-collection,#tw-heritage-churu-baryshevo,#tw-heritage-isakovskoe{scroll-margin-top:116px}
#dgl-tw .wrap > #tw-heritage-collection{width:100%;min-width:0;max-width:none;margin:0;padding:16px;background:var(--card,#fff);border:1px solid var(--line,#deded7);border-radius:4px}
#tw-heritage-collection *{box-sizing:border-box}
#tw-heritage-collection.hg-ru [lang=en],#tw-heritage-collection.hg-en [lang=ru],#tw-heritage-collection [hidden]{display:none!important}
#tw-heritage-collection h2,#tw-heritage-collection h3{font-family:"Source Serif 4",Georgia,serif;line-height:1.15;color:#17212c;letter-spacing:normal}
#tw-heritage-collection h2{font-size:clamp(27px,4vw,42px);margin:0 0 .3em}
#tw-heritage-collection h3{font-size:23px;margin:4px 0 0}
#tw-heritage-collection p{margin:10px 0}
#tw-heritage-collection label{display:block;font-weight:600}
#tw-heritage-collection select,#tw-heritage-collection button{font:inherit;padding:8px 14px;border:1px solid #9aa8ad;border-radius:6px;color:#163952;background:white;cursor:pointer;max-width:100%}
#tw-heritage-collection select{margin:4px 12px 4px 0}
#tw-heritage-collection .hg-grid{margin:18px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(285px,100%),1fr));gap:16px;align-items:start}
#tw-heritage-collection article{min-width:0;overflow:hidden;background:#fff;border:1px solid #deded7;border-radius:10px}
#tw-heritage-collection .hg-media{aspect-ratio:16/9;background:#e9e9e3;overflow:hidden}
#tw-heritage-collection .hg-media img,#tw-heritage-collection model-viewer{display:block;width:100%;height:100%;object-fit:contain}
#tw-heritage-collection .hg-caption{padding:12px 16px}
#tw-heritage-collection .hg-district,#tw-heritage-collection .hg-count,#tw-heritage-collection .hg-byline{color:#505d68;font-size:14px}
#tw-heritage-collection .hg-district{margin:0}
#tw-heritage-collection .hg-links{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px}
#tw-heritage-collection a{color:#1d4564;text-decoration:underline;text-underline-offset:.15em}
#tw-heritage-collection :focus-visible{outline:3px solid #557e9b;outline-offset:2px}
</style>
  <h2 id="hg-title"><span lang="ru">Археология в 3D</span><span lang="en">Archaeology in 3D</span></h2>
  <p><span lang="ru">Десять памятников в пяти районах Татарстана и один музейный предмет в Чебоксарах. Выберите район, чтобы рассмотреть рельеф укреплений или детали предмета.</span><span lang="en">Explore ten sites and monuments in five districts of Tatarstan and one museum object in Cheboksary. Select a location to examine earthworks or the surface of an artefact.</span></p>
  <div class="hg-controls" hidden>
    <label for="hg-territory"><span lang="ru">Территория</span><span lang="en">Location</span></label>
    <select id="hg-territory">
      <option value="all" data-label-ru="Вся подборка" data-label-en="Entire collection">Вся подборка</option>
        <option value="lai" data-label-ru="Лаишевский район" data-label-en="Laishevsky District">Лаишевский район</option>
        <option value="zel" data-label-ru="Зеленодольский район" data-label-en="Zelenodolsky District">Зеленодольский район</option>
        <option value="ryb" data-label-ru="Рыбно-Слободский район" data-label-en="Rybno-Slobodsky District">Рыбно-Слободский район</option>
        <option value="spa" data-label-ru="Спасский район" data-label-en="Spassky District">Спасский район</option>
        <option value="apa" data-label-ru="Апастовский район" data-label-en="Apastovsky District">Апастовский район</option>
        <option value="museum" data-label-ru="Чебоксары · музей" data-label-en="Cheboksary · museum">Чебоксары · музей</option>
    </select>
    <span class="hg-count" aria-live="polite"></span>
  </div>
  <div class="hg-grid">
    <article data-zone="lai" data-id="10281415" data-file="4029a45bb13b4a94bcad3264092627ea.glb" data-bytes="74099416">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10281415/files/thumb0.jpeg/content" alt="Именьковское городище" data-alt-en="Imenkovo hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Лаишевский район</span><span lang="en">Laishevsky District</span></p>
        <h3><span lang="ru">Именьковское городище</span><span lang="en">Imenkovo hillfort</span></h3>
        <p><span lang="ru">IV–VI вв. По описанию автора, на съёмке с высоты 70 м различимы следы раскопок 1950–1960-х годов.</span><span lang="en">4th–6th centuries CE. The author identifies traces of the 1950s and 1960s excavations in the survey from 70 m.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 74.1 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10281415" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10281415/files/4029a45bb13b4a94bcad3264092627ea.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a></p>
      </div>
    </article>
    <article data-zone="lai" data-id="10335838" data-file="3cf5dcc970f24ab7b84ae8ba877b0851.glb" data-bytes="20162168">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10335838/files/thumb0.jpeg/content" alt="Городище у села Ташкирмень" data-alt-en="Tashkirmen hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Лаишевский район</span><span lang="en">Laishevsky District</span></p>
        <h3><span lang="ru">Городище у села Ташкирмень</span><span lang="en">Tashkirmen hillfort</span></h3>
        <p><span lang="ru">Памятник именьковской культуры, IV–VI вв. Автор снимал рельеф городища с высоты 70 м.</span><span lang="en">An Imenkovo-culture hillfort dated to the 4th–6th centuries CE. The aerial survey was flown at 70 m.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 20.2 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10335838" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10335838/files/3cf5dcc970f24ab7b84ae8ba877b0851.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a></p>
      </div>
    </article>
    <article data-zone="lai" data-id="10255798" data-file="d3f9f30b348f4614ba38aeeee762e885.glb" data-bytes="21369064">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10255798/files/thumb0.jpeg/content" alt="Городище «Гремячий Ключ»" data-alt-en="Gremyachiy Klyuch hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Лаишевский район</span><span lang="en">Laishevsky District</span></p>
        <h3><span lang="ru">Городище «Гремячий Ключ»</span><span lang="en">Gremyachiy Klyuch hillfort</span></h3>
        <p><span lang="ru">Городище ананьинской культуры к востоку от села Шуран. Автор датирует его VIII–IV вв. до н. э. и отмечает разрушение берега Камой.</span><span lang="en">An Ananyino-culture hillfort east of Shuran. The author dates it to the 8th–4th centuries BCE and reports erosion by the Kama.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 21.4 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10255798" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10255798/files/d3f9f30b348f4614ba38aeeee762e885.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a> <a href="https://base.garant.ru/22582221/89300effb84a59912210b23abe10a68f/" target="_blank" rel="noopener noreferrer"><span lang="ru">Описание границ</span><span lang="en">Site boundary record</span></a></p>
      </div>
    </article>
    <article data-zone="zel" data-id="10240772" data-file="e3ef1f3753e84db29957abc6eae37f38.glb" data-bytes="71141820">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10240772/files/thumb0.jpeg/content" alt="Луковское городище" data-alt-en="Lukovskoe hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Зеленодольский район</span><span lang="en">Zelenodolsky District</span></p>
        <h3><span lang="ru">Луковское городище</span><span lang="en">Lukovskoe hillfort</span></h3>
        <p><span lang="ru">Излучина Кубни у деревни Луковское. Автор модели относит укрепление к X–XIII вв. и связывает его разрушение с изменением русла. Татарская энциклопедия приводит ориентировочную датировку XII–XIV вв.</span><span lang="en">A fortified site on a bend of the Kubnya. The model author dates it to the 10th–13th centuries and reports erosion as the channel shifted. The Tatar Encyclopaedia gives an approximate 12th–14th-century date.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 71.1 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10240772" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10240772/files/e3ef1f3753e84db29957abc6eae37f38.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a> <a href="https://tatarica.org/ru/razdely/istoriya/drevnyaya-istoriya/pamyatniki/lukovskoe-gorodishche" target="_blank" rel="noopener noreferrer"><span lang="ru">Татарская энциклопедия</span><span lang="en">Tatar Encyclopaedia</span></a></p>
      </div>
    </article>
    <article data-zone="zel" data-id="10331514" data-file="da6dd9f25f934ec3875bc5e42a8d428c.glb" data-bytes="7106984">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10331514/files/thumb0.jpeg/content" alt="Надгробие из Молвина" data-alt-en="Molvino gravestone"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Зеленодольский район</span><span lang="en">Zelenodolsky District</span></p>
        <h3><span lang="ru">Надгробие из Молвина</span><span lang="en">Molvino gravestone</span></h3>
        <p><span lang="ru">Автор называет модель вторым молвинским надгробием и датирует её XIV веком. Каталог татарских надгробий датирует одноимённый памятник 1528 годом. Соответствие двух записей требует проверки.</span><span lang="en">The author calls this the second Molvino gravestone and dates it to the 14th century. The Tatar gravestones catalogue dates a monument of the same name to 1528. The identity of the two objects remains to be verified.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 7.1 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10331514" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10331514/files/da6dd9f25f934ec3875bc5e42a8d428c.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a> <a href="https://tatarstones.ru/" target="_blank" rel="noopener noreferrer"><span lang="ru">Каталог надгробий</span><span lang="en">Gravestones catalogue</span></a></p>
      </div>
    </article>
    <article id="tw-heritage-isakovskoe" tabindex="-1" data-zone="zel" data-id="10380350" data-file="efe0c4c33cc74ca2a36d644c4934f102.glb" data-bytes="10700000">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10380350/files/thumb0.jpeg/content" alt="Исаковское городище" data-alt-en="Isakovskoe hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Зеленодольский район</span><span lang="en">Zelenodolsky District</span></p>
        <h3><span lang="ru">Исаковское городище</span><span lang="en">Isakovskoe hillfort</span></h3>
        <p><span lang="ru">Городище на высоком мысу над Свиягой. Археологи описали вал и ров с северной стороны, а также культурные слои разных эпох, в том числе бронзового и раннего железного веков.</span><span lang="en">A hillfort on a high promontory above the Sviyaga River. Archaeologists recorded a rampart and ditch on its northern side and deposits from several periods, including the Bronze Age and Early Iron Age.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 10.7 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10380350" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10380350/files/efe0c4c33cc74ca2a36d644c4934f102.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a> <a href="https://okn.tatarstan.ru/file/pub/pub_5027771.pdf#page=26" target="_blank" rel="noopener noreferrer"><span lang="ru">Описание памятника</span><span lang="en">Site description</span></a></p>
        <p class="hg-district"><span lang="ru">Модель и снимок: stranagorodov2020, проект «Страна городов», 2021.</span><span lang="en">Model and image: stranagorodov2020, The Country of Rich Cities project, 2021.</span> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p>
      </div>
    </article>
    <article data-zone="ryb" data-id="10378276" data-file="574268dcfe7d4a09962d4ff1cb00dbe1.glb" data-bytes="45173640">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10378276/files/thumb0.jpeg/content" alt="Сорочьегорское городище" data-alt-en="Sorochyi Gory hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Рыбно-Слободский район</span><span lang="en">Rybno-Slobodsky District</span></p>
        <h3><span lang="ru">Сорочьегорское городище</span><span lang="en">Sorochyi Gory hillfort</span></h3>
        <p><span lang="ru">Памятник раннего железного века у села Сорочьи Горы. На съёмке с высоты 70 м автор выделяет сохранившийся фрагмент вала. Датировка модели — VIII–VI вв. до н. э.</span><span lang="en">An Early Iron Age hillfort near Sorochyi Gory. The author identifies a surviving stretch of rampart in the 70 m aerial survey and dates the site to the 8th–6th centuries BCE.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 45.2 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10378276" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10378276/files/574268dcfe7d4a09962d4ff1cb00dbe1.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a> <a href="https://base.garant.ru/22582222/89300effb84a59912210b23abe10a68f/" target="_blank" rel="noopener noreferrer"><span lang="ru">Описание границ</span><span lang="en">Site boundary record</span></a></p>
      </div>
    </article>
    <article data-zone="spa" data-id="10221371" data-file="e6ccc8ec725f46ae93cdc18204e83318.glb" data-bytes="69533472">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10221371/files/thumb0.jpeg/content" alt="Маклашеевское городище" data-alt-en="Maklasheevo hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Спасский район</span><span lang="en">Spassky District</span></p>
        <h3><span lang="ru">Маклашеевское городище</span><span lang="en">Maklasheevo hillfort</span></h3>
        <p><span lang="ru">Булгарское городище X–XIII вв. В описании съёмки с высоты 50 м автор отмечает следы распашки.</span><span lang="en">A Volga Bulgar hillfort, 10th–13th centuries. The author reports plough damage in the survey from 50 m.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 69.5 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10221371" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10221371/files/e6ccc8ec725f46ae93cdc18204e83318.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a></p>
      </div>
    </article>
    <article data-zone="spa" data-id="10301434" data-file="ffe94b40b1db489696c9d49ad1dac232.glb" data-bytes="10700136">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10301434/files/thumb0.jpeg/content" alt="Валы Танкеевского II городища" data-alt-en="Ramparts of Tankeevka II hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Спасский район</span><span lang="en">Spassky District</span></p>
        <h3><span lang="ru">Валы Танкеевского II городища</span><span lang="en">Ramparts of Tankeevka II hillfort</span></h3>
        <p><span lang="ru">Фрагмент разрушенных укреплений. Автор собрал модель из 86 фотографий, снятых на телефон.</span><span lang="en">A surviving portion of the damaged earthworks. The author reconstructed it from 86 phone photographs.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 10.7 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10301434" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10301434/files/ffe94b40b1db489696c9d49ad1dac232.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a></p>
      </div>
    </article>
    <article id="tw-heritage-churu-baryshevo" tabindex="-1" data-zone="apa" data-id="10302649" data-file="6b85c20e8a0d4b4fa6fc699912aaabc3.glb" data-bytes="86958016">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10302649/files/thumb0.jpeg/content" alt="Чуру-Барышевское городище" data-alt-en="Churu-Baryshevo hillfort"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Апастовский район</span><span lang="en">Apastovsky District</span></p>
        <h3><span lang="ru">Чуру-Барышевское городище</span><span lang="en">Churu-Baryshevo hillfort</span></h3>
        <p><span lang="ru">Средневековое укрепление в Апастовском районе. Автор датирует модель X–XIII вв. Рельеф снят с высоты 50 м.</span><span lang="en">A medieval hillfort in Apastovsky District. The author dates it to the 10th–13th centuries. The terrain was surveyed from 50 m.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 87 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10302649" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10302649/files/6b85c20e8a0d4b4fa6fc699912aaabc3.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a> <a href="https://archaeolog.ru/media/periodicals/agis/AGIS-9/Gajnullin/gajnullin.html" target="_blank" rel="noopener noreferrer"><span lang="ru">Исследование городища</span><span lang="en">Site study</span></a></p>
      </div>
    </article>
    <article data-zone="museum" data-id="10346855" data-file="2ba291186b30455691ba74b16bd6f427.glb" data-bytes="13354960">
      <div class="hg-media"><img loading="lazy" width="640" height="360" src="https://zenodo.org/api/records/10346855/files/thumb0.jpeg/content" alt="Гуннский котёл" data-alt-en="Hunnic cauldron"></div>
      <div class="hg-caption">
        <p class="hg-district"><span lang="ru">Чебоксары · музей</span><span lang="en">Cheboksary · museum</span></p>
        <h3><span lang="ru">Гуннский котёл</span><span lang="en">Hunnic cauldron</span></h3>
        <p><span lang="ru">Археолого-этнографический музей Чувашского государственного педагогического университета, Чебоксары. Предмет сфотографирован в 2013 году. Здесь указано место хранения.</span><span lang="en">Archaeological and Ethnographic Museum of Chuvash State Pedagogical University, Cheboksary. The object was photographed in 2013. The location identifies its museum collection.</span></p>
        <button type="button" class="hg-view" hidden><span lang="ru">Открыть 3D</span><span lang="en">Open 3D</span> · 13.4 MB</button>
        <p class="hg-links"><a href="https://doi.org/10.5281/zenodo.10346855" target="_blank" rel="noopener noreferrer">Zenodo ↗</a> <a href="https://zenodo.org/api/records/10346855/files/2ba291186b30455691ba74b16bd6f427.glb/content" target="_blank" rel="noopener noreferrer"><span lang="ru">Скачать GLB</span><span lang="en">Download GLB</span></a></p>
      </div>
    </article>
  </div>
  <p class="hg-byline"><span lang="ru">Модели и изображения: uckah и stranagorodov2020. Архив Zenodo, коллекция Objaverse 1.0 / Sketchfab.</span><span lang="en">Models and images by uckah and stranagorodov2020. Zenodo archive, Objaverse 1.0 / Sketchfab collection.</span> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p>
</section>`;
  const gallery = template.content.firstElementChild;
  mount.replaceWith(gallery);
  gallery.dataset.ready = 'true';

  function newGalleryLink() {
    const link = document.createElement('a');
    link.href = '#' + gallery.id;
    link.innerHTML = '<span lang="ru" data-ru>Археология в 3D</span><span lang="en" data-en>Archaeology in 3D</span>';
    return link;
  }
  const linkSelector = 'a[href="#tw-heritage-collection"]';
  const hillfort = gallery.querySelector('#tw-heritage-churu-baryshevo');

  function revealLinkedHillfort() {
    const linkedSite = cards.find(card => card.id && location.hash === '#' + card.id);
    if (!linkedSite) return;
    if (linkedSite.hidden) {
      territory.value = linkedSite.dataset.zone;
      applyFilter();
    }
    linkedSite.scrollIntoView({block:'start'});
    linkedSite.focus({preventScroll:true});
  }

  function whenAvailable(parent, find, connect) {
    const current = find();
    if (current) { connect(current); return; }
    const waiting = new MutationObserver(() => {
      const node = find();
      if (node) {
        waiting.disconnect();
        connect(node);
      }
    });
    waiting.observe(parent, {childList:true, subtree:true});
  }

  function connectMapProfile() {
    whenAvailable(document.body, () => document.getElementById('tw-republic-2026')?.shadowRoot, map => {
      whenAvailable(map, () => map.getElementById('profile'), profile => {
        function updateHillfort() {
          const box = profile.querySelector('#record-detail');
          if (!box?.querySelector('#start-hill')) return;
          const language = map.querySelector('[data-republic-lang][aria-pressed="true"]')?.dataset.republicLang;
          const en = language ? language === 'en' : document.documentElement.lang.startsWith('en');
          const locationNote = document.createElement('p');
          locationNote.textContent = en
            ? 'The marker shows the village of Churu-Baryshevo in Apastovsky District.'
            : 'Метка показывает село Чуру-Барышево в Апастовском районе.';
          const link = document.createElement('a');
          link.href = '#' + hillfort.id;
          link.textContent = en ? 'Open the hillfort in the 3D gallery' : 'Открыть городище в 3D-галерее';
          link.addEventListener('click', event => {
            if (location.hash === link.hash && event.button === 0 && !event.ctrlKey &&
                !event.metaKey && !event.shiftKey && !event.altKey) revealLinkedHillfort();
          });
          box.replaceChildren(locationNote, link);
        }
        updateHillfort();
        new MutationObserver(updateHillfort).observe(profile, {childList:true, subtree:true});
      });
    });
  }

  function connectToPage() {
    const layout = document.querySelector('#dgl-tw > .wrap');
    const culture = layout?.querySelector('#tw-culture');
    const heading = culture?.querySelector('h2');
    const nav = document.getElementById('tw-nav');
    const entry = nav?.querySelector('a[href="#tw-culture"]');
    if (!heading || !entry) return false;

    // Use the same content column and mobile gutter as the other twin sections.
    if (culture.nextElementSibling !== gallery) culture.after(gallery);

    function ensureMenuEntry() {
      nav.querySelector('a[data-added-section="tw-heritage"][href="#tw-heritage"]')?.remove();
      const mapLink = nav.querySelector('a[href="#tw-republic-2026"]');
      if (mapLink) {
        for (const [selector, title] of [['[data-ru]', 'Карта Татарстана · 45 МО'], ['[data-en]', 'Tatarstan map · 45 municipalities']]) {
          const span = mapLink.querySelector(selector);
          if (span && span.textContent !== title) span.textContent = title;
        }
      }
      if (nav.querySelector(linkSelector)) return;
      const cultureLink = nav.querySelector('a[href="#tw-culture"]');
      if (!cultureLink) return;
      const link = newGalleryLink();
      link.dataset.t = gallery.id;
      cultureLink.after(link);
    }
    ensureMenuEntry();
    new MutationObserver(ensureMenuEntry).observe(nav, {childList:true, subtree:true});
    if (!culture.querySelector(linkSelector)) {
      const line = document.createElement('p');
      line.append(newGalleryLink());
      heading.after(line);
    }
    connectMapProfile();
    requestAnimationFrame(() => {
      if (location.hash === '#' + gallery.id) gallery.scrollIntoView({block:'start'});
      else revealLinkedHillfort();
    });
    return true;
  }

  if (!connectToPage() && (document.getElementById('dgl-tw') || gallery.closest('.t-rec'))) {
    const waiting = new MutationObserver(() => {
      if (connectToPage()) waiting.disconnect();
    });
    waiting.observe(document.body, {childList:true, subtree:true});
  }
  const territory = gallery.querySelector('select');
  const cards = Array.from(gallery.querySelectorAll('article'));
  const query = new URLSearchParams(location.search);
  let english = (query.get('lang') || document.documentElement.lang || 'ru').toLowerCase().startsWith('en');
  const label = (ru, en) => english ? en : ru;
  let activeCard = null;
  let viewerModule;
  function loadViewer() {
    if (customElements.get('model-viewer')) return Promise.resolve();
    if (!viewerModule) {
      viewerModule = import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js')
        .catch(error => { viewerModule = undefined; throw error; });
    }
    return viewerModule;
  }
  function closeCard(card) {
    const viewer = card.querySelector('model-viewer');
    if (viewer) viewer.remove();
    card.querySelector('img').hidden = false;
    const button = card.querySelector('button');
    button.textContent = button.dataset.initial;
    button.setAttribute('aria-expanded','false');
    activeCard = null;
  }
  function applyFilter() {
    if (activeCard && territory.value !== 'all' && activeCard.dataset.zone !== territory.value) closeCard(activeCard);
    let count = 0;
    for (const card of cards) {
      card.hidden = territory.value !== 'all' && card.dataset.zone !== territory.value;
      if (!card.hidden) count++;
    }
    gallery.querySelector('.hg-count').textContent = label('Объектов: ','Objects: ') + count;
  }
  for (const card of cards) {
    const poster = card.querySelector('img');
    poster.dataset.altRu = poster.alt;
    const button = card.querySelector('button');
    button.hidden = false;
    button.setAttribute('aria-expanded','false');
    let generation = 0;
    button.addEventListener('click', async function () {
      const click = ++generation;
      if (activeCard === card) { closeCard(card); return; }
      if (activeCard) closeCard(activeCard);
      activeCard = card;
      button.setAttribute('aria-expanded','true');
      button.textContent = label('Отменить загрузку','Cancel loading');
      function failed() {
        if (activeCard !== card || click !== generation) return;
        closeCard(card);
        button.textContent = label('Повторить загрузку 3D','Retry 3D');
      }
      try {
        await loadViewer();
        if (activeCard !== card || click !== generation) return;
        const viewer = document.createElement('model-viewer');
        viewer.setAttribute('alt',poster.alt);
        viewer.setAttribute('camera-controls','');
        viewer.setAttribute('touch-action','pan-y');
        viewer.setAttribute('poster',poster.src);
        viewer.setAttribute('loading','eager');
        viewer.addEventListener('load', () => {
          if (activeCard === card && click === generation) button.textContent = label('Вернуться к снимку','Show still image');
        }, {once:true});
        viewer.addEventListener('error', failed, {once:true});
        viewer.setAttribute('src','https://zenodo.org/api/records/' + card.dataset.id + '/files/' + card.dataset.file + '/content');
        poster.hidden = true;
        card.querySelector('.hg-media').append(viewer);
      } catch { failed(); }
    });
  }
  territory.addEventListener('change',applyFilter);
  function renderLanguage() {
    gallery.className = label('hg-ru','hg-en');
    for (const option of territory.options) option.textContent = label(option.dataset.labelRu,option.dataset.labelEn);
    for (const card of cards) {
      const poster = card.querySelector('img');
      poster.alt = label(poster.dataset.altRu,poster.dataset.altEn);
      const button = card.querySelector('button');
      button.dataset.initial = label('Открыть 3D','Open 3D') + ' · ' +
        (Number(card.dataset.bytes) / 1e6).toLocaleString(label('ru-RU','en-GB'), {maximumFractionDigits:1}) + label(' МБ',' MB');
      if (activeCard !== card) button.textContent = button.dataset.initial;
      else {
        const viewer = card.querySelector('model-viewer');
        if (viewer) viewer.setAttribute('alt',poster.alt);
        button.textContent = viewer?.loaded ? label('Вернуться к снимку','Show still image') : label('Отменить загрузку','Cancel loading');
      }
    }
    applyFilter();
  }
  renderLanguage();
  window.addEventListener('hashchange', revealLinkedHillfort);
  revealLinkedHillfort();
  new MutationObserver(() => {
    const next = document.documentElement.lang.toLowerCase().startsWith('en');
    if (next !== english) {
      english = next;
      renderLanguage();
    }
  }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  gallery.querySelector('.hg-controls').hidden = false;
})();
