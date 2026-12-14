document.addEventListener('click',e=>{
 const nav=e.target.closest('.nav__btn');if(nav)return showScreen(nav.dataset.screen);
 const lang=e.target.closest('.lang-card__btn');if(lang){const k=lang.closest('.lang-card')?.dataset.lang;if(k&&VALID_LANG_KEYS.has(k)){appState.currentLang=k;saveState();return renderPath(k)}}
 const tile=e.target.closest('.path-stop');if(tile&&!tile.disabled){const l=VOCABULARY[appState.currentLang],lesson=l?.lessons.find(x=>x.id===Number(tile.dataset.lessonId));if(lesson)startLesson(appState.currentLang,lesson);return}
 const action=e.target.closest('[data-action]')?.dataset.action;
 if(action==='go-home')return showScreen('home');
 if(action==='go-path')return renderPath(appState.currentLang);
 if(action==='complete-lesson'){$('#reward-lesson-name').textContent=currentLessonData?.lesson.title||'Урок';$('#reward-word-count').textContent=currentLessonData?.lesson.words.length||0;renderRewardProgress();renderHome();return showScreen('reward')}
 const answer=e.target.closest('.quiz-option');if(answer)return answerQuestion(answer.dataset.answer);
});
$('#btn-start-quiz').addEventListener('click',startQuiz);
$('#btn-next-question').addEventListener('click',nextQuestion);
$('#btn-retry-quiz').addEventListener('click',startQuiz);
$('#btn-review-done').addEventListener('click',()=>renderPath(appState.currentLang));
$('#btn-review-mistakes').addEventListener('click',()=>{
 if(!currentLessonData||!quizState?.sessionMistakes?.length)return;
 startMistakeReview(
  quizState.sessionMistakes,
  currentLessonData.langKey,
  `Ошибки · ${currentLessonData.lesson.title}`,
  'Быстрый повтор слов из последней проверки'
 );
});
$('#btn-reward-mistakes').addEventListener('click',()=>{
 if(!currentLessonData||!quizState?.sessionMistakes?.length)return;
 startMistakeReview(
  quizState.sessionMistakes,
  currentLessonData.langKey,
  `Ошибки · ${currentLessonData.lesson.title}`,
  'Быстрый повтор слов из урока'
 );
});
$('#btn-profile-review-mistakes').addEventListener('click',()=>{
 const all=getAllMistakes();
 if(!all.length)return;
 const preferredLang=appState.currentLang&&mistakesStore[appState.currentLang]?.length
  ?appState.currentLang
  :all[0].langKey;
 const words=mistakesStore[preferredLang]||all;
 startMistakeReview(
  words,
  preferredLang,
  `Сложные слова · ${VOCABULARY[preferredLang].name}`,
  'Повторяем слова, в которых были ошибки'
 );
});
$('#btn-complete-lesson').addEventListener('click',()=>{
 if(!currentLessonData)return;
 $('#reward-lesson-name').textContent=currentLessonData.lesson.title;
 $('#reward-word-count').textContent=currentLessonData.lesson.words.length;
 renderRewardProgress();renderHome();showScreen('reward');
 if(appState.lastRewardXp)playUiSound('xp');
 if(appState.lastTrophy)playUiSound('trophy');
});
$('#btn-continue-path').addEventListener('click',()=>renderPath(appState.currentLang));

const PROFILE_KEY='daglingo_profile_v1',SETTINGS_KEY='daglingo_settings_v1';
const ALLOWED_AVATARS=new Set(['🙂','😎','🦊','🐻','🐼','🦁','🐸','🌟']);
let userProfile={name:'',avatar:'🙂'},userSettings={theme:'light',sound:true,calm:false},speedTimer=null,matchChosen=null,matchPairs=0,sharedAudioContext=null;
try{
 const parsedProfile=JSON.parse(localStorage.getItem(PROFILE_KEY)||'{}');
 if(parsedProfile&&typeof parsedProfile==='object'&&!Array.isArray(parsedProfile)){
  if(typeof parsedProfile.name==='string')userProfile.name=parsedProfile.name.trim().slice(0,24);
  if(typeof parsedProfile.avatar==='string'&&ALLOWED_AVATARS.has(parsedProfile.avatar))userProfile.avatar=parsedProfile.avatar;
 }
}catch{}
try{
 const parsedSettings=JSON.parse(localStorage.getItem(SETTINGS_KEY)||'{}');
 if(parsedSettings&&typeof parsedSettings==='object'&&!Array.isArray(parsedSettings)){
  if(parsedSettings.theme==='light'||parsedSettings.theme==='dark')userSettings.theme=parsedSettings.theme;
  if(typeof parsedSettings.sound==='boolean')userSettings.sound=parsedSettings.sound;
  if(typeof parsedSettings.calm==='boolean')userSettings.calm=parsedSettings.calm;
 }
}catch{}

