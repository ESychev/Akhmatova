(()=>{
const $=id=>document.getElementById(id),el=(tag,text)=>{let a=document.createElement(tag);a.textContent=text;return a};
function button(p,s,f){let b=el('button',s);b.onclick=f;p.append(b);return b}
function link(p,s,href){let a=el('a',s);a.href=href;if(!href.startsWith('#')){a.target='_blank';a.rel='noopener'}p.append(a);return a}
function put(k,v){try{localStorage.setItem('museum-'+k,JSON.stringify(v));return true}catch{return false}}
function get(k,v){try{return JSON.parse(localStorage.getItem('museum-'+k))??v}catch{return v}}
function turn(a){a.classList.remove('turn');void a.offsetWidth;a.classList.add('turn')}
const links=[
 ['Биография и творчество','https://www.culture.ru/persons/8260/anna-akhmatova'],
 ['«Реквием» · текст','https://www.culture.ru/poems/10174/rekviem'],
 ['Музей в Фонтанном доме','https://www.akhmatova.spb.ru/pod-krovley'],
 ['Читает автор · 1962–1965','https://staroeradio.ru/audio/27543'],
 ['Тексты произведений','https://ru.wikisource.org/wiki/Автор:Ахматова,_Анна_Андреевна'],
 ['Семейная фотография','https://commons.wikimedia.org/wiki/File:Ахматова_Н.Гумилев_Л.Гумилев.jpg'],
 ['Архивы Петербурга · эвакуация','https://spbarchives.ru/evacuation2023-4-1-10']
];
for(const l of links){link($('refs'),...l);$('refs').append(el('br',''))}
window.cite=(node,q,a)=>{
 let d=el('div','Сверить '),s=(q+' '+a).toLowerCase();d.className='reading';
 const i=/эвакуац|ташкент|блокад/.test(s)?6:/реквием|репресс|кресты/.test(s)?1:/фонтанн/.test(s)?2:/голос|запись/.test(s)?3:/гумил[её]в|семь[яи]/.test(s)?5:/стих|поэм/.test(s)?4:0;
 link(d,...links[i]);if(i)link(d,...links[0]);
 const facts=window.verifyText(a);if(facts){let info=el('details','');info.append(el('summary','Даты для сверки'),el('span',facts+'\nСопоставление по ключевым словам. Проверьте контекст.'));info.style.whiteSpace='pre-line';d.append(info)}
 node.after(d)
};
const items=[
 ['Книга · «Вечер»','В 1912 году вышла первая книга Ахматовой. В коротком стихотворении жест или реплика часто заменяют целый рассказ. Какую сцену можно восстановить по движению рук?', 'Открыть «Вечер»','vecher'],
 ['Письмо · два поэта','В 1910 году Анна Горенко и Николай Гумилёв поженились. В 1912 году родился Лев. Перед вами условный конверт. Придумайте вопрос, который вы задали бы обоим поэтам.', 'Посмотреть семейный снимок','#gallery','group'],
 ['Перо · точная деталь','Опишите расставание, не называя чувства. Попробуйте оставить в кадре одну вещь и один жест.', 'Написать миниатюру','#lab'],
 ['Свеча · память','В «Реквиеме» личное горе матери соединяется с опытом многих женщин. Найдите в тексте место, где частный голос превращается в общий.', 'Читать поэму',links[1][1]],
 ['Окно · Невский проспект','Петербург начала XX века. Присмотритесь к конке и прохожим. Какие звуки улицы могла бы услышать героиня стихотворения?', 'Исследовать карту','#geo','city'],
 ['Снимок · Царское Село','На фотографии 1915 года — Николай Гумилёв, Лев и Анна Ахматова. Обратите внимание, куда направлены взгляды родителей.', 'Открыть оригинал',links[5][1],'group'],
 ['Радио · голос автора','Откройте запись чтения стихов и прозы 1962–1965 годов на сайте «Старое радио». Сравните паузы и ударения с озвучкой из аудиотеки. Для записи нужен интернет.',links[3][0],links[3][1]]
];
const clues=[
 ['Ищите переплёт с первой книгой.','Как назывался первый сборник?','Вечер','Чётки','Белая стая','Я'],
 ['Найдите конверт с печатью.','Кто был первым мужем Анны?','Николай Гумилёв','Осип Мандельштам','Александр Блок','научилась'],
 ['Мой кончик оставляет на бумаге чернильный след.','Какую фамилию получила Анна при рождении?','Горенко','Гумилёва','Ахматова','просто,'],
 ['Найдите маленькое пламя.','В какой поэме звучат голоса матерей у тюрьмы?','Реквием','Поэма без героя','У самого моря','мудро'],
 ['Посмотрите за стекло на Невский проспект.','Какой город вы видите?','Петербург','Ташкент','Одесса','жить,'],
 ['Найдите рамку на стене.','Как звали сына Ахматовой?','Лев','Павел','Николай','Смотреть на небо'],
 ['Здесь можно услышать архивное чтение.','Что отличает эту запись от голоса в чате?','Текст читает автор','Это голос браузера','Её создала нейросеть','и молиться Богу.']
];
function shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const jump=id=>$(id).scrollIntoView({block:'start'});
let progress=Math.min(7,Math.max(0,Number(get('quest',0))||0)),hunt=false;
function showQuest(){
 const r=$('riddle');r.replaceChildren();$('fill').style.width=progress/7*100+'%';
 $('fragments').replaceChildren();clues.slice(0,progress).forEach((a,i)=>{let word=el('span',a[5]);word.style.animationDelay=(i*.19)+'s';$('fragments').append(word,' ')});
 $('award').hidden=progress!==7;
 if(progress===7){r.textContent='Все семь фрагментов собраны. Вы восстановили начало стихотворения «Я научилась просто, мудро жить…». Впишите имя или оставьте поле пустым для диплома читателя.';return}
 r.append(el('h3','Листок '+(progress+1)+' из 7'),el('p',clues[progress][0]));
 button(r,'Искать в кабинете',()=>{hunt=true;$('story').textContent=clues[progress][0];jump('room')})
}
$('restartQuest').onclick=()=>{if(progress&&!confirm('Сбросить собранные листки?'))return;progress=0;put('quest',0);hunt=false;showQuest();$('story').replaceChildren()};
window.visit=i=>{
 const p=$('story'),it=items[i];p.replaceChildren();turn(p);
 document.querySelectorAll('[data-object]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.object===i)));
 p.append(el('h3',it[0]),el('p',it[1]));
 if(it[4])p.append($(it[4]+'Img').cloneNode(false));p.querySelector('img')?.removeAttribute('id');
 if(i===0)button(p,it[2],()=>document.querySelector('[data-work="vecher"]').click());
 else{let a=link(p,it[2],it[3]);if(i===2)a.onclick=()=>{$('task').selectedIndex=5;$('guide').click()}}
 if(hunt&&i!==progress)p.append(el('p','Подсказка · '+clues[progress][0]));
 if(i===progress){
  const c=clues[i];p.append(el('h3','Квест · '+c[1]));let opts=el('div','');opts.className='tools';let note=el('p','');p.append(opts,note);
  for(let answer of shuffle(c.slice(2,5)))button(opts,answer,()=>{
   if(answer!==c[2]){note.textContent='Поищите ещё одну подсказку в истории предмета или в биографии.';return}
   if(progress!==i)return;
   opts.replaceChildren();note.textContent='Верно! Ваш фрагмент — «'+c[5]+'».';
   progress++;hunt=false;put('quest',progress);showQuest();
   if(progress===7)window.recordScore('Рукопись',7,7);
   button(p,progress===7?'Получить диплом':'Следующая загадка',()=>jump('lost'))
  })
 }else if(!hunt)button(p,progress===7?'Диплом':'К загадке',()=>jump('lost'));
 if(hunt||innerWidth<=760&&document.activeElement?.dataset.object)jump('story')
};
showQuest();window.visit(0);
const eras=[
 [1889,'Начало пути','Анна Горенко родилась под Одессой в 1889 году. Детство прошло в Царском Селе. Какими разными могли быть первые воспоминания о море и парках?','early','Анна Горенко · 1906'],
 [1910,'Первые книги','В 1910 году Анна вышла замуж за Николая Гумилёва. В 1912 году появился «Вечер», а через два года — «Чётки».','group','Семья · 1915'],
 [1917,'Город и время','В 1917 году вышла «Белая стая». Вслушайтесь в то, как личная интонация стихов меняется на фоне исторических потрясений.','photo','Анна Ахматова · 1924'],
 [1935,'Годы «Реквиема»','В 1935–1940 годах складывается основная часть «Реквиема». В центре поэмы — судьба матери, ожидающей известий о сыне.','photo','Портрет до событий · 1924'],
 [1941,'Война и возвращение','В годы войны Ахматова была эвакуирована в Ташкент. В 1944 году она вернулась в Ленинград.','late','После возвращения · 1947'],
 [1956,'Поздние годы','В 1965 году поэтесса получила почётную докторскую степень Оксфордского университета. В 1966 году её жизненный путь завершился.','late','Архивный портрет · 1947']
];
let idx=2,tour;
function travel(y){
 idx=eras.findLastIndex(a=>y>=a[0]);let a=eras[idx];$('travel').value=y;
 $('eraHead').textContent=y+' · '+a[1];$('eraStory').textContent=a[2];$('eraCaption').textContent=a[4];$('eraPhoto').src=$(a[3]+'Img').src;$('eraPhoto').alt=a[4];window.changeRoom(idx)
}
function sync(y){$('yearSlider').value=y;$('yearSlider').dispatchEvent(new Event('input'))}
function endTour(){clearInterval(tour);tour=null;$('tour').textContent='Автопрогулка'}
window.travel=travel;sync(1924);for(let id of ['yearSlider','yearPlay','yearReset'])$(id).addEventListener('pointerdown',endTour);
$('travel').oninput=e=>{endTour();sync(e.target.value)};
$('tour').onclick=()=>{if(tour){endTour();return}sync(1889);$('tour').textContent='Остановить';tour=setInterval(()=>{if(idx===5){sync(1966);endTour()}else sync(eras[idx+1][0])},8500)};
$('eraVoice').onclick=()=>{window.museumSpeak(eras[idx][2])};
$('pdf').onclick=async()=>{
 await document.fonts.ready;
 let canvas=document.createElement('canvas');canvas.width=1684;canvas.height=1190;let c=canvas.getContext('2d');
 c.fillStyle='#fff8e9';c.fillRect(0,0,1684,1190);c.strokeStyle='#8d5935';
 for(const i of [38,50,74]){c.lineWidth=i===50?5:2;c.strokeRect(i,i,1684-2*i,1190-2*i)}
 c.textAlign='center';
 function line(t,y,font,color='#492537'){c.fillStyle=color;c.font=font;c.fillText(t,842,y,1460)}
 line('Л И Т Е Р А Т У Р Н Ы Й   М У З Е Й     •     А Н Н А   А Х М А Т О В А',200,'30px Georgia');
 line('ДИПЛОМ',385,'112px Georgia','#802f43');line('за прохождение квеста «Тайна потерянной рукописи»',475,'43px Georgia');
 line($('graduate').value.trim()||'Читатель музея',655,'96px Caveat, Georgia');
 line('Собраны все семь фрагментов стихотворения',790,'44px Georgia');line('«Я научилась просто, мудро жить…»',884,'italic 51px Georgia');
 line(new Date().toLocaleDateString('ru-RU')+'     ✦     7 / 7',1020,'38px Georgia','#8d5935');
 const jpg=atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]);
 let s='%PDF-1.4\n',offsets=[0];function obj(n,t){offsets.push(s.length);s+=n+' 0 obj\n'+t+'\nendobj\n'}
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /P 4 0 R >> >> /Contents 5 0 R >>');
 obj(4,'<< /Type /XObject /Subtype /Image /Width 1684 /Height 1190 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n'+jpg+'\nendstream');
 const cmd='q 842 0 0 595 0 0 cm /P Do Q';obj(5,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'\nendstream');
 let start=s.length;s+='xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF';
 save(new Blob([Uint8Array.from(s,k=>k.charCodeAt(0))],{type:'application/pdf'}),'Diplom.pdf')
};
function save(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
const plans=[
 'Кто говорит и кому? Выделите два слова, которые меняют настроение. Как устроен переход между началом и финалом? Подтвердите вывод строкой.',
 'Прочитайте выражение буквально. Что в нём невозможно? Назовите два предмета, между которыми переносится признак. Попробуйте заменить образ прямым описанием. Что потерялось?',
 'Подчеркните тезис. Для каждого аргумента найдите пример в тексте и объяснение связи с тезисом. Удалите повтор вступления из вывода. Сверьте цитаты по изданию.',
 'Выберите один предмет в кабинете. Напишите пять предложений о его связи с биографией и стихотворением. Отделите наблюдение от предположения.',
 'Сформулируйте тему, позицию лирического героя и роль художественной детали. Дайте короткий ответ с двумя опорами на текст. Проверьте, раскрыта ли роль каждого примера.',
 'Опишите расставание тремя строками. В первой назовите место, во второй оставьте жест, в третьей — предмет. Уберите слова «грусть» и «печаль». Прочитайте вслух.'
];
let work;
$('sample').onclick=()=>{$('essay').value=['Сжала руки под тёмной вуалью…','Мне голос был. Он звал утешно…','В лирике Ахматовой жест помогает передать волнение. Героиня сжимает руки. Это важно.','Петербург в лирике Ахматовой','Как личное горе становится общим в «Реквиеме»?','На стуле осталась перчатка.'][$('task').selectedIndex]};
$('configure').onclick=()=>$('chat').querySelector('details').open=true;
$('eraseEssay').onclick=()=>{work?.abort();$('feedback').textContent='';$('essay').value=''};
async function analyze(ai){
 work?.abort();const ctrl=work=new AbortController(),text=$('essay').value.trim(),i=$('task').selectedIndex,f=$('feedback');
 const plan=plans[i],local='План самопроверки · '+$('age').value+'\n'+plan+'\n'+['Объясните своими словами.','Добавьте пример из текста.','Сравните два возможных прочтения.','Укажите границы выбранной интерпретации.'][$('age').selectedIndex]+(text?'\nВ тексте слов — '+text.split(/\s+/).length+'. Строк — '+text.split(/\n+/).length+'.':'');
 turn(f);if(!ai||!window.hasAI()){f.textContent=(ai?'Сначала подключите OpenRouter.\n':'')+local;return}
 if(!text&&[0,1,2].includes(i)){f.textContent='Добавьте текст или возьмите пример.';return}
 f.textContent='Подготовка разбора…';let timer=setTimeout(()=>ctrl.abort('timeout'),45000);
 try{
 const result=await window.tutorRequest($('task').value+' · '+$('age').value+'\n'+plan+'\nМатериал ученика:\n'+text,ctrl.signal);
 if(work===ctrl)f.textContent='Разбор ИИ · проверьте цитаты и факты\n\n'+result
 }catch{if(work===ctrl&&(!ctrl.signal.aborted||ctrl.signal.reason==='timeout'))f.textContent='ИИ недоступен. Проверьте подключение и лимиты.\n'+local}
 finally{clearTimeout(timer)}
}
$('guide').onclick=()=>analyze(false);$('tutor').onclick=()=>analyze(true);
let seconds=2700,deadline,interval;
function clock(){ $('clock').textContent=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':') }
function pause(){clearInterval(interval);interval=null;$('start').textContent=seconds?'Старт':'Время вышло'}
function reset(){seconds=Math.min(120,Math.max(1,Math.round(+$('minutes').value)||1))*60;$('minutes').value=seconds/60;pause();clock()}
$('minutes').onchange=reset;$('resetClock').onclick=reset;
$('start').onclick=()=>{if(interval)return pause();if(!seconds)reset();deadline=Date.now()+seconds*1000;
 $('start').textContent='Пауза';interval=setInterval(()=>{seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));clock();if(!seconds)pause()},250)};
