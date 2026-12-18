import {copyFor,titleFor,tr,volumeOf,volumeName,rom} from './languages.js';
export const el=(tag,props={},...children)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props))if(v!==undefined&&v!==null){if(k==='class')n.className=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else n.setAttribute(k,v)}n.append(...children.flat().filter(x=>x!=null));return n};
export function phonePdfLink(lang,id){return el('a',{id,class:'phone-pdf',href:'./downloads/marvel-chronicles-phone-fit.pdf',download:'Marvel-Chronicles-Phone-Fit.pdf'},el('b',{'data-label':'pdf'},tr(lang,'pdf')),el('small',{'data-label':'pdfNote'},tr(lang,'pdfNote')))}
export const linkFor=p=>'#page='+p;
export function chapterLink(p,lang){return el('a',{class:'chapter-link',href:linkFor(p.id),'data-id':p.id},el('b',{},String(p.id).padStart(2,'0')+' · '),titleFor(p,lang),el('small',{},[p.year,p.facts?.issue??p.facts?.issues??p.facts?.['First appearance'],tr(lang,p.type)].filter(Boolean).join(' · ')))}
const aliases={'spider-man':'spider','iron-man':'iron','black-panther':'panther','doctor-strange':'strange','captain-america':'cap','cosmic':'thanos'};
export function themeFor(page){let t=aliases[page.theme]??page.theme;return ['spider','iron','hulk','thor','strange','panther','cap','thanos','doom','neutral'].includes(t)?t:'neutral'}
export function makePage(page,lang,onArt,related,cast=[],media={}){
 const theme=themeFor(page), cover=page.id===1||page.id===114, title=titleFor(page,lang);
 const ui={hinglish:['Asli artwork dekhein','Official cover catalog','Character ka official reference','Marvel Studios · official press image','Official Marvel video · YouTube','YouTube par kholein','COMIC ARCHIVE','ISSUE / ERA'],en:['View original artwork','Official cover catalogue','Official character reference','Marvel Studios · official press image','Official Marvel video · YouTube','Open on YouTube','COMIC ARCHIVE','ISSUE / ERA'],hi:['मूल चित्र देखें','आधिकारिक कवर कैटलॉग','चरित्र का आधिकारिक संदर्भ','Marvel Studios · आधिकारिक प्रेस चित्र','आधिकारिक Marvel वीडियो · YouTube','YouTube पर खोलें','कॉमिक अभिलेख','अंक / दौर']}[lang];
 const article=el('article',{class:'page'+(cover?' cover':''),'data-page':page.id,'data-theme':theme,id:'chapter-'+page.id});
 const head=el('div',{class:'headline'},el('div',{class:'stamp'},el('i'),tr(lang,'volume')+' '+rom(volumeOf(page.id))+' · '+volumeName(volumeOf(page.id),lang)+(page.year?' · '+page.year:'')));
 head.append(page.id===1?el('h1',{},'Marvel Universe',el('em',{},'The Ultimate Chronicles')):el('h1',{},title));
 if(page.id===1)head.append(el('p',{class:'tagline'},'The Journey Through Marvel History, Heroes, Villains & Multiverse'),el('p',{class:'byline'},'VOLUME 01 EDITION · PRESENTED BY ZEN CREATIVITY · @zencreativity27'));
 else head.append(el('p',{class:'tagline'},[tr(lang,'page')+' '+page.id,tr(lang,page.type),page.id>=21&&page.id<=55?tr(lang,'profile'):page.id>=56&&page.id<=88?tr(lang,'story'):''].filter(Boolean).join(' · ')));
 if(page.id===1)head.append(phonePdfLink(lang,'cover-pdf'));
 const header=el('header',{class:'feature'},head);
 if(cover)header.append(el('div',{class:'cover-monograph','aria-hidden':'true'},el('b',{},'01'),el('span',{},'1939 → MARVEL NOW')));
 const sourceHref=(page.cover?.url&&/^https:\/\//.test(page.cover.url))?page.cover.url:page.sources?.find(s=>/^https:\/\//.test(s.url))?.url;
 const watch=media.video?'https://www.youtube.com/watch?v='+media.video:null;
 const label=media.label??page.character??page.title;
 const videoLabel=media.videoLabel??label;
 const mediaWrap=el('div',{class:'chapter-visual'});
 const moreMedia=el('div',{class:'chapter-visual after-story'});
 if(!cover&&media.image){
   const fig=el('figure',{class:'official-still'},el('button',{class:'art-button',type:'button','aria-label':label,onclick:()=>onArt(media.image,label)},el('img',{src:media.image,alt:label,decoding:'async',loading:'lazy'})),el('figcaption',{},label+' · '+ui[3]+' · © Disney / Marvel'));
   const image=fig.querySelector('img');image.addEventListener('error',()=>fig.remove(),{once:true});mediaWrap.append(fig);
 }
 if(!cover&&watch){
   const play=el('button',{class:'official-play',type:'button'},el('span',{'aria-hidden':'true'},'▷'),el('b',{},videoLabel),el('small',{},ui[4]));
   if(media.thumb&&!media.image){const thumb=el('img',{src:media.thumb,alt:'',loading:'lazy',decoding:'async'});thumb.addEventListener('error',()=>{thumb.remove();play.classList.remove('has-thumb')},{once:true});play.prepend(thumb);play.classList.add('has-thumb')}
   const slot=el('div',{class:'player-slot'},play);
   play.addEventListener('click',()=>{
    const iframe=el('iframe',{src:'https://www.youtube-nocookie.com/embed/'+media.video+'?rel=0',title:videoLabel,allow:'encrypted-media; picture-in-picture; fullscreen',allowfullscreen:'',referrerpolicy:'strict-origin-when-cross-origin'});
    slot.replaceChildren(iframe); iframe.focus();
   });
   (media.image?moreMedia:mediaWrap).append(slot,el('a',{class:'visual-fallback',href:watch,target:'_blank',rel:'noopener noreferrer'},ui[5]+' ↗'));
 }
 if(!cover&&media.source)moreMedia.append(el('a',{class:'visual-fallback',href:media.source,target:'_blank',rel:'noopener noreferrer'},(media.sourceLabel??ui[3])+' · Source ↗'));
 if(!cover&&sourceHref)moreMedia.append(el('a',{class:'source-ribbon',href:sourceHref,target:'_blank',rel:'noopener noreferrer'},el('span',{'aria-hidden':'true'},'▤'),el('b',{},page.cover?.url?ui[1]:page.character?ui[2]:tr(lang,'sources')),el('span',{'aria-hidden':'true'},'↗')));
 if(mediaWrap.childElementCount)header.append(mediaWrap);
 article.append(header);
 if(!cover)article.append(el('div',{class:'page-folio'},el('b',{},'ZEN CREATIVITY'),el('span',{},String(page.id).padStart(2,'0'))));
 const copy=copyFor(page,lang);
 const paragraphs=copy.map((p,i)=>el('p',{class:'story-paragraph'+(i===0?' story-lead':'')},p));
 if(paragraphs.length>=2&&!cover)paragraphs.splice(1,0,el('div',{class:'ink-divider','aria-hidden':'true'},'◆'));
 const body=el('section',{class:'body-copy'},paragraphs);
 if(lang!=='en'&&title!==page.title)body.prepend(el('p',{class:'dialog-note english-title'},page.title));
 if(moreMedia.childElementCount)body.append(moreMedia);
 if(page.facts&&Object.keys(page.facts).length){const facts=el('dl');for(const [k,v] of Object.entries(page.facts))if(v!=null&&v!=='')facts.append(el('dt',{},k),el('dd',{},typeof v==='object'?(Array.isArray(v)?v.join('\n'):Object.entries(v).map(([a,b])=>a+': '+b).join('\n')):String(v)));body.append(el('details',{class:'chapter-meta'},el('summary',{},tr(lang,'facts')),facts))}
 if(page.cover?.url&&/^https:\/\//.test(page.cover.url))body.append(el('div',{class:'cover-reference'},el('div',{},el('b',{},page.cover.caption??page.title),page.cover.credits?el('small',{},page.cover.credits):null),el('a',{href:page.cover.url,target:'_blank',rel:'noopener noreferrer'},tr(lang,'originalCover')+' ↗')));
 if(page.id===3)body.append(el('div',{class:'inline-index'}));
 if(page.sources?.length){const list=el('ul');for(const s of page.sources)if(/^https:\/\//.test(s.url))list.append(el('li',{},el('a',{href:s.url,target:'_blank',rel:'noopener noreferrer'},s.label??'Marvel source')));body.append(el('details',{class:'chapter-meta'},el('summary',{},tr(lang,'sources')),list))}
 if(cast.length){const links=el('ul');for(const c of cast){const s=c.sources[0];links.append(el('li',{},el('a',{href:linkFor(c.id)},c.character), ' · ',el('a',{href:s.url,target:'_blank',rel:'noopener noreferrer'},tr(lang,'characterRef'))))}body.append(el('details',{class:'chapter-meta'},el('summary',{},tr(lang,'cast')),links))}
 if(related.length)body.append(el('h2',{class:'chapter-meta'},tr(lang,'readnext')),el('div',{class:'related'},related.map(r=>el('a',{href:linkFor(r.id)},r.id+' · '+titleFor(r,lang)))));
 article.insertBefore(body,article.querySelector('.page-folio'));return article;
}
export function openZoom(dialog){let scale=1,x=0,y=0,prev=null;const pointers=new Map(),stage=dialog.querySelector('#art-stage'),img=dialog.querySelector('#art-img');function display(){img.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';dialog.querySelector('#zoom-level').textContent=Math.round(scale*100)+'%'}function change(s){scale=Math.max(1,Math.min(5,s));if(scale===1)x=y=0;display()}
 dialog.querySelector('#zoom-in').onclick=()=>change(scale+.35);dialog.querySelector('#zoom-out').onclick=()=>change(scale-.35);dialog.querySelector('#zoom-reset').onclick=()=>change(1);
 stage.addEventListener('pointerdown',e=>{stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);prev=null});
 stage.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId);pointers.set(e.pointerId,e);if(pointers.size===2){const [a,b]=[...pointers.values()];const dist=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(prev&&prev>0)change(scale*dist/prev);prev=dist}else if(scale>1){x+=e.clientX-old.clientX;y+=e.clientY-old.clientY;const limit=stage.getBoundingClientRect();x=Math.max(-limit.width*scale,Math.min(limit.width*scale,x));y=Math.max(-limit.height*scale,Math.min(limit.height*scale,y));display()}});
 function release(e){pointers.delete(e.pointerId);prev=null}stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
 return (src,title)=>{pointers.clear();prev=null;change(1);dialog.querySelector('#art-title').textContent=title;img.alt=title;img.src=src;dialog.showModal()};
}