function canPlaySound(){
 return !!userSettings.sound && !userSettings.calm;
}

function themeApply(){
 document.documentElement.dataset.theme=userSettings.theme;
 document.documentElement.dataset.calm=userSettings.calm?'true':'false';
 $('#theme-setting').value=userSettings.theme;
 $('#sound-setting').checked=!!userSettings.sound;
 $('#calm-setting').checked=!!userSettings.calm;
 const m=$('meta[name="theme-color"]');
 if(m)m.content=userSettings.theme==='dark'?'#111a15':'#f5f8f6';
}

async function ensureAudioCtx(){
 const A=window.AudioContext||window.webkitAudioContext;
 if(!A)return null;
 if(!sharedAudioContext||sharedAudioContext.state==='closed')sharedAudioContext=new A();
 if(sharedAudioContext.state==='suspended'){
  try{await sharedAudioContext.resume();}catch{}
 }
 return sharedAudioContext;
}

async function soundAnswer(ok){
 if(!canPlaySound())return;
 try{
  const c=await ensureAudioCtx();
  if(!c)return;
  const t=c.currentTime;
  const notes=ok?[523.25,659.25,783.99]:[293.66,220];
  const wave=ok?'triangle':'sine';
  const peak=ok?.085:.065;
  notes.forEach((f,i)=>{
   const o=c.createOscillator(),g=c.createGain(),at=t+i*(ok?.085:.12),dur=ok?.22:.24;
   o.type=wave;
   o.frequency.setValueAtTime(f,at);
   g.gain.setValueAtTime(.0001,at);
   g.gain.exponentialRampToValueAtTime(peak,at+.02);
   g.gain.exponentialRampToValueAtTime(.0001,at+dur);
   o.connect(g);g.connect(c.destination);
   o.start(at);o.stop(at+dur+.02);
  });
 }catch(e){console.warn('Не удалось воспроизвести звук:',e)}
}

async function playUiSound(kind){
 if(!canPlaySound())return;
 const patterns={
  click:{notes:[740],duration:.055,gain:.03,type:'sine'},
  bird:{notes:[880,1174.66],duration:.11,gain:.04,type:'triangle'},
  xp:{notes:[523.25,659.25,783.99,1046.5],duration:.12,gain:.06,type:'triangle'},
  unlock:{notes:[659.25,783.99,987.77,1174.66],duration:.15,gain:.05,type:'triangle'},
  trophy:{notes:[523.25,659.25,783.99,1046.5,1318.51],duration:.18,gain:.065,type:'triangle'}
 };
 const pattern=patterns[kind];if(!pattern)return;
 try{
  const c=await ensureAudioCtx();
  if(!c)return;
  const start=c.currentTime;
  pattern.notes.forEach((frequency,i)=>{
   const oscillator=c.createOscillator(),gain=c.createGain(),at=start+i*pattern.duration;
   oscillator.type=pattern.type;oscillator.frequency.setValueAtTime(frequency,at);
   gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(pattern.gain,at+.015);gain.gain.exponentialRampToValueAtTime(.0001,at+pattern.duration*.95);
   oscillator.connect(gain);gain.connect(c.destination);
   oscillator.start(at);oscillator.stop(at+pattern.duration+.02);
  });
 }catch(error){console.warn('Не удалось воспроизвести эффект DagLingo:',error)}
}

function getEffectiveStreak(){
 const today=new Date().toLocaleDateString('en-CA');
 const yesterday=new Date(Date.now()-86400000).toLocaleDateString('en-CA');
 const last=localStorage.getItem('daglingo_last_day');
 const n=sanitizeNonNegInt(localStorage.getItem('daglingo_streak')||0,36500);
 if(!last||(last!==today&&last!==yesterday)){
  if(n!==0){
   localStorage.setItem('daglingo_streak','0');
  }
  return 0;
 }
 return n;
}