$('board').onclick=()=>{$('board').textContent=document.body.classList.toggle('board')?'Обычный вид':'На доску';window.dispatchEvent(new Event('resize'))};
const bank=[
 ['Где прошло детство Ахматовой?','Царское Село','Ташкент','Оксфорд'],
 ['Как называется первый сборник?','Вечер','Чётки','Подорожник'],
 ['В каком году родилась Ахматова?','1889','1899','1901'],
 ['Какую фамилию носила Анна до замужества?','Горенко','Цветаева','Гиппиус'],
 ['Кто из поэтов был её первым мужем?','Николай Гумилёв','Александр Блок','Валерий Брюсов'],
 ['В какой город эвакуировалась Ахматова?','Ташкент','Киев','Оксфорд'],
 ['С каким направлением связана ранняя Ахматова?','Акмеизм','Футуризм','Сентиментализм'],
 ['В каком городе находится Фонтанный дом?','Санкт-Петербург','Одесса','Париж'],
 ['Какая книга вышла в 1917 году?','Белая стая','Чётки','Вечер'],
 ['Какой сборник появился через два года после «Вечера»?','Чётки','Белая стая','Подорожник'],
 ['Какая последовательность верна?','Вечер → Чётки → Белая стая','Чётки → Вечер → Белая стая','Белая стая → Чётки → Вечер'],
 ['Где Ахматова получила почётную степень в 1965 году?','Оксфорд','Кембридж','Сорбонна'],
 ['В каком произведении есть раздел «Вместо предисловия» о тюремных очередях?','Реквием','Вечер','У самого моря'],
 ['Какую поэму Ахматова начала в 1940 году и писала более двух десятилетий?','Поэма без героя','Реквием','У самого моря'],
 ['Что можно установить по строке «Сжала руки под тёмной вуалью…» без домысливания?','Состояние передаётся жестом','Назван точный адрес','Указан год встречи'],
 ['Какой музей связан с Шереметевским дворцом?','Фонтанный дом','Ясная Поляна','Михайловское']
];
let test,rows=get('results',[]),shown=rows;
function generate(){
 let level=$('level').selectedIndex,n=parseInt($('count').value);
 test=shuffle(level===2?bank:bank.slice(level*8,level*8+8)).slice(0,n);
 $('paper').replaceChildren();$('grade').disabled=false;$('mark').textContent='';
 test.forEach(([q,...opts],i)=>{
 let fs=el('fieldset','');fs.append(el('legend',(i+1)+'. '+q));$('paper').append(fs);
 shuffle(opts).forEach(s=>{let l=el('label',''),o=document.createElement('input');o.type='radio';o.name='q'+i;o.value=s;l.append(o,' '+s);fs.append(l)})
 })
}
$('paper').onsubmit=e=>e.preventDefault();$('generate').onclick=generate;$('level').onchange=generate;$('count').onchange=generate;generate();
$('printTest').onclick=()=>{document.body.classList.add('printing');window.print()};
window.addEventListener('afterprint',()=>document.body.classList.remove('printing'));
function stats(a,kind='На устройстве'){
 shown=a;let total=a.reduce((n,r)=>n+r.total,0),right=a.reduce((n,r)=>n+r.score,0);
 $('stats').replaceChildren(el('p',kind+' · работ '+a.length+' · верно '+right+' из '+total+(total?' ('+Math.round(100*right/total)+'%)':'')));
 let t=document.createElement('table');$('stats').append(t);
 for(const [i,line] of records(a).entries()){let tr=t.insertRow();line.forEach(v=>tr.append(el(i?'td':'th',v)))}
}
function records(a){return [['Дата','Код','Работа','Верно','Всего'],...a.map(r=>[new Date(r.stamp).toLocaleString('ru-RU'),r.alias,r.kind,r.score,r.total])]}
window.recordScore=(kind,score,total)=>{
 let alias=$('alias').value.trim().replace(/[^а-яёa-z0-9_-]/gi,'').slice(0,20)||'Гость';
 rows.unshift({kind,score,total,alias,stamp:Date.now()});rows=rows.slice(0,300);stats(rows);
 if(!put('results',rows))$('stats').prepend('Хранилище недоступно. Скачайте CSV до закрытия страницы.')
};
$('grade').onclick=()=>{
 let a=[...$('paper').querySelectorAll(':checked')];
 if(a.length!==test.length){$('mark').textContent='Ответьте на все вопросы.';return}
 let right=0;$('paper').querySelectorAll('input').forEach(o=>{
 let ok=o.value===test[+o.name.slice(1)][1];if(ok&&o.checked)right++;o.disabled=true;
 if(ok||o.checked)o.parentElement.classList.add(ok?'hit':'miss')
 });
 $('grade').disabled=true;$('mark').textContent='Верно '+right+' из '+test.length+' · '+Math.round(right/test.length*100)+'%. Правильные варианты выделены зелёным.';
 window.recordScore('Контрольная',right,test.length)
};
stats(rows);
$('clearScores').onclick=()=>{if(confirm('Удалить местные результаты всех учеников в этом браузере?')){rows=[];put('results',rows);stats(rows)}};
$('csv').onclick=()=>save(new Blob(['\ufeff'+records(shown).map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'Journal.csv');
$('cloud').hidden=!window.CHAT_SERVER;
$('localScores').onclick=()=>{stats(rows);$('teacherPass').value='';$('cloudMsg').textContent=''};
async function cloud(load){
 let msg=$('cloudMsg');
 if(!load&&(!rows.length||!confirm('Отправить в журнал результат «'+rows[0].kind+'» для кода '+rows[0].alias+'?')))return;
 msg.textContent='Подключение…';
 try{
 let data=await window.journal({action:load?'list':'submit',...(load?{password:$('teacherPass').value}:{row:rows[0]})});
 if(load){stats(data.rows,'Общий журнал');clearTimeout(window.hideGrades);window.hideGrades=setTimeout(()=>{$('localScores').click()},180000)}
 msg.textContent=load?'Загружены последние работы.':'Результат отправлен.'
 }catch{msg.textContent='Проверьте код, пароль и подключение журнала D1.'}
 finally{$('teacherPass').value=''}
}
$('loadScores').onclick=()=>cloud(true);$('shareScore').onclick=()=>cloud(false);
})();
