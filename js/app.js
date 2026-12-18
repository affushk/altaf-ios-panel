import {visualFor} from './official-visuals.js';
import {el,makePage,openZoom,chapterLink,linkFor,phonePdfLink} from './book-reader.js';
import {tr,copyFor,titleFor,langs,volumeOf,volumeName,rom} from './languages.js';
import {search} from './search.js';
import {entries} from './timeline.js';
import {load,save,toggle,visit} from './bookmarks.js';
const $=id=>document.getElementById(id), st=load(), root=document.documentElement, reader=$('reader'), panel=$('panel');
if(!langs.includes(st.lang))st.lang='hinglish';
if(!['page','scroll'].includes(st.mode))st.mode='page';
const t=k=>tr(st.lang,k), readArt=openZoom($('art'));
let pages=[],byId=new Map(),years=new Map(),quiz=[],active=1,indexed='',installEvent,observer,scrollToken=0,sourceState={},currentTimeline=1939,quizIndex=0,score=0,answered=false,speech,focus=false;
const labels=()=>{root.lang=st.lang==='hinglish'?'hi-Latn':st.lang;root.dataset.theme=st.theme;root.dataset.readerMode=st.mode;root.dataset.type=['classic','clean','editorial'].includes(st.type)?st.type:'classic';root.dataset.spacing=['compact','balanced','relaxed'].includes(st.spacing)?st.spacing:'balanced';root.style.setProperty('--body',Number(st.font)+'rem');$('lang').value=st.lang;for(const e of document.querySelectorAll('[data-label]'))e.textContent=t(e.dataset.label);$('type-menu').setAttribute('aria-label',({en:'Reading appearance',hi:'पढ़ने का रूप',hinglish:'Font aur reading style'}[st.lang]));$('book-menu').setAttribute('aria-label',t('settings')+' / '+t('index'));$('quick-bookmark').setAttribute('aria-label',t('bookmark'));$('connection').textContent=t(navigator.onLine?'online':'offline');$('mode').textContent=t(st.mode==='page'?'scroll':'paged')};
const get=path=>fetch(path).then(r=>{if(!r.ok)throw Error(path+' '+r.status);return r.json()});
function last(){return pages.at(-1)?.id??1}
function fromHash(){const n=Number(new URLSearchParams(location.hash.slice(1)).get('page'));return byId.has(n)?n:null}
function updateNav(id,persist=true){
 active=id;if(persist)visit(st,id);const i=pages.findIndex(p=>p.id===id);$('page-number').textContent=t('page')+' '+(i+1)+' / '+pages.length;
 $('progress').setAttribute('aria-valuenow',i+1);$('progress').setAttribute('aria-valuemax',pages.length);$('progress').firstElementChild.style.width=100*(i+1)/pages.length+'%';
 $('prev').disabled=i<=0;$('next').disabled=i===pages.length-1;
 for(const [key,idBtn] of [['bookmarks','bookmark'],['bookmarks','quick-bookmark'],['favorites','favorite']])$(idBtn).setAttribute('aria-pressed',st[key].includes(id)?'true':'false');
 $('continue').disabled=!byId.has(st.page)||st.page===1;
}
function nearby(p){
 let ids=p.related??[], more=pages.filter(q=>q.id!==p.id&&volumeOf(q.id)===volumeOf(p.id)).sort((a,b)=>Math.abs(a.id-p.id)-Math.abs(b.id-p.id)).slice(0,3);
 return [...new Map([...ids.map(i=>byId.get(i)).filter(Boolean),...more].map(p=>[p.id,p])).values()].slice(0,4)
}
function castFor(p){
 if(p.id<56||p.id>88)return [];
 const cast=Object.entries(p.facts??{}).filter(([k])=>/main characters|antagonist|main villain/i.test(k)).map(([,v])=>String(v).toLowerCase()).join(' ');
 const synonyms={'Spider-Man':['peter parker','miles morales','spider-gwen'],'Iron Man':['tony stark'],'Captain America':['steve rogers','sam wilson','bucky barnes'],'Black Panther':['t’challa',"t'challa"],'Scarlet Witch':['wanda maximoff'],'Captain Marvel':['carol danvers'],'Doctor Doom':['victor von doom','god emperor doom'],'Green Goblin':['norman osborn'],'Venom':['eddie brock'],'Carnage':['cletus kasady'],'Hulk':['bruce banner'],'Doctor Strange':['stephen strange'],'Ant-Man':['hank pym','scott lang'],'Daredevil':['matt murdock'],'Wolverine':['logan']};
 return pages.filter(q=>q.character&&q.sources?.[0]&&[q.character,...(synonyms[q.character]??[])].some(term=>cast.includes(term.toLowerCase()))).slice(0,8)
}
function make(p){
 const cast=castFor(p);const a=makePage(p,st.lang,readArt,nearby(p),cast,visualFor(p));
 if(p.id===3){const box=a.querySelector('.inline-index');for(const group of groupPages(pages))box.append(group)}
 return a;
}
function paint(animate=0){observer?.disconnect();scrollToken++;
 const nodes=st.mode==='page'?[make(byId.get(active))]:pages.map(make);
 if(animate&&st.mode==='page')nodes[0].classList.add('turn',animate<0?'turn-back':'turn-forward');
 reader.replaceChildren(...nodes);updateNav(active,false);
 if(st.mode==='scroll'&&'IntersectionObserver'in window){
 const token=scrollToken;
 observer=new IntersectionObserver(es=>{
  if(token!==scrollToken||lockedScroll||panel.open||$('art').open)return;
  const visible=es.filter(e=>e.isIntersecting).sort((a,b)=>Math.abs(a.boundingClientRect.top)-Math.abs(b.boundingClientRect.top));
  if(!visible.length)return;
  const id=Number(visible[0].target.dataset.page);
  if(id!==active){updateNav(id);history.replaceState(null,'',linkFor(id))}
 },{rootMargin:'-12% 0px -65% 0px'});nodes.forEach(el=>observer.observe(el))
 }
}
let lockedScroll=false,releaseScroll;
function moveScroll(id,animate=false){
 lockedScroll=true;clearTimeout(releaseScroll);
 if(st.mode==='scroll')$('chapter-'+id)?.scrollIntoView({behavior:animate&& !matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant',block:'start'});
 else window.scrollTo({top:0,behavior:'instant'});
 releaseScroll=setTimeout(()=>{lockedScroll=false},animate?640:230)
}
function stopVoice(){if('speechSynthesis'in window)speechSynthesis.cancel();speech=null;const b=$('listen');if(b)b.textContent=t('listen')}
function go(id,{route=true,animate=true,scroll=true}={}){
 if(!byId.has(id))return;
 const direction=id<active?-1:1;stopVoice();updateNav(id);
 if(route&&location.hash!==linkFor(id))history.pushState(null,'',linkFor(id));
 bookMenu(false);if(st.mode==='page'){reader.style.removeProperty('--drag');paint(animate?direction:0)}
 if(scroll)moveScroll(id,animate&&st.mode==='scroll');
}
function step(delta){const i=pages.findIndex(p=>p.id===active);if(pages[i+delta])go(pages[i+delta].id)}
const lookTitle=()=>({en:'Reading appearance',hi:'पढ़ने का रूप',hinglish:'Font aur reading style'}[st.lang]);
function showPanel(name){indexed=name;$('panel-title').textContent=name==='appearance'?lookTitle():t(name);sourceState={};bodyFor(name);if(!panel.open)panel.showModal()}
function groupPages(items){
 const groups=new Map();
 for(const p of items){const v=volumeOf(p.id);if(!groups.has(v))groups.set(v,[]);groups.get(v).push(p)}
 return [...groups].map(([v,items])=>el('details',{open:''},el('summary',{},t('volume')+' '+rom(v)+' · '+volumeName(v,st.lang)),list(items)));
}
function list(items){return el('ul',{class:'chapter-list'},items.map(p=>el('li',{},chapterLink(p,st.lang))))}
function select(id,opts,value){const r=el('select',{id},opts.map(([x,n])=>el('option',{value:x},n)));r.value=value??'';return r}
function field(label,u){return el('label',{},label,u)}
function note(text){return el('p',{class:'dialog-note'},text)}
function bodyFor(view){
 const body=$('panel-body');body.replaceChildren();
 if(view==='index'){
  const q=el('input',{id:'query',type:'search',placeholder:'Spider-Man, #15…',value:sourceState.query??''});
  const year=select('year',[['',t('all')],...[...years.keys()].reverse().map(y=>[y,String(y)])],sourceState.year);
  const kind=select('kind',[['',t('all')],...['comics','mcu','guide'].map(k=>[k,t(k)])],sourceState.kind);
  const character=select('character',[['',t('all')],...pages.filter(p=>p.id>=21&&p.id<=55).map(p=>[p.character??p.title,p.character??p.title])],sourceState.character);
  const results=el('div',{id:'search-results'});
  const filter=()=>{sourceState={query:q.value,year:year.value,kind:kind.value,character:character.value};
    const hits=search(pages,sourceState);results.replaceChildren(el('p',{id:'result-count','aria-live':'polite'},t('results')+': '+hits.length),...(hits.length?groupPages(hits):[note(t('empty'))]));};
  body.append(el('div',{class:'filters'},field(t('search'),q),field(t('year'),year),field(t('kind'),kind),field(t('character'),character)),results);q.oninput=filter;year.onchange=kind.onchange=character.onchange=filter;filter();
 }else if(view==='timeline'){
  const tiles=el('div',{class:'years'}), results=el('section',{id:'timeline-results'});let current;
  function see(y,b){currentTimeline=y;current?.setAttribute('aria-pressed','false');current=b;b.setAttribute('aria-pressed','true');const hits=years.get(y);results.replaceChildren(el('h3',{},String(y)),...(hits.length?[el('div',{class:'year-grid'},hits.map(p=>el('div',{class:'year-card'},el('span',{class:'year-plate','aria-hidden':'true'},String(p.year??y)),chapterLink(p,st.lang),p.sources?.[0]?el('a',{class:'year-source',href:p.sources[0].url,target:'_blank',rel:'noopener noreferrer'},p.sources[0].label):null)))]:[note(t('timelineEmpty'))]));}
  for(const [y,hit] of years){const b=el('button',{'data-year':y,'data-event':String(!!hit.length),'aria-pressed':'false',onclick:()=>see(y,b)},String(y));tiles.append(b);if(y===currentTimeline)see(y,b)}
  body.append(note(t('timelineNote')),tiles,results);
 }else if(view==='appearance'){
  const l=st.lang;
  const ui={en:['Text size','Font style','Line spacing','Classic','Clean','Editorial','Compact','Balanced','Relaxed','The story continues across pages.'],hi:['अक्षर का आकार','फ़ॉन्ट का अंदाज़','लाइन की दूरी','क्लासिक','साफ़','एडिटोरियल','कम','सामान्य','ज़्यादा','कहानी अगले पन्ने पर जारी है।'],hinglish:['Text size','Font style','Line ki doori','Classic','Clean','Editorial','Kam','Normal','Zyada','Kahani agle panne par jaari hai.']}[l];
  const value=el('output',{id:'type-percent'});
  const preview=el('p',{class:'type-sample'},ui[9]);
  const setSize=n=>{st.font=Number(Math.max(.9,Math.min(1.56,n)).toFixed(2));value.value=Math.round(st.font/1.04*100)+'%';down.disabled=st.font<=.9;up.disabled=st.font>=1.56;save(st);labels()};
  const down=el('button',{id:'type-down','aria-label':ui[0]+' −',onclick:()=>setSize(Number(st.font)-.10)},'A−');
  const up=el('button',{id:'type-up','aria-label':ui[0]+' +',onclick:()=>setSize(Number(st.font)+.10)},'A+');
  const type=select('type-style',[['classic',ui[3]],['clean',ui[4]],['editorial',ui[5]]],st.type);
  const spacing=select('type-spacing',[['compact',ui[6]],['balanced',ui[7]],['relaxed',ui[8]]],st.spacing);
  type.onchange=()=>{st.type=type.value;save(st);labels()};spacing.onchange=()=>{st.spacing=spacing.value;save(st);labels()};
  setSize(Number(st.font)||1.04);
  body.append(el('div',{class:'size-tools',role:'group','aria-label':ui[0]},down,value,up),el('div',{class:'settings-grid appearance-options'},field(ui[1],type),field(ui[2],spacing)),preview);
 }else if(view==='library'){
  for(const key of ['bookmarks','favorites','history']){const items=st[key].map(i=>byId.get(i)).filter(Boolean);body.append(el('h3',{},t(key)),items.length?list(items):note(t('nothing')))}
 }else if(view==='quiz'){renderQuiz(body)}
 else if(view==='settings'){
  const font=el('input',{id:'font',type:'range',min:'.9',max:'1.5',step:'.04',value:st.font,oninput:e=>{st.font=e.target.value;save(st);labels()}});
  const speed=el('input',{id:'speed',type:'range',min:'.6',max:'1.6',step:'.1',value:st.speed,oninput:e=>{st.speed=Number(e.target.value);save(st);speedvalue.textContent=st.speed.toFixed(1)+'×';if(speech){stopVoice();narrate()}}});
  const speedvalue=el('output',{},Number(st.speed).toFixed(1)+'×');
  const theme=el('button',{id:'theme',onclick:()=>{st.theme=st.theme==='light'?'dark':'light';save(st);labels();theme.textContent=t(st.theme==='light'?'dark':'light')}},t(st.theme==='light'?'dark':'light'));
  const actions=el('div',{class:'settings-grid'},theme,el('button',{id:'focus',onclick:focusMode},t(focus?'exitFocus':'focus')),el('button',{id:'listen',onclick:narrate},t(speech?'stop':'listen')),el('button',{id:'random',onclick:()=>{const pool=pages.filter(p=>p.id>=56&&p.id<=88&&p.id!==active);if(pool.length){panel.close();go(pool[Math.floor(Math.random()*pool.length)].id)}}},t('random')),el('button',{id:'print',onclick:()=>{panel.close();setTimeout(()=>window.print(),70)}},t('print')),el('button',{id:'install',onclick:install},t('install')));
  body.append(phonePdfLink(st.lang,'settings-pdf'),el('div',{class:'settings-grid'},field(t('font'),font),field(t('speed'),el('span',{},speedvalue,speed))),actions,note(t('installHelp')));
 }
}
function renderQuiz(body){
 if(quizIndex>=quiz.length){body.append(el('p',{},t('score')+': '+score+' / '+quiz.length),el('button',{onclick:()=>{score=0;quizIndex=0;answered=false;bodyFor('quiz')}},t('restart')));return}
 const item=quiz[quizIndex], buttons=el('div',{class:'settings-grid'}), result=el('p',{'aria-live':'polite'}), next=el('button',{disabled:'',onclick:()=>{quizIndex++;answered=false;bodyFor('quiz')}},t('nextQ'));
 body.append(note((quizIndex+1)+' / '+quiz.length+' · '+t(item.kind)),el('h3',{},item[st.lang]??item.en),buttons,result,next,el('p',{},chapterLink(byId.get(item.chapter),st.lang)));
 for(const a of item.answers)buttons.append(el('button',{onclick:()=>{if(answered)return;answered=true;if(a===item.answer)score++;result.textContent=t(a===item.answer?'right':'wrong')+' '+item.answer;next.disabled=false;for(const b of buttons.children){b.disabled=true;if(b.textContent===item.answer)b.setAttribute('aria-pressed','true')}}},a));
}
function narrate(){
 if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){toast(t('noVoice'));return}
 if(speech){stopVoice();return}const p=byId.get(active), u=new SpeechSynthesisUtterance(p.title+'. '+copyFor(p,st.lang).join(' '));u.lang=st.lang==='en'?'en-US':st.lang==='hi'?'hi-IN':'en-IN';u.rate=Number(st.speed);u.onend=u.onerror=()=>{speech=null;if($('listen'))$('listen').textContent=t('listen')};speech=u;speechSynthesis.speak(u);if($('listen'))$('listen').textContent=t('stop')
}
async function install(){if(installEvent){const ev=installEvent;installEvent=null;await ev.prompt();return}toast(t('installHelp'),8500)}
async function focusMode(){
 panel.close();focus=!focus;document.body.classList.toggle('focus',focus);
 try{if(focus&&document.fullscreenEnabled&&!document.fullscreenElement)await root.requestFullscreen();else if(!focus&&document.fullscreenElement)await document.exitFullscreen()}catch{/* distraction-free mode still works */}
}
let toastTimer;
function toast(s,long=3100){const n=$('notice');n.textContent=s;n.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{n.hidden=true},long)}
async function share(){const url=new URL(location.href);url.hash=linkFor(active);const data={title:byId.get(active).title,url:url.href};if(navigator.share){try{await navigator.share(data);return}catch(e){if(e.name==='AbortError')return}}try{await navigator.clipboard.writeText(url.href);toast(t('linked'))}catch{window.prompt(t('copyLink'),url.href)}}
function bookMenu(shown){root.classList.toggle('book-menu-open',shown);$('type-menu').setAttribute('aria-label',({en:'Reading appearance',hi:'पढ़ने का रूप',hinglish:'Font aur reading style'}[st.lang]));$('book-menu').setAttribute('aria-expanded',String(shown))}
function bind(){
 $('book-menu').onclick=()=>bookMenu(!root.classList.contains('book-menu-open'));
 $('type-menu').onclick=()=>{bookMenu(false);showPanel('appearance')};
 $('quick-bookmark').onclick=()=>$('bookmark').click();
 for(const k of ['index','timeline','library','quiz','settings'])$('view-'+k).onclick=()=>{bookMenu(false);if(k==='quiz'&&answered){quizIndex++;answered=false}showPanel(k)};
 $('close-panel').onclick=()=>panel.close();$('close-art').onclick=()=>$('art').close();
 $('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
 $('mode').onclick=()=>{const id=active;st.mode=st.mode==='page'?'scroll':'page';save(st);bookMenu(false);labels();paint();moveScroll(id);updateNav(id)};
 $('bookmark').onclick=()=>{toggle(st,'bookmarks',active);updateNav(active,false)};$('favorite').onclick=()=>{toggle(st,'favorites',active);updateNav(active,false)};
 $('continue').onclick=()=>go(st.page);$('share').onclick=share;
 $('lang').onchange=e=>{st.lang=e.target.value;save(st);stopVoice();labels();paint();if(st.mode==='scroll')moveScroll(active);if(panel.open){$('panel-title').textContent=indexed==='appearance'?lookTitle():t(indexed);bodyFor(indexed)}};
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#page="]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const id=Number(a.hash.split('=')[1]);if(byId.has(id)){e.preventDefault();if(panel.open)panel.close();go(id)}}});
 addEventListener('hashchange',()=>{const id=fromHash();if(id!==null&&id!==active)go(id,{route:false})});
 addEventListener('keydown',e=>{if(e.defaultPrevented||panel.open||$('art').open||e.target.closest('input,select,button,textarea,[contenteditable]'))return;if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='Escape'&&focus){focus=false;document.body.classList.remove('focus')}});
 let start=null, suppressTapUntil=0, frame=0;
 const clearDrag=()=>{if(frame)cancelAnimationFrame(frame);frame=0;reader.style.removeProperty('--drag')};
 reader.addEventListener('click',e=>{if(performance.now()<suppressTapUntil){e.preventDefault();e.stopPropagation()}},true);
 reader.addEventListener('touchstart',e=>{
  start=null;clearDrag();
  if(e.touches.length!==1||st.mode!=='page'||panel.open||$('art').open)return;
  const p=e.touches[0];if(p.clientX>17&&p.clientX<innerWidth-17)start={x:p.clientX,y:p.clientY,t:performance.now(),axis:null};
 },{passive:true});
 reader.addEventListener('touchmove',e=>{
  if(!start)return;
  if(e.touches.length!==1){start=null;clearDrag();return}
  const p=e.touches[0],dx=p.clientX-start.x,dy=p.clientY-start.y;
  if(!start.axis&&Math.max(Math.abs(dx),Math.abs(dy))>10)start.axis=Math.abs(dx)>Math.abs(dy)*1.28?'h':'v';
  if(start.axis==='h'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const offset=Math.max(-32,Math.min(32,dx*.24));if(frame)cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{reader.style.setProperty('--drag',offset+'px');frame=0});
  }
 },{passive:true});
 reader.addEventListener('touchcancel',()=>{start=null;clearDrag()},{passive:true});
 reader.addEventListener('touchend',e=>{
  if(!start||e.touches.length){clearDrag();return}
  const p=e.changedTouches[0],dx=p.clientX-start.x,dy=p.clientY-start.y,elapsed=performance.now()-start.t,axis=start.axis;
  start=null;clearDrag();
  if(Math.abs(dx)>48&&Math.abs(dx)>1.35*Math.abs(dy)&&axis!=='v'&&(elapsed<1050||Math.abs(dx)>95)){
    suppressTapUntil=performance.now()+260;step(dx<0?1:-1);
  }
 },{passive:true});
 addEventListener('online',labels);addEventListener('offline',labels);addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&focus){focus=false;document.body.classList.remove('focus')}});
}
try{
 const [p,q]=await Promise.all([get('./data/chapters.json'),get('./data/quiz.json')]);
 pages=p.sort((a,b)=>a.id-b.id);quiz=q;byId=new Map(pages.map(p=>[p.id,p]));years=entries(pages,1939,Math.max(2026,...pages.flatMap(p=>p.timelineYears??[p.year??1939])));
 const direct=fromHash(),saved=byId.has(st.page)?st.page:1;active=direct??saved;
 labels();bind();paint();if(direct||st.mode==='scroll'&&active!==1){if(direct)updateNav(active);moveScroll(active)}
 if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline cache not available',e));
}catch(e){console.error(e);reader.replaceChildren(el('p',{},t('retry')))}
