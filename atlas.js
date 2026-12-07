'use strict';
const atlas={"stages":[{"id":"intake","title":"Заявка и границы проверки","short":"Что именно хотим подтвердить?","parameters":"Точный продукт, версия рецептуры, партия, упаковка, порция, предполагаемая категория, формулировка на этикетке, перечень документов.","team":"Координатор СФПП и заявитель. Координатор не подтверждает свойства продукта.","evidence":"Анкета производителя, карточка партии, проект этикетки и документ о соответствии, если он применим.","document":"Паспорт заявки и карта обязательных этапов","gate":"Неизвестны партия, состав или проверяемая формулировка: досье не поступает на следующий этап."},{"id":"desk","title":"Кабинетная экспертиза","short":"Можно ли принять имеющиеся данные?","parameters":"Состав, единицы измерения, содержание на порцию, сопоставимость проб, актуальность метода, сведения о происхождении и применимости представленных протоколов.","team":"Координатор и профильный эксперт по категории; по составу и технологии могут подключаться лаборатория РЭУ им. Г. В. Плеханова и эксперты ВГУИТ.","evidence":"Рецептура, спецификации, существующие лабораторные протоколы, документы по образцу. Эксперт может принять пригодный протокол по соответствующей партии либо запросить новые измерения.","document":"Экспертное заключение по досье и программа восполнения пробелов","gate":"Протокол от другой партии или непригодный метод не подтверждает текущий продукт."},{"id":"audit","title":"Производство и прослеживаемость","short":"Связана ли проба с нужной линией и партией?","parameters":"Входной контроль сырья, технологическая схема, критические точки, журнал выпуска, отбор и маркировка пробы, связь партии с документами и условиями хранения.","team":"К работе добавляются технолог-аудитор, ответственный за качество у производителя и специалист по отбору проб при необходимости.","evidence":"Документы по партии и прослеживаемости, проверка на площадке по согласованной программе, когда без неё нельзя установить соответствие.","document":"Акт аудита и акт отбора проб, если отбор проводился","gate":"Разрыв прослеживаемости или критическое несоответствие блокирует положительное решение."},{"id":"lab","title":"Состав и безопасность","short":"Что показали измерения готового продукта?","parameters":"Целевой компонент, нутриенты на 100 г и на порцию, показатели безопасности по категории, метод, единицы, предел измерения или неопределённость при применимости.","team":"Аккредитованная лаборатория с подходящей областью аккредитации; профильные эксперты РЭУ и ВГУИТ помогают выбрать и оценить методики.","evidence":"Пригодный ранее выполненный протокол по нужной партии и методу или новые измерения. Обязательные процедуры подтверждения соответствия не заменяются.","document":"Протокол испытаний либо акт принятия действующего протокола","gate":"Несовпадение методов, значений или единиц не округляется до положительного результата."},{"id":"stability","title":"Технология и стабильность","short":"Сохраняется ли свойство до употребления?","parameters":"Обработка и температура, варка или разогрев, материал упаковки, срок и режим хранения, изменение заявленного параметра до и после обработки.","team":"Технолог, лаборатория РЭУ им. Г. В. Плеханова, эксперты ВГУИТ и выбранная испытательная лаборатория по программе работ.","evidence":"Согласованная программа контрольных точек и сравнимые измерения до и после воздействий; применимость выводов ограничена проверенными режимами.","document":"Отчёт о технологической воспроизводимости и стабильности свойства","gate":"Если технология, упаковка или срок годности меняются, прежнее заключение не переносится автоматически."},{"id":"science","title":"Научная оценка эффекта","short":"Применимы ли данные к этому продукту и заявлению?","parameters":"Характер эффекта, целевая группа, доза или порция, сопоставимость продукта и условий, качество исследований и совокупность доказательств.","team":"Профильный научный эксперт, эксперт по маркировке и при необходимости уполномоченная клиническая площадка для клинической части. Научно-экспертный совет определяет необходимый объём дальнейшей оценки.","evidence":"Работы по тому же продукту или обоснование переноса данных, литературный обзор и запланированный анализ. Механизм в лаборатории не подменяет наблюдения у людей.","document":"Научно-экспертное заключение и решение о необходимости клинического этапа","gate":"Если имеющиеся данные не отвечают на вопрос, эффект не включается без дополнительного исследования."},{"id":"board","title":"Решение совета и реестр","short":"Что именно подтверждено и на какой срок?","parameters":"Выполненные этапы, версии документов, перечень доказанных характеристик, ограничения, срок, условия переоценки, основания приостановки и отзыва.","team":"Научно-экспертный совет СФПП рассматривает материалы и формулировку вывода. Уполномоченный подписант Ассоциации оформляет решение; администратор вносит статус в реестр.","evidence":"Полный комплект по маршруту. Заинтересованные лица декларируют конфликт интересов и не принимают решение по своему продукту.","document":"Протокол решения совета и удостоверение отраслевой верификации либо мотивированный отказ","gate":"Удостоверение возможно только после прохождения всех применимых этапов и положительного решения. Оплата не гарантирует выдачу."}],"routes":{"composition":{"label":"Состав и пищевая ценность","description":"Количественно подтвердить показатель готового продукта. Для сохранения показателя при обработке или хранении нужен отдельный маршрут.","list":["intake","desk","audit","lab","board"]},"process":{"label":"Стабильность и технология","description":"Проверить, сохраняется ли заявленный показатель после обработки, приготовления или хранения.","list":["intake","desk","audit","lab","stability","board"]},"health":{"label":"Заявление о пользе для здоровья","description":"Оцениваем имеющиеся доказательства по продукту. Если нужно новое исследование с участием людей, оно выносится в НутриПротокол и рассчитывается отдельно.","list":["intake","desk","audit","lab","stability","science","board"]}}};
const products=[
 ['bar','Батончики','Протеиновые и злаковые','Белок, пищевые волокна и сахара на порцию; корректность формулировки на этикетке.'],
 ['bread','Хлеб и выпечка','Хлеб, хлебцы, выпечка','Пищевые волокна, белок или обогащающий компонент; сохранение показателя после выпечки и хранения.'],
 ['dairy','Молочные продукты','Йогурты, напитки, десерты','Белок, кальций или витамины; жизнеспособность заявленных культур, если это входит в область проверки.'],
 ['chocolate','Шоколад и сладости','Шоколад, конфеты, десерты','Содержание сахаров и пищевых волокон; условия сравнительного заявления о снижении сахара.'],
 ['drink','Напитки','Безалкогольные, в том числе обогащённые','Доля заявленного компонента и его стабильность после обработки и до конца срока хранения.'],
 ['cereal','Крупы и завтраки','Каши, гранола, готовые завтраки','Пищевые волокна, витамины или минералы; показатель до и после приготовления, если он заявлен для готовой порции.'],
 ['snack','Снеки','Ореховые, бобовые, зерновые','Белок, пищевые волокна или соль в готовом продукте; проверка порции и заявленного отличия.'],
 ['meal','Готовые блюда','Порционные блюда и смеси','Пищевая ценность порции и стабильность показателя после хранения и разогрева.']
];
const place=[[65,322],[233,306],[444,265],[322,227],[151,192],[303,148],[386,108],[461,55]];
const track=id=>Object.hasOwn(atlas.routes,id)?atlas.routes[id]:atlas.routes.composition;
function trail(route){return track(route).list.slice();}
const statusLabels={pass:'Подтверждено',review:'Нужны сведения',fail:'Не подтверждено',pending:'Ещё не оценено'};
function diplomaStates(length,stage,scenario){
 if(scenario==='passed')return Array.from({length},(_,i)=>i<=stage?'pass':'pending');
 const cutoff=Math.min(stage,Math.max(0,length-2));
 return Array.from({length},(_,i)=>i<cutoff?'pass':i===cutoff?(scenario==='failed'?'fail':'review'):'pending');
}
if(typeof module==='object')module.exports={atlas,products,place,trail,diplomaStates};
if(typeof document!=='undefined')(()=>{
 const $=id=>document.getElementById(id);
 const el=(tag,text,cl)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cl)e.className=cl;return e;};
 const radios=[...document.querySelectorAll('input[name=track]')];
 let route='composition', category='bread', selected=0, docStage='board';
 const cat=()=>products.find(p=>p[0]===category);
 const scope=ids=>{
  const k=cat();return ids==='health'?'Заявление о пользе для здоровья рассматривается по данным для конкретной рецептуры и порции. '+k[1]+': '+k[3]:ids==='process'?'Проверяем, сохраняется ли показатель после согласованной обработки или хранения. '+k[1]+': '+k[3]:k[1]+': '+k[3];
 };
 function renderProducts(){
  $('products-list').replaceChildren(...products.map(p=>{
   const b=el('button');b.type='button';b.dataset.category=p[0];b.setAttribute('aria-pressed',String(category===p[0]));b.append(el('span',p[2]),el('strong',p[1]));
   b.onclick=()=>{category=p[0];renderProducts();render();$('products-list').querySelector('[data-category="'+category+'"]')?.focus();};return b;
  }));
  const next=el('a','К маршруту проверки','button minor');next.href='#route-map';
  $('product-note').replaceChildren(el('strong',cat()[1]),el('p',cat()[3]),next);
 }
 const marker=(i,title,graphic)=>{
  const b=el('button',graphic?String(i+1):String(i+1).padStart(2,'0')+' '+title,graphic?'map-point'+(i<selected?' seen':''):'');
  b.type='button';b.dataset.stage=String(i);b.setAttribute('aria-pressed',String(i===selected));b.setAttribute('aria-label','Этап '+(i+1)+': '+title);
  b.onclick=()=>{selected=i;render();$(graphic?'map-points':'stage-list').querySelector('[data-stage="'+i+'"]')?.focus();};return b;
 };
 function render(){
  const ids=trail(route);
  if(selected>=ids.length)selected=ids.length-1;
  const steps=ids.map(id=>atlas.stages.find(s=>s.id===id));const stage=steps[selected];
  const locations=place.slice(0,steps.length-1).concat([place.at(-1)]);
  $('map-progress').textContent='Этап '+(selected+1)+' из '+steps.length;
  $('route-base').setAttribute('points',locations.map(x=>x.join(',')).join(' '));$('route-active').setAttribute('points',locations.slice(0,Math.max(1,selected+1)).map(x=>x.join(',')).join(' '));
  $('map-points').replaceChildren(...steps.map((s,i)=>{const b=marker(i,s.title,true);b.style.setProperty('--x',100*locations[i][0]/600+'%');b.style.setProperty('--y',100*locations[i][1]/400+'%');return b;}));
  $('stage-list').replaceChildren(...steps.map((s,i)=>marker(i,s.title,false)));
  $('stage-kicker').textContent=cat()[1]+' · '+$('map-progress').textContent;
  $('stage-heading').textContent=stage.title;
  $('stage-focus').textContent=stage.short;
  $('stage-details').replaceChildren(...[['Что смотрим',stage.parameters],['Кто участвует',stage.team],['Доказательства',stage.evidence],['Документ',stage.document],['Когда не идём дальше',stage.gate]].flatMap(([a,b])=>[el('dt',a),el('dd',b)]));
  if(stage.id==='science'){
   const d=el('dd'),a=el('a','Перейти в отдельный НутриПротокол');a.href='https://omoeducation.online/sfpp/nutriprotocol/#stages';a.rel='noreferrer';const b=el('a','Как устроен доклинический этап');b.href='https://omoeducation.online/sfpp/nutriprotocol/#stages';b.rel='noreferrer';d.append(a,el('br'),b);$('stage-details').append(el('dt','Связанный ресурс'),d);
  }
  $('prev').disabled=selected===0;$('next').disabled=selected===steps.length-1;$('go-cert').textContent=stage.id==='board'?'Бланк решения совета':'Бланк этого этапа';
  renderDiploma(steps);
 }
 function renderDiploma(existing){
  const stages=existing||trail(route).map(id=>atlas.stages.find(s=>s.id===id));
  if(!stages.some(x=>x.id===docStage))docStage='board';
  const i=stages.findIndex(x=>x.id===docStage),stage=stages[i],scenario=$('cert-example').value||'passed';
  $('cert-stage').replaceChildren(...stages.map((x,j)=>{const o=el('option',String(j+1).padStart(2,'0')+' · '+x.title);o.value=x.id;return o;}));
  $('cert-stage').value=docStage;
  const states=diplomaStates(stages.length,i,scenario),actual=states[i],isFinal=stage.id==='board';
  $('cert-title').textContent=isFinal&&actual==='pass'?'Удостоверение отраслевой верификации':'Заключение по этапу';
  $('cert-id').textContent='НД–ОБРАЗЕЦ / '+String(i+1).padStart(2,'0')+' · 04.12.2026';
  $('cert-product').textContent=cat()[1]+' · учебный образец';
  $('cert-scope').textContent=track(route).label+' · '+(route==='composition'?'измеряемый показатель в готовой порции.':route==='process'?'сохранение показателя после согласованной обработки или хранения.':'оценка применимости предоставленных доказательств, без заявления о лечебном эффекте.');
  $('cert-verdict').textContent=stage.title+' · '+statusLabels[actual]+(isFinal&&actual!=='pass'?'. Удостоверение не выдаётся.':'.');
  $('cert-evidence').textContent=actual==='pass'?stage.document+' · условная запись УЧ-01.':actual==='pending'?'Нет итогового документа: предыдущий этап требует решения.':stage.document+' · требуется мотивированная запись эксперта.';
  $('cert-timeline').replaceChildren(...stages.map((x,j)=>{
   const line=el('li',undefined,'cert-step status-'+states[j]);line.append(el('span',String(j+1).padStart(2,'0'),'status-dot'),el('span',x.title),el('strong',statusLabels[states[j]]));return line;
  }));
 }
 $('go-cert').addEventListener('click',()=>{docStage=trail(route)[selected];renderDiploma();});
 $('cert-stage').addEventListener('change',e=>{docStage=e.target.value;renderDiploma();});
 $('cert-example').addEventListener('change',()=>renderDiploma());
 radios.forEach(n=>n.addEventListener('change',()=>{if(n.checked){route=n.value;selected=0;render();}}));
 $('prev').addEventListener('click',()=>{if(selected>0){selected--;render();}});
 $('next').addEventListener('click',()=>{if(selected<trail(route).length-1){selected++;render();}});
 $('print-certificate').addEventListener('click',()=>window.print());
 renderProducts();render();
})();
