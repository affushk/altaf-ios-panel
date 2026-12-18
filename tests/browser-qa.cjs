'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'),http=require('node:http');
const { chromium, webkit, devices }=require('playwright');
const project=path.resolve(process.env.ZEN_PROJECT || path.join(__dirname,'..'));
const art=process.env.ZEN_QA_ART || path.join(require('node:os').tmpdir(),'zen-qa');
const scope='/zen-marvel-chronicles/';
const wait=(p,f,arg)=>p.waitForFunction(f,arg,{timeout:2600});
const passes=[],failures=[],observations=[];
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2'};
let rejectNetwork=false;
const server=http.createServer((req,res)=>{
 if(rejectNetwork)return req.socket.destroy();
 let url=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(!url.startsWith(scope)) return res.writeHead(404).end('This server only hosts the repository subfolder');
 url=url.slice(scope.length)||'index.html'; const file=path.resolve(project,url);
 if(!file.startsWith(project+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end('Missing: '+url);
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
 fs.createReadStream(file).pipe(res);
});
async function check(name,test){
 try{ const result=await test(); passes.push(name); console.log('PASS',name,result??''); }
 catch(error){ const brief=String(error.message).split('\n').filter(Boolean).slice(0,4).join(' / '); failures.push({name,error:brief}); console.log('FAIL',name,brief); }
}
function ls(p){return p.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));}
async function overflow(p){
 return p.evaluate(()=>Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-innerWidth);
}
async function swipe(client, x1,x2,y){
 await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x1,y}]});
 for(let i=1;i<=7;i++)await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:Math.round(x1+(x2-x1)*i/7),y}]});
 await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
}
async function ready(p,url){ await p.goto(url); await p.locator('#reader article[data-page]').first().waitFor({state:'visible',timeout:7000}); }
async function dismiss(p){
 if(await p.locator('#panel[open]').count()) await p.locator('#panel').evaluate(d=>d.close());
}
(async()=>{
 if(!fs.existsSync(path.join(project,'index.html')))throw new Error('Build index.html not yet available');
 fs.mkdirSync(art,{recursive:true});
 await new Promise((resolve,reject)=>{server.on('error',reject);server.listen(Number(process.env.ZEN_QA_PORT||0),'127.0.0.1',resolve);});
 const url='http://127.0.0.1:'+server.address().port+scope;
 let browser;
 try{
 browser=await chromium.launch({executablePath:process.env.ZEN_CHROMIUM,args:['--no-sandbox']});
 const cx=await browser.newContext({viewport:{width:1365,height:900},serviceWorkers:'allow'});
 const p=await cx.newPage();p.setDefaultTimeout(2400);
 await check('app manifest icons, install scope and start route', async()=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(project,'manifest.json')));
  assert.equal(manifest.display,'standalone');
  const start=new URL(manifest.start_url, url+'manifest.json').href;assert(start.startsWith(url));
  assert((manifest.icons??[]).some(i=>/192x192|any/.test(i.sizes)));
  assert((manifest.icons??[]).some(i=>/512x512|any/.test(i.sizes)));
  for(const i of manifest.icons){const req=await cx.request.get(new URL(i.src,url+'manifest.json').href);assert(req.ok(),'Missing icon '+i.src);}
 });
 const jsErrors=[], HTTPerrors=[], failedLoads=[];
 const monitor=page=>{
  page.on('pageerror',e=>jsErrors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(url))HTTPerrors.push([r.status(),r.url()]);});
  page.on('requestfailed',r=>{if(!String(r.failure()?.errorText).match(/DISCONNECTED|ABORTED/))failedLoads.push([r.failure()?.errorText,r.url()]);});
 };
 monitor(p);
 const article=p.locator('#reader article[data-page]').first(), dialog=p.locator('#panel');
 let first,second;
 const pageId=()=>article.getAttribute('data-page');
 const findText=()=>article.locator('p').allTextContents().then(s=>s.join(' ').trim());
 const open=async(selector)=>{await dismiss(p); await p.locator(selector).click();await dialog.waitFor({state:'visible'});};
 await check('repository subfolder startup and first chapter',async()=>{
  await ready(p,url);first=await pageId();assert(first!==null);assert((await findText()).length>30||((await article.textContent()).trim()).length>60);
  assert.equal(new URL(p.url()).pathname,scope);
 });
 if(first==null)throw new Error('Cannot run interactions until actual data loads');
 await p.screenshot({path:path.join(art,'desktop.png')});
 await check('Next and Previous change actual chapter, not just UI',async()=>{
  await p.locator('#next').click();
  await wait(p,i=>document.querySelector('#reader article[data-page]').dataset.page!==i,first);
  second=await pageId();
  await p.locator('#prev').click();
  await wait(p,i=>document.querySelector('#reader article[data-page]').dataset.page===i,first);
  assert(first!==second);
 });
 await check('table of contents has ≥100 unique chapter links',async()=>{
  await open('#view-index');
  const ids=await dialog.locator('.chapter-link[data-id]').evaluateAll(x=>[...new Set(x.map(l=>l.dataset.id))]);
  assert(ids.length>=100,'TOC has '+ids.length+' unique chapter links');
  const match=dialog.locator('.chapter-link[data-id="61"]').first();
  if(await match.count()){
    await match.click();
    await wait(p,()=>document.querySelector('#reader article[data-page]').textContent.includes('Infinity Gauntlet'));
  }
  await dismiss(p);
  return '('+ids.length+' chapters)';
 });
 await check('search finds title, gibberish yields zero results', async()=>{
  await open('#view-index');
  const q=dialog.locator('#query'),items=dialog.locator('.chapter-link[data-id]');
  await q.fill('Infinity Gauntlet');
  await wait(p,()=>[...document.querySelectorAll('#panel .chapter-link[data-id]')].filter(e=>e.getClientRects().length).some(e=>e.textContent.includes('Infinity Gauntlet')));
  await q.fill('not_a_real_marvel_title_8d5f5');
  await wait(p,()=>[...document.querySelectorAll('#panel .chapter-link[data-id]')].filter(e=>e.getClientRects().length).length===0);
  await q.fill('');
  await dismiss(p);
 });
 await check('year filter and Comics/MCU type filter',async()=>{
  await open('#view-index');
  const y=dialog.locator('#year'), k=dialog.locator('#kind');
  const set=async(loc,value,pattern)=>{
   const tag=await loc.evaluate(e=>e.tagName);
   if(tag==='SELECT'){
     const opts=await loc.locator('option').evaluateAll(es=>es.map(e=>({label:e.textContent,value:e.value})));
     const item=opts.find(e=>e.value===value)||opts.find(e=>pattern.test(e.label));
     assert(item,'Option absent: '+value);await loc.selectOption(item.value);
   }else await loc.fill(value);
  };
  await set(y,'1991',/1991/);
  await wait(p,()=>[...document.querySelectorAll('#panel .chapter-link[data-id]')].filter(e=>e.getClientRects().length).some(e=>e.textContent.includes('Infinity Gauntlet')));
  await open('#view-index'); await set(k,'mcu',/MCU/i);
  await wait(p,()=>[...document.querySelectorAll('#panel .chapter-link[data-id]')].filter(e=>e.getClientRects().length).some(e=>/MCU/i.test(e.textContent)));
  assert(!(await dialog.locator('.chapter-link[data-id="61"]:visible').count()),'Comics filter leaked comic event into MCU');
  await dismiss(p);
 });
 await check('character filter matches appearances across more than one volume',async()=>{
  await open('#view-index');
  const k=dialog.locator('#character');
  const chars=await k.locator('option').evaluateAll(es=>es.map(e=>({label:e.textContent,value:e.value})));
  const selected=chars.find(c=>/^Spider-Man(?:$|\b)/i.test(c.label));
  assert(selected,'Open character selector has no Spider-Man');
  await k.selectOption(selected.value);
  assert((await dialog.locator('.chapter-link[data-id="21"]:visible').count())>0);
  assert((await dialog.locator('.chapter-link[data-id="13"]:visible').count())>0,'Spider-Man first appearance missing from filtered list');
  await dismiss(p);
 });
 await check('reader genuinely changes text across 3 languages',async()=>{
  const bodies=[];
  for(const lang of ['en','hi','hinglish']){
   await p.locator('#lang').selectOption(lang);await p.waitForTimeout(120);
   const body=await findText();assert(body.length>12);
   bodies.push(body);
  }
  assert.equal(new Set(bodies).size,3);assert(/[\u0900-\u097f]/.test(bodies[1]));
 });
 await check('theme changes and persists on reload',async()=>{
  const styles=()=>p.evaluate(()=>[document.documentElement.dataset.theme,document.body.dataset.theme,getComputedStyle(document.body).backgroundColor,document.documentElement.className,document.body.className]);
  const before=await styles();await open('#view-settings');await p.locator('#theme').click(); const after=await styles();
  assert.notDeepEqual(before,after);
  await p.reload();await article.waitFor();assert.deepEqual(after,await styles());
  await open('#view-settings');await p.locator('#theme').click();await dismiss(p);
 });
 await check('bookmark and favourite persist and appear in library',async()=>{
  await dismiss(p);
  const id=await pageId(),before=await ls(p),b=p.locator('#bookmark'),f=p.locator('#favorite');
  await b.click();const afterB=await ls(p);assert.notDeepEqual(afterB,before);
  await f.click();const afterF=await ls(p);assert.notDeepEqual(afterF,afterB);
  await p.reload();await article.waitFor();
  const afterR=await ls(p);assert(Object.values(afterF).filter(x=>x.includes(String(id))).some(x=>Object.values(afterR).includes(x)));
  await open('#view-library');
  assert((await dialog.locator('.chapter-link[data-id="'+id+'"]').count())>0,'No saved page button in library');
  await dismiss(p);
 });
 await check('timeline year selection changes events',async()=>{
  await open('#view-timeline');
  const options=dialog.getByRole('combobox');
  const years=await options.count() ? await options.first().locator('option').allTextContents():[];
  if(years.some(t=>t.includes('1939'))){
   const box=options.first();
   await box.selectOption({label:years.find(t=>t.includes('1939'))});
  } else {
   const btn=dialog.getByText(/^1939$/).first();await btn.click();
  }
  const content=await dialog.textContent();assert(/Timely|Marvel Comics #1/i.test(content));
  await dismiss(p);
 });
 await check('quiz accepts a choice and advances to a new question',async()=>{
  await open('#view-quiz');const first=await dialog.locator('h3').textContent();
  const opt=dialog.locator('.settings-grid button').first();await opt.click();
  assert(await opt.isDisabled(),'First answer remains clickable');
  const next=dialog.locator('button').last();await next.click();
  assert.notEqual(first,await dialog.locator('h3').textContent());await dismiss(p);
 });
 await check('share fallback copies a chapter-level deep link',async()=>{
  await dismiss(p);
  const id=await pageId();await cx.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(url).origin});
  await p.locator('#share').click();
  const copied=await p.evaluate(()=>navigator.clipboard.readText());assert(copied.includes('#page='+id));
 });
 await check('font scale setting changes rendered reader and persists',async()=>{
  await open('#view-settings');
  const font=dialog.locator('#font');
  const size=()=>p.evaluate(()=>document.documentElement.style.getPropertyValue('--body'));
  const prior=await size();
  await font.fill('1.3');assert.notEqual(await size(),prior);
  const changed=await size();await p.reload();await article.waitFor();assert.equal(await size(),changed);
 });
 await check('image preview opens with a decoded local illustration',async()=>{
  await dismiss(p);
  const artButton=p.locator('#reader .art-button').first();
  await artButton.click();const ad=p.locator('#art');await ad.waitFor({state:'visible'});
  for (const image of await ad.locator('img').all()){
   assert(await image.evaluate(async i=>{await i.decode();return i.complete&&i.naturalWidth>0}));
  }
  const z=ad.locator('#zoom-level'); assert.equal((await z.textContent()).trim(),'100%');
  await ad.locator('#zoom-in').click();assert(parseInt(await z.textContent(),10)>100);
  await ad.locator('#zoom-reset').click();assert.equal((await z.textContent()).trim(),'100%');
  await p.keyboard.press('Escape');
 });
 await check('scroll mode displays multiple chapters and can return',async()=>{
  await p.locator('#mode').click();
  await wait(p,()=>document.querySelectorAll('#reader article[data-page]').length>1);
  await p.locator('#mode').click();
  await wait(p,()=>document.querySelectorAll('#reader article[data-page]').length===1);
 });
 await check('local illustrations decode at all chapter positions',async()=>{
  const manifest = JSON.parse(fs.readFileSync(path.join(project, 'data/chapters.json')));
  const rows=Array.isArray(manifest)?manifest:manifest.chapters;
  assert(rows.length>=114);
  const issues=await p.evaluate(async pages=>{
   const {makePage}=await import('./js/book-reader.js');
   const local=new Map();
   for(const ch of pages){const node=makePage(ch,'en',()=>{},[]);for(const i of node.querySelectorAll('img'))if(i.src.startsWith(location.origin))local.set(i.src,ch.id);}
   const out=[];
   await Promise.all([...local.keys()].map(src=>new Promise(resolve=>{const i=new Image();i.onload=resolve;i.onerror=()=>{out.push([src,local.get(src)]);resolve()};i.src=src})));
   return out;
  },rows);
  assert.deepEqual(issues,[]);
 });
 await check('desktop horizontal overflow = 0',async()=>assert((await overflow(p))<=1));
 await check('service worker controls repo path and text opens offline',async()=>{
  await p.evaluate(async()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,rej)=>setTimeout(()=>rej(new Error('No service worker ready')),3000))]));
  if(!await p.evaluate(()=>Boolean(navigator.serviceWorker.controller)))await p.reload();
  await wait(p,()=>Boolean(navigator.serviceWorker.controller));
  const registration=await p.evaluate(()=>navigator.serviceWorker.getRegistration().then(r=>r?.scope));assert.equal(registration,url);
  await cx.setOffline(true);
  try{await p.reload();await article.waitFor();
   const oldId=await pageId();await p.locator('#next').click();
   await wait(p,id=>document.querySelector('#reader article[data-page]').dataset.page!==id,oldId);
   assert((await findText()).length>20);
  }finally{await cx.setOffline(false);}
 });
 for(const device of [{label:'320px Android-like',config:{viewport:{width:320,height:680},hasTouch:true,isMobile:true,deviceScaleFactor:1}},{label:'iPhone 13 emulation',config:devices['iPhone 13']}]){
  await check(device.label+' layout and table of contents no overflow',async()=>{
   const mobile=await browser.newContext(device.config);
   try{
    const mp=await mobile.newPage();mp.setDefaultTimeout(2300);monitor(mp);
    await ready(mp,url);assert((await overflow(mp))<=1,'Reader overflow: '+await overflow(mp)+'px');
    await mp.screenshot({path:path.join(art,device.label.split(' ')[0]+'-reader.png')});
    await mp.locator('#view-index').click(); await mp.locator('#panel').waitFor();
    assert((await overflow(mp))<=1,'TOC overflow: '+await overflow(mp)+'px');
    if(device.config.viewport.width===320)await mp.screenshot({path:path.join(art,'320px-toc.png')});
    const cdp=await mobile.newCDPSession(mp);await mp.locator('#panel').evaluate(e=>e.close());
    const pg=mp.locator('#reader article[data-page]').first(), oldId=await pg.getAttribute('data-page');
    const box=await pg.boundingBox();assert(box);
    const y=Math.max(65,Math.min(box.y+box.height/2,device.config.viewport.height-90)),w=device.config.viewport.width;
    await swipe(cdp,Math.floor(w*.8), Math.floor(w*.2), Math.floor(y));
    await wait(mp,id=>document.querySelector('#reader article[data-page]').dataset.page!==id,oldId);
   }finally{await mobile.close();}
  });
 }
 if(process.env.ZEN_TRY_WEBKIT==='1')await check('WebKit mobile navigation and offline first chapter',async()=>{
  const b=await webkit.launch();
  try{
   const w=await b.newContext(devices['iPhone 13']); const wp=await w.newPage();monitor(wp);
   await ready(wp,url);const c=wp.locator('#reader article[data-page]').first(), id=await c.getAttribute('data-page');
   assert((await overflow(wp))<=1);await wp.locator('#next').click();assert.notEqual(await c.getAttribute('data-page'),id);
   await wp.evaluate(async()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,rej)=>setTimeout(()=>rej(new Error('No WebKit service worker ready')),3000))]));
   await wait(wp,()=>Boolean(navigator.serviceWorker.controller));
   rejectNetwork=true;try{await wp.reload();await c.waitFor();assert.notEqual(await c.getAttribute('data-page'),id);await wp.locator('#next').click();assert.equal(await c.getAttribute('data-page'),'3');}finally{rejectNetwork=false;}
  }finally{await b.close();}
 });
 await check('no runtime exceptions',async()=>assert.deepEqual(jsErrors,[]));
 await check('no broken local fetches or assets',async()=>{
  const missed=failedLoads.filter(a=>a[1].startsWith(url));assert.deepEqual(HTTPerrors,[]);assert.deepEqual(missed,[]);
 });
 const result={url,passed:passes,failed:failures,observations,jsErrors,HTTPerrors,failedLoads};fs.writeFileSync(path.join(art,'results.json'),JSON.stringify(result,null,2));
 console.log(passes.length+' passed; '+failures.length+' failed'); if(failures.length)process.exitCode=1;
 }finally{
  if(browser) await browser.close();
  server.close();
 }
})().catch(e=>{server.close();console.error(e);process.exitCode=1});
