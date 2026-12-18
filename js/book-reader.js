import {copyFor,titleFor,tr,volumeOf,volumeName,rom} from './languages.js';
export const el=(tag,props={},...children)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props))if(v!==undefined&&v!==null){if(k==='class')n.className=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else n.setAttribute(k,v)}n.append(...children.flat().filter(x=>x!=null));return n};
export const linkFor=p=>'#page='+p;
export function chapterLink(p,lang){return el('a',{class:'chapter-link',href:linkFor(p.id),'data-id':p.id},el('b',{},String(p.id).padStart(2,'0')+' · '),titleFor(p,lang),el('small',{},[p.year,p.facts?.issue??p.facts?.issues??p.facts?.['First appearance'],tr(lang,p.type)].filter(Boolean).join(' · ')))}
const aliases={'spider-man':'spider','iron-man':'iron','black-panther':'panther','doctor-strange':'strange','captain-america':'cap','cosmic':'thanos'};
export function themeFor(page){let t=aliases[page.theme]??page.theme;return ['spider','iron','hulk','thor','strange','panther','cap','thanos','doom','neutral'].includes(t)?t:'neutral'}
export function makePage(page,lang,onArt,related,cast=[],portraits=[]){
 const theme=themeFor(page), cover=page.id===1||page.id===114, title=titleFor(page,lang), img=portraits[0]?.src??('./assets/images/'+(cover?'cover':theme)+'.svg');
 const article=el('article',{class:'page'+(cover?' cover':''),'data-page':page.id,'data-theme':theme,id:'chapter-'+page.id});
 const head=el('div',{class:'headline'},el('div',{class:'stamp'},el('i'),tr(lang,'volume')+' '+rom(volumeOf(page.id))+' · '+volumeName(volumeOf(page.id),lang)+(page.year?' · '+page.year:'')));
 head.append(cover&&page.id===1?el('h1',{},'Marvel Universe',el('em',{},'The Ultimate Chronicles')):el('h1',{},title));
 if(page.id===1)head.append(el('p',{class:'tagline'},'The Journey Through Marvel History, Heroes, Villains & Multiverse'),el('p',{class:'byline'},'VOLUME 01 EDITION · PRESENTED BY ZEN CREATIVITY · @zencreativity27'));
 else head.append(el('p',{class:'tagline'},[tr(lang,'page')+' '+page.id, tr(lang,page.type), page.id>=21&&page.id<=55?tr(lang,'profile'):page.id>=56&&page.id<=88?tr(lang,'story'):''].filter(Boolean).join(' · ')));
 const fig=el('figure',{},el('button',{type:'button',class:'art-button','aria-label':tr(lang,'openArt'),onclick:()=>onArt(img,portraits[0]?.name??title)},el('img',{src:img,alt:portraits[0]?.name??'',loading:'eager',decoding:'async'}),el('span',{},'⤢ '+tr(lang,'openArt'))),el('figcaption',{},portraits[0] ? portraits[0].name+' · '+({en:'Original fan illustration',hi:'मौलिक फैन चित्र',hinglish:'Original fan illustration'}[lang]) : tr(lang,'fallback')));
 article.append(el('header',{class:'feature'},head,fig));
 if(portraits.length>1)article.append(el('div',{class:'portrait-strip','aria-label':tr(lang,'cast')},portraits.slice(1).map(person=>el('button',{type:'button',class:'portrait-chip',onclick:()=>onArt(person.src,person.name),'aria-label':person.name+' · '+tr(lang,'openArt')},el('img',{src:person.src,alt:'',loading:'lazy'}),el('b',{},person.name)))));
 if(!cover)article.append(el('div',{class:'page-folio'},el('b',{},'ZEN CREATIVITY'),el('span',{},String(page.id).padStart(2,'0'))));
 const body=el('section',{class:'body-copy'},copyFor(page,lang).map(p=>el('p',{},p)));
 if(lang!=='en'&&title!==page.title)body.prepend(el('p',{class:'dialog-note'},page.title));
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