const renderProfileBase=renderProfile;
renderProfile=function(){
 if(syncTrophyCollection())saveState();renderProfileBase();
 $('#profile-name').value=userProfile.name||'';
 $('#profile-avatar').value=userProfile.avatar||'🙂';
 $('#profile-avatar-preview').textContent=userProfile.avatar||'🙂';
 $('#stat-streak').textContent=String(getEffectiveStreak());
 const list=$('#trophy-collection');
 if(list){
  list.replaceChildren();
  const titles={bronze:'Бронзовый кубок',silver:'Серебряный кубок',gold:'Золотой кубок',special:'Кубок мастера языков'};
  (appState.trophies||[]).forEach(t=>{
   const card=document.createElement('article');card.className=`trophy-card trophy-card--${t.tier}`;
   const icon=document.createElement('span');icon.className='trophy-card__icon';
   icon.textContent=t.tier==='bronze'?'🥉':t.tier==='silver'?'🥈':t.tier==='gold'?'🏆':'💎';
   const name=document.createElement('strong');name.textContent=t.title||titles[t.tier];
   card.append(icon,name);list.append(card);
  });
  if(!list.children.length){
   const empty=document.createElement('p');empty.className='empty-state';
   empty.textContent='Кубки появятся по мере прохождения этапов.';list.append(empty);
  }
 }
};

const showScreenBase=showScreen;
showScreen=function(id){
 if(id!=='lesson'){stopSpeedTimer();if(lessonBirdState?.raf)cancelAnimationFrame(lessonBirdState.raf);if(lessonBirdState?.observer)lessonBirdState.observer.disconnect();if(lessonBirdState?.renderer){lessonBirdState.renderer.dispose();lessonBirdState=null}}
 if(id!=='path'&&path3DState){if(path3DState.raf)cancelAnimationFrame(path3DState.raf);if(path3DState.observer)path3DState.observer.disconnect();path3DState.renderer?.dispose();path3DState=null}
 if(id!=='reward'&&cup3DState){if(cup3DState.raf)cancelAnimationFrame(cup3DState.raf);cup3DState.renderer?.dispose();cup3DState=null}
 showScreenBase(id);
 if(id==='settings')themeApply();
 if(id==='reward')initCup3D();
};

function streakUpdate(){
 const today=new Date().toLocaleDateString('en-CA'),last=localStorage.getItem('daglingo_last_day'),yesterday=new Date(Date.now()-86400000).toLocaleDateString('en-CA');
 let n=sanitizeNonNegInt(localStorage.getItem('daglingo_streak')||0,36500);
 if(last!==today){n=last===yesterday?n+1:1;localStorage.setItem('daglingo_streak',String(n));localStorage.setItem('daglingo_last_day',today)}
}
function stopSpeedTimer(){if(speedTimer){clearInterval(speedTimer);speedTimer=null}}
function startSpeedTimer(){
 stopSpeedTimer();let left=30;
 $('#quiz-timer').hidden=false;$('#quiz-timer').textContent='⏱ '+left+' сек.';
 speedTimer=setInterval(()=>{
  left--;$('#quiz-timer').textContent='⏱ '+left+' сек.';
  if(left<=0){
   stopSpeedTimer();
   const target=quizState?.targetCount||4;
   if((quizState?.correct||0)>=target)finishQuiz();
   else{setBirdMood('oops');$('#quiz-panel').hidden=true;$('#lesson-result').hidden=false;$('#lesson-result-title').textContent='Время вышло';$('#lesson-result-text').textContent='Правильных ответов: '+(quizState?.correct||0)+' из '+target+'. Попробуй ещё раз.';$('#btn-retry-quiz').hidden=false;$('#btn-complete-lesson').hidden=true;$('#btn-review-done').hidden=true}
  }
 },1000);
}

