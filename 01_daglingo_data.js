/* DagLingo единая структура уроков для четырёх языков. */
const SOURCES = {
 greetings: 'https://dagperevod.ru/entsiklopediya/vezhlivost/',
 family: 'https://dagperevod.ru/entsiklopediya/semya/',
 numbers: 'https://dagperevod.ru/entsiklopediya/chisla/',
 nature: 'https://dagperevod.ru/entsiklopediya/priroda/'
};
const VOCABULARY = {
 kumyk:{name:'Кумыкский',shortName:'Кумыкский',symbol:'КУ',color:'kumyk',glosbeCode:'kum',lessons:[
  {id:1,title:'Приветствие',subtitle:'',words:[
   {native:'Салам',translation:'Привет',source:SOURCES.greetings},
   {native:'Сав бол',translation:'Спасибо',source:SOURCES.greetings},
   {native:'Гьай',translation:'Да',source:SOURCES.greetings},
   {native:'Ёкъ',translation:'Нет',source:SOURCES.greetings}
  ]},
  {id:2,title:'Семья',subtitle:'Близкие люди',words:[
   {native:'Ана',translation:'Мама',source:SOURCES.family},
   {native:'Ата',translation:'Папа',source:SOURCES.family},
   {native:'Къардашь',translation:'Брат',note:'Форма подтверждена носителем кумыкского языка — владельцем проекта.',source:SOURCES.family},
   {native:'Къызардаш',translation:'Сестра',note:'Форма подтверждена носителем кумыкского языка — владельцем проекта.',source:SOURCES.family}
  ]},
  {id:3,title:'Числа',subtitle:'Считаем от одного до четырёх',words:[
   {native:'Бир',translation:'Один',note:'Форма подтверждена носителем кумыкского языка — владельцем проекта.',source:SOURCES.numbers},
   {native:'Эки',translation:'Два',source:SOURCES.numbers},
   {native:'Уьч',translation:'Три',note:'Форма подтверждена носителем кумыкского языка — владельцем проекта.',source:SOURCES.numbers},
   {native:'Дёрт',translation:'Четыре',source:SOURCES.numbers}
  ]},
  {id:4,title:'Природа',subtitle:'Мир вокруг нас',words:[
   {native:'Гюн',translation:'Солнце',source:SOURCES.nature},
   {native:'Тав',translation:'Гора',source:SOURCES.nature},
   {native:'Таш',translation:'Камень',source:SOURCES.nature},
   {native:'Орман',translation:'Лес',source:SOURCES.nature}
  ]}
 ]},
 dargin:{name:'Даргинский',shortName:'Даргинский',symbol:'ДР',color:'dargin',glosbeCode:'dar',lessons:[
  {id:1,title:'Приветствие',subtitle:'',words:[
   {native:'Салам',translation:'Привет',source:SOURCES.greetings},
   {native:'Баркалла',translation:'Спасибо',source:SOURCES.greetings},
   {native:'ГIе',translation:'Да',source:SOURCES.greetings},
   {native:'АхIен',translation:'Нет',source:SOURCES.greetings}
  ]},
  {id:2,title:'Семья',subtitle:'Близкие люди',words:[
   {native:'Неш',translation:'Мама',note:'В словарях также встречается вариант «Аба».',source:SOURCES.family},
   {native:'Дудеш',translation:'Папа',note:'В словарях также встречается вариант «Ада».',source:SOURCES.family},
   {native:'Узи',translation:'Брат',source:SOURCES.family},
   {native:'Рузи',translation:'Сестра',source:SOURCES.family}
  ]},
  {id:3,title:'Числа',subtitle:'Считаем от одного до четырёх',words:[
   {native:'Ца',translation:'Один',source:SOURCES.numbers},
   {native:'КӀи',translation:'Два',source:SOURCES.numbers},
   {native:'ХӀяб',translation:'Три',source:SOURCES.numbers},
   {native:'Авал',translation:'Четыре',source:SOURCES.numbers}
  ]},
  {id:4,title:'Природа',subtitle:'Мир вокруг нас',words:[
   {native:'БерхIи',translation:'Солнце',source:SOURCES.nature},
   {native:'Дубур',translation:'Гора',source:SOURCES.nature},
   {native:'Тяш',translation:'Камень',source:SOURCES.nature},
   {native:'ВацIа',translation:'Лес',source:SOURCES.nature}
  ]}
 ]},
 avar:{name:'Аварский',shortName:'Аварский',symbol:'АВ',color:'avar',glosbeCode:'av',lessons:[
  {id:1,title:'Приветствие',subtitle:'',words:[
   {native:'Салам',translation:'Привет',source:SOURCES.greetings},
   {native:'Баркала',translation:'Спасибо',source:SOURCES.greetings},
   {native:'Ва',translation:'Да',source:SOURCES.greetings},
   {native:'ГьечIо',translation:'Нет',source:SOURCES.greetings}
  ]},
  {id:2,title:'Семья',subtitle:'Близкие люди',words:[
   {native:'Эбел',translation:'Мама',source:SOURCES.family},
   {native:'Эмен',translation:'Папа',source:SOURCES.family},
   {native:'Вац',translation:'Брат',source:SOURCES.family},
   {native:'Яц',translation:'Сестра',source:SOURCES.family}
  ]},
  {id:3,title:'Числа',subtitle:'Считаем от одного до четырёх',words:[
   {native:'Цо',translation:'Один',source:SOURCES.numbers},
   {native:'КӀиго',translation:'Два',source:SOURCES.numbers},
   {native:'Лъабго',translation:'Три',source:SOURCES.numbers},
   {native:'Ункъо',translation:'Четыре',source:SOURCES.numbers}
  ]},
  {id:4,title:'Природа',subtitle:'Мир вокруг нас',words:[
   {native:'Бакъ',translation:'Солнце',source:SOURCES.nature}, 
   {native:'МегIер',translation:'Гора',source:SOURCES.nature},
   {native:'ГамачI',translation:'Камень',source:SOURCES.nature},
   {native:'Рохь',translation:'Лес',source:SOURCES.nature}
  ]}
 ]},
 lezgin:{name:'Лезгинский',shortName:'Лезгинский',symbol:'ЛЗ',color:'lezgin',glosbeCode:'lez',lessons:[
  {id:1,title:'Приветствие',subtitle:'',words:[
   {native:'Салам',translation:'Привет',source:SOURCES.greetings},
   {native:'Чухсагъул',translation:'Спасибо',source:SOURCES.greetings},
   {native:'Ни',translation:'Да',source:SOURCES.greetings},
   {native:'Ваъ',translation:'Нет',source:SOURCES.greetings}
  ]},
  {id:2,title:'Семья',subtitle:'Близкие люди',words:[
   {native:'Диде',translation:'Мама',source:SOURCES.family},
   {native:'Дах',translation:'Папа',note:'Словарный вариант; в других источниках встречаются также «Буба» и «Апай».',source:SOURCES.family},
   {native:'Стха',translation:'Брат',source:SOURCES.family},
   {native:'Вах',translation:'Сестра',source:SOURCES.family}
  ]},
  {id:3,title:'Числа',subtitle:'Считаем от одного до четырёх',words:[
   {native:'Са',translation:'Один',source:SOURCES.numbers},
   {native:'Кьвед',translation:'Два',source:SOURCES.numbers},
   {native:'Пуд',translation:'Три',source:SOURCES.numbers},
   {native:'Кьуд',translation:'Четыре',source:SOURCES.numbers}
  ]},
  {id:4,title:'Природа',subtitle:'Мир вокруг нас',words:[
   {native:'Рагъ',translation:'Солнце',source:SOURCES.nature},
   {native:'Дагъ',translation:'Гора',source:SOURCES.nature},
   {native:'Къван',translation:'Камень',source:SOURCES.nature},
   {native:'Рук',translation:'Лес',source:SOURCES.nature}
  ]}
 ]}
};