const renderQuizBase=renderQuizQuestion;
renderQuizQuestion=function(){
 renderQuizBase();if(!quizState||!currentLessonData)return;
 const words=currentLessonData.lesson.words,mode=quizState.mode||'choice',target=quizState.targetCount||4;
 $('#quiz-extra').replaceChildren();$('#quiz-timer').hidden=mode!=='speed';
 if(mode==='typing'){
  $('#quiz-options').replaceChildren();
  const label=document.createElement('label');label.htmlFor='typed-answer';label.className='sr-only';label.textContent='Введи перевод на русском';
  const input=document.createElement('input');input.id='typed-answer';input.className='quiz-answer-input';input.placeholder='Введи перевод на русском';input.autocomplete='off';input.maxLength=80;
  const btn=document.createElement('button');btn.className='btn btn--primary';btn.textContent='Проверить';btn.type='button';
  btn.onclick=()=>{
   if(quizState.answered)return;
   const q=words[quizState.index%words.length];
   const ok=normalizePalochka($('#typed-answer').value.trim()).toLocaleLowerCase('ru')===normalizePalochka(q.translation).toLocaleLowerCase('ru');
   quizState.answered=true;quizState.lastAnswerCorrect=ok;
   if(ok){
    quizState.correct++;
    quizState.answerStreak=(quizState.answerStreak||0)+1;
    quizState.bestStreak=Math.max(quizState.bestStreak||0,quizState.answerStreak);
    if(quizState.isReview)clearWordMistake(currentLessonData.langKey,q);
    setBirdMood('happy');
   }else{
    quizState.answerStreak=0;
    recordWordMistake(currentLessonData.langKey,q,currentLessonData.lesson);
    setBirdMood('oops');
   }
   soundAnswer(ok);$('#typed-answer').disabled=true;btn.disabled=true;
   $('#quiz-feedback').textContent=ok?'Верно! Отличная работа.':'Правильный ответ: '+q.translation;
   $('#quiz-feedback').className='quiz-feedback '+(ok?'is-correct':'is-wrong');
   $('#btn-next-question').hidden=false;
   $('#btn-next-question').textContent=ok?(quizState.correct>=target?'Завершить проверку':'Следующий вопрос'):'Попробовать ещё раз';
  };
  $('#quiz-extra').append(label,input,btn);
  input.addEventListener('keydown',e=>{if(e.key==='Enter')btn.click()});
 }else if(mode==='matching'){
  $('#quiz-native').textContent='Соедини слова с переводами';$('#quiz-options').replaceChildren();
  const wrap=document.createElement('div');wrap.className='matching-wrap';
  const l=document.createElement('div'),r=document.createElement('div');l.className=r.className='matching-grid';
  const pairWords=words.slice(0,Math.min(target,words.length));
  shuffle(pairWords).forEach(w=>{
   const b=document.createElement('button');b.type='button';b.className='match-word';b.textContent=w.native;b.dataset.native=w.native;
   b.onclick=()=>{
    if(quizState.answered)return;
    if(matchChosen===w.native){
     matchChosen=null;
     b.classList.remove('is-selected');
     return;
    }
    matchChosen=w.native;
    $$('.match-word').forEach(x=>x.classList.toggle('is-selected',x===b));
   };
   l.append(b);
  });
  shuffle(pairWords).forEach(w=>{
   const b=document.createElement('button');b.type='button';b.className='match-word';b.textContent=w.translation;b.dataset.translation=w.translation;
   b.onclick=()=>{
    if(!matchChosen||quizState.answered)return;
    const word=pairWords.find(x=>x.native===matchChosen);
    if(word&&word.translation===w.translation){
     const a=$$('.match-word').find(x=>x.dataset.native===matchChosen);
     if(a){a.disabled=true;a.classList.remove('is-selected');a.classList.add('is-matched')}
     b.disabled=true;b.classList.add('is-matched');
     if(quizState.isReview)clearWordMistake(currentLessonData.langKey,word);
     matchPairs++;quizState.answerStreak=(quizState.answerStreak||0)+1;quizState.bestStreak=Math.max(quizState.bestStreak||0,quizState.answerStreak);
     setBirdMood('happy');soundAnswer(true);
     $('#quiz-feedback').textContent='Пара найдена!';$('#quiz-feedback').className='quiz-feedback is-correct';
     $('#quiz-counter').textContent='Найдено пар: '+matchPairs+' из '+pairWords.length;matchChosen=null;
     if(matchPairs===pairWords.length){
      quizState.correct=target;
      quizState.answered=true;
      quizState.lastAnswerCorrect=true;
      $('#btn-next-question').hidden=false;
      $('#btn-next-question').textContent='Завершить проверку';
     }
    }else{
     const chosenWord=pairWords.find(x=>x.native===matchChosen);
     if(chosenWord)recordWordMistake(currentLessonData.langKey,chosenWord,currentLessonData.lesson);
     matchChosen=null;
     $$('.match-word').forEach(x=>x.classList.remove('is-selected'));
     quizState.answerStreak=0;setBirdMood('oops');soundAnswer(false);
     $('#quiz-feedback').textContent='Не совпало. Попробуй ещё раз.';$('#quiz-feedback').className='quiz-feedback is-wrong';
    }
   };
   r.append(b);
  });
  wrap.append(l,r);$('#quiz-extra').append(wrap);
  matchChosen=null;matchPairs=0;$('#quiz-counter').textContent='Найди '+pairWords.length+' пары';
 }
};

const finishBase=finishQuiz;
finishQuiz=function(){
 const target=quizState?.targetCount||4,passed=(quizState?.correct||0)>=target;
 stopSpeedTimer();finishBase();
 if(!passed)return;
 streakUpdate();
 const done=Object.keys(VOCABULARY).reduce((n,k)=>n+getLanguageProgress(k).completedLessons.length,0),
       learned=Object.keys(VOCABULARY).reduce((n,k)=>n+getLanguageProgress(k).wordsLearned,0);
 const add=id=>{if(!appState.achievements.includes(id))appState.achievements.push(id)};
 if(done>=4)add('four_lessons');
 if(learned>=32)add('word_collector');
 if(done>=8)add('persistent');
 if(getEffectiveStreak()>=3)add('three_day_streak');
 Object.keys(VOCABULARY).forEach(k=>{if(getLanguageProgress(k).completedLessons.length===VOCABULARY[k].lessons.length)add('language_'+k)});
 saveState();
};

$('#save-profile').addEventListener('click',()=>{
 userProfile.name=$('#profile-name').value.trim().slice(0,24);
 const av=$('#profile-avatar').value;
 userProfile.avatar=ALLOWED_AVATARS.has(av)?av:'🙂';
 localStorage.setItem(PROFILE_KEY,JSON.stringify(userProfile));
 $('#profile-avatar-preview').textContent=userProfile.avatar;
 $('#profile-save-note').textContent='Профиль сохранён на этом устройстве.';
 if($('#screen-lesson')?.classList.contains('active'))setBirdMood(birdMood);
});
$('#profile-avatar').addEventListener('change',e=>{
 const av=e.target.value;
 $('#profile-avatar-preview').textContent=ALLOWED_AVATARS.has(av)?av:'🙂';
});
$('#theme-setting').addEventListener('change',e=>{
 userSettings.theme=e.target.value==='dark'?'dark':'light';
 localStorage.setItem(SETTINGS_KEY,JSON.stringify(userSettings));themeApply();
});
$('#sound-setting').addEventListener('change',e=>{
 userSettings.sound=!!e.target.checked;
 localStorage.setItem(SETTINGS_KEY,JSON.stringify(userSettings));
 if(canPlaySound())playUiSound('click');
});
$('#calm-setting').addEventListener('change',e=>{
 userSettings.calm=!!e.target.checked;
 localStorage.setItem(SETTINGS_KEY,JSON.stringify(userSettings));
 themeApply();if(userSettings.calm)setBirdMood('calm');
});
$('#reset-progress').addEventListener('click',()=>{
 if(confirm('Точно сбросить прогресс, профиль и достижения на этом устройстве?')){
  ['daglingo_progress_v2',MISTAKES_KEY,PROFILE_KEY,SETTINGS_KEY,'daglingo_streak','daglingo_last_day'].forEach(k=>localStorage.removeItem(k));
  appState=structuredClone(DEFAULT_STATE);
  mistakesStore=sanitizeMistakesStore({});
  currentLessonData=null;
  quizState=null;
  userProfile={name:'',avatar:'🙂'};
  userSettings={theme:'light',sound:true,calm:false};
  renderHome();
  themeApply();
  showScreen('home');
  try{location.reload();}catch{}
 }
});
$('#quiz-mode').addEventListener('change',()=>{if(currentLessonData){stopSpeedTimer();startQuiz()}});
document.addEventListener('pointerdown',()=>{
 if(canPlaySound())ensureAudioCtx();
},{passive:true});
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(button&&!button.disabled&&!button.matches('.quiz-option,.match-word'))playUiSound('click');
},{capture:true});

renderHome();showScreen('home');themeApply();