const STATE_KEY='daglingo_progress_v2',MISTAKES_KEY='daglingo_mistakes_v1';
const DEFAULT_STATE={currentLang:null,progress:{},achievements:[],trophies:[]};
const VALID_LANG_KEYS=new Set(Object.keys(VOCABULARY));
const VALID_TIERS=new Set(['bronze','silver','gold','special']);

function normalizePalochka(str){
 return String(str||'').replace(/[I1Ӏӏ|]/g,'Ӏ');
}

function sanitizeNonNegInt(val,max=1000000){
 const n=Number(val);
 if(!Number.isFinite(n)||n<0)return 0;
 return Math.min(max,Math.floor(n));
}

function sanitizeProgressMap(raw){
 const clean={};
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
 for(const key of Object.keys(VOCABULARY)){
  const entry=raw[key];
  if(!entry||typeof entry!=='object'||Array.isArray(entry))continue;
  const validIds=new Set(VOCABULARY[key].lessons.map(x=>x.id));
  const completed=Array.isArray(entry.completedLessons)
   ?[...new Set(entry.completedLessons.map(Number).filter(id=>validIds.has(id)))]
   :[];
  const maxWords=VOCABULARY[key].lessons.reduce((s,l)=>s+l.words.length,0);
  clean[key]={
   completedLessons:completed,
   wordsLearned:Math.min(maxWords,sanitizeNonNegInt(entry.wordsLearned,maxWords)),
   cups:completed.length,
   xp:sanitizeNonNegInt(entry.xp,500000)
  };
 }
 return clean;
}

function sanitizeTrophies(raw){
 if(!Array.isArray(raw))return[];
 const out=[],seen=new Set();
 for(const item of raw){
  if(!item||typeof item!=='object'||Array.isArray(item))continue;
  const id=typeof item.id==='string'?item.id.trim().slice(0,64):'';
  const tier=typeof item.tier==='string'&&VALID_TIERS.has(item.tier)?item.tier:null;
  const title=typeof item.title==='string'?item.title.trim().slice(0,100):'';
  if(!id||!tier||seen.has(id))continue;
  seen.add(id);
  out.push({id,tier,title});
 }

 return out;
 
}

function sanitizeMistakesStore(raw){
 const clean={};
 for(const langKey of Object.keys(VOCABULARY)){
  const validWords=new Map(getLanguageWords(langKey).map(w=>[`${normalizePalochka(w.native)}::${w.translation}`,w]));
  const rawList=Array.isArray(raw?.[langKey])?raw[langKey]:[];
  const map=new Map();
  for(const item of rawList){
   if(!item||typeof item!=='object')continue;
   const key=`${normalizePalochka(String(item.native||'').trim())}::${String(item.translation||'').trim()}`;
   const baseWord=validWords.get(key);
   if(!baseWord)continue;
   map.set(key,{
    native:baseWord.native,
    translation:baseWord.translation,
    lessonId:sanitizeNonNegInt(item.lessonId,100),
    lessonTitle:typeof item.lessonTitle==='string'&&item.lessonTitle.trim()?item.lessonTitle.trim().slice(0,80):'',
    count:Math.max(1,sanitizeNonNegInt(item.count,999))
   });
  }
  clean[langKey]=[...map.values()];
 }
 return clean;
}
function loadMistakes(){
 try{
  const raw=JSON.parse(localStorage.getItem(MISTAKES_KEY)||'{}');
  return sanitizeMistakesStore(raw);
 }catch{
  return sanitizeMistakesStore({});
 }
}
function saveMistakes(){
 try{
  localStorage.setItem(MISTAKES_KEY,JSON.stringify(sanitizeMistakesStore(mistakesStore)));
 }catch(e){
  console.warn('Не удалось сохранить сложные слова DagLingo:',e);
 }
}

function loadState(){
 try{
  const saved=localStorage.getItem(STATE_KEY);
  if(!saved)return structuredClone(DEFAULT_STATE);
  const p=JSON.parse(saved);
  if(!p||typeof p!=='object'||Array.isArray(p))return structuredClone(DEFAULT_STATE);
  const currentLang=typeof p.currentLang==='string'&&VALID_LANG_KEYS.has(p.currentLang)?p.currentLang:null;
  const achievements=Array.isArray(p.achievements)
   ?[...new Set(p.achievements.filter(x=>typeof x==='string'&&x.length<=48))]
   :[];
  return{
   currentLang,
   progress:sanitizeProgressMap(p.progress),
   achievements,
   trophies:sanitizeTrophies(p.trophies)
  };
 }catch(e){
  console.warn('Не удалось прочитать прогресс DagLingo:',e);
  return structuredClone(DEFAULT_STATE);
 }
}
function saveState(){
 try{
  const safePayload={
   currentLang:typeof appState.currentLang==='string'&&VALID_LANG_KEYS.has(appState.currentLang)?appState.currentLang:null,
   progress:sanitizeProgressMap(appState.progress),
   achievements:Array.isArray(appState.achievements)?appState.achievements.slice(0,50):[],
   trophies:sanitizeTrophies(appState.trophies)
  };
  localStorage.setItem(STATE_KEY,JSON.stringify(safePayload));
 }catch(e){
  console.warn('Не удалось сохранить прогресс DagLingo:',e);
 }
}

let appState=loadState(),mistakesStore=loadMistakes(),currentLessonData=null,quizState=null;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

function showScreen(id){
 $$('.screen').forEach(s=>s.classList.toggle('active',s.id===`screen-${id}`));
 $$('.nav__btn').forEach(b=>b.classList.toggle('active',b.dataset.screen===id));
 if(id==='profile')renderProfile();
 window.scrollTo({top:0,behavior:'smooth'});
}
function getLanguageWords(k){return VOCABULARY[k].lessons.flatMap(l=>l.words)}
function getLanguageProgress(k){
 if(!appState.progress[k])appState.progress[k]={completedLessons:[],wordsLearned:0,cups:0,xp:0};
 const p=appState.progress[k];
 if(!Array.isArray(p.completedLessons))p.completedLessons=[];
 const validIds=new Set(VOCABULARY[k].lessons.map(x=>x.id));
 p.completedLessons=p.completedLessons.filter(id=>validIds.has(id));
 return p;
}
function pluralize(n,one,few,many){
 n=Math.abs(n)%100;
 const last=n%10;
 if(n>10&&n<20)return many;
 if(last>1&&last<5)return few;
 if(last===1)return one;
 return many;
}

function recordWordMistake(langKey,word,lesson=null){
 if(!VALID_LANG_KEYS.has(langKey)||!word)return;
 const list=mistakesStore[langKey]||(mistakesStore[langKey]=[]);
 const normNative=normalizePalochka(word.native);
 const existing=list.find(item=>normalizePalochka(item.native)===normNative&&item.translation===word.translation);
 if(existing){
  existing.count=Math.min(999,(existing.count||1)+1);
  if(lesson&&!existing.lessonTitle){
   existing.lessonId=lesson.id;
   existing.lessonTitle=lesson.title;
  }
 }else{
  list.push({
   native:word.native,
   translation:word.translation,
   lessonId:lesson?.id||0,
   lessonTitle:lesson?.title||'',
   count:1
  });
 }
 if(quizState){
  if(!Array.isArray(quizState.sessionMistakes))quizState.sessionMistakes=[];
  if(!quizState.sessionMistakes.some(w=>normalizePalochka(w.native)===normNative&&w.translation===word.translation)){
   quizState.sessionMistakes.push(word);
  }
 }
 saveMistakes();
}

function clearWordMistake(langKey,word){
 if(!VALID_LANG_KEYS.has(langKey)||!word||!Array.isArray(mistakesStore[langKey]))return;
 const normNative=normalizePalochka(word.native);
 mistakesStore[langKey]=mistakesStore[langKey].filter(
  item=>!(normalizePalochka(item.native)===normNative&&item.translation===word.translation)
 );
 saveMistakes();
}

function getAllMistakes(){
 const out=[];
 for(const [langKey,langData] of Object.entries(VOCABULARY)){
  for(const item of (mistakesStore[langKey]||[])){
   out.push({...item,langKey,langName:langData.name});
  }
 }
 return out;
}

function renderMistakeChips(container,items){
 container.replaceChildren();
 if(!items.length)return;
 const wrap=document.createElement('div');
 wrap.className='mistake-review__chips';
 items.forEach(item=>{
  const chip=document.createElement('span');
  chip.className='mistake-chip';
  const native=document.createElement('strong');
  native.textContent=item.native;
  const tr=document.createElement('span');
  tr.textContent=`— ${item.translation}`;
  chip.append(native,tr);
  wrap.appendChild(chip);
 });
 container.appendChild(wrap);
}

function startMistakeReview(words,langKey,title='Повтор сложных слов',subtitle='Тренируем слова, где были ошибки'){
 if(!Array.isArray(words)||!words.length||!VALID_LANG_KEYS.has(langKey))return;
 const cleanWords=words.map(w=>({native:w.native,translation:w.translation}));
 currentLessonData={
  langKey,
  lesson:{id:0,title,subtitle,words:cleanWords,isReview:true}
 };
 stopSpeedTimer();
 matchChosen=null;
 matchPairs=0;
 const modeVal=['choice','typing','matching','speed'].includes($('#quiz-mode')?.value)?$('#quiz-mode').value:'choice';
 const targetCount=Math.min(4,cleanWords.length);
 quizState={
  index:0,
  correct:0,
  answered:false,
  lastAnswerCorrect:false,
  mode:modeVal,
  answerStreak:0,
  bestStreak:0,
  isReview:true,
  targetCount,
  sessionMistakes:[]
 };
 $('#lesson-title').textContent=title;
 $('#lesson-subtitle').textContent=subtitle;
 $('#lesson-step-label').textContent='Повтор сложных слов';
 $('#lesson-progress').style.width='50%';
 $('#study-panel').hidden=true;
 $('#quiz-panel').hidden=false;
 $('#lesson-result').hidden=true;
 showScreen('lesson');
 setBirdMood('calm');
 initLessonBird();
 renderQuizQuestion();
 if(quizState.mode==='speed')startSpeedTimer();
}

function renderHome(){
 const total=Object.values(VOCABULARY).reduce((s,l)=>s+l.lessons.reduce((n,x)=>n+x.words.length,0),0);
 $('#home-word-count').textContent=total;
 $('#home-language-count').textContent=Object.keys(VOCABULARY).length;
 $$('.lang-card').forEach(c=>{
  const l=VOCABULARY[c.dataset.lang];
  if(!l)return;
  $('.lang-card__name',c).textContent=l.name;
  $('.lang-card__meta',c).textContent=`${getLanguageWords(c.dataset.lang).length} слов и выражений · ${l.lessons.length} уроков`;
  const p=getLanguageProgress(c.dataset.lang);
  $('.lang-card__progress',c).textContent=`${p.completedLessons.length}/${l.lessons.length} уроков пройдено`;
 });
}

