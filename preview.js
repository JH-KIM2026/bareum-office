// Bareum 5.1.4 • local-only preview. Reuse the open tab's rendering engine.
;(()=>{
 const env=window.bareumStudio,$=id=>document.getElementById(id),en=()=>document.documentElement.lang==='en',L=(a,b)=>en()?b:a
 const btn=document.createElement('button')
 btn.id='bv-open';btn.type='button';btn.translate=false
 btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19V3h10l4 4v5M14 3v5h5M20 21l-4-4"/><circle cx="12" cy="14" r="5"/></svg><span></span>'
 function name(){let s=L('미리보기','Preview');btn.lastChild.textContent=s;btn.title=s+' · Ctrl / ⌘ + P';btn.setAttribute('aria-label',s)}
 name();window.addEventListener('bareum-locale',name)
 const bar=$('ba-bar')
 ;(bar.querySelector('#usb-save')||bar.querySelector('[data-ba="file:save"]')).after(btn)
 const dialog=document.createElement('dialog')
 dialog.id='bv';dialog.translate=false;dialog.setAttribute('aria-labelledby','bv-title')
 document.body.append(dialog)
 const next=()=>new Promise(r=>requestAnimationFrame(r))
 const action=(id,label)=>'<button id="bv-'+id+'" type="button">'+label+'</button>'
 let session
 const o=id=>$('bv-'+id)
 const css=`
 *{box-sizing:border-box}
 html,body{width:100%;height:auto;display:block;overflow:visible;margin:0;padding:0;background:white;color:#152939;print-color-adjust:exact;-webkit-print-color-adjust:exact}
 body{font:13px/1.5 'Malgun Gothic',system-ui,sans-serif}
 .paper51{background:#fff;position:relative;overflow:hidden;break-inside:avoid;break-after:page}
 .paper51:last-child{break-after:auto}
 .paper51 .docx-page,.paper51 .slide{position:absolute!important;top:0!important;left:0!important;margin:0!important;box-shadow:none!important;transform:none!important;zoom:1!important;outline:none!important}
 .paper51 .slide{overflow:hidden}.paper51 .obj{position:absolute;display:flex;white-space:pre-wrap;overflow:hidden;overflow-wrap:anywhere;align-items:center;line-height:1.14}
 .obj table{table-layout:fixed;border-collapse:collapse;height:100%;width:100%;font:inherit}.obj td{padding:4px 8px;border:1px solid #cedee4;overflow-wrap:anywhere}.obj img{height:100%;width:100%}
 .paper51 canvas,.paper51>.sheet-img{width:100%;height:100%;display:block;object-fit:contain}
 .paper51 .docx-page canvas{width:revert;height:revert}
 .paper51 .source51{position:absolute;transform-origin:0 0;overflow:hidden}
 @page{margin:0} @media print{html,body{margin:0!important;overflow:visible!important} .paper51{break-inside:avoid-page}}
 `
 async function surface(parent,k){
  const f=document.createElement('iframe');f.title=L('출력할 문서','Printable pages');f.tabIndex=-1
  parent.append(f)
  const d=f.contentDocument
  if(k==='word'){
   const link=d.createElement('link');link.rel='stylesheet';link.href='/office/office.css'
   await new Promise((a,b)=>{link.onload=a;link.onerror=b;d.head.append(link)})
  }
  let style=d.createElement('style');style.textContent=css;d.head.append(style)
  f.contentWindow.addEventListener('keydown',key,true)
  return f
 }
 async function source(page,k,index){
  if(k==='hwp'){
   const c=document.createElement('canvas');env.render(index,c,2)
   if(c.width<100||c.height<100)throw Error(L('바름글 쪽을 그리지 못했습니다.','Page rendering failed.'))
   return {bitmap:c,w:c.width/2,h:c.height/2}
  }
  if(page.render)return {bitmap:await page.render()}
  if(page.png){
   const data=await page.png(),bitmap=await createImageBitmap(new Blob([data],{type:'image/png'}))
   return {bitmap,w:bitmap.width/1.5,h:bitmap.height/1.5}
  }
  return page
 }
 async function draw(s,f,i,printing=false){
  const d=f.contentDocument,p=s.data.pages[i],raw=await source(p,s.k,i)
  if(!d||s!==session){raw.bitmap?.close?.();return}
  const w=raw.w||raw.bitmap.width,h=raw.h||raw.bitmap.height
  if(!w||!h)throw Error(L('쪽 크기를 확인할 수 없습니다.','Missing page dimensions.'))
  const paper=o('paper').value
  let W=794,H=1123,pad=+o('margin').value
  if(paper==='auto'&&['hwp','word','ppt','pdf'].includes(s.k)){
   const ratio=s.k==='pdf'?Math.min(794/Math.min(w,h),1123/Math.max(w,h)):1
   W=w*ratio;H=h*ratio
  }else if(paper==='land'||paper==='auto'&&w>h)[W,H]=[H,W]
  W=Math.round(W);H=Math.round(H)
  const scale=Math.min((W-2*pad)/w,(H-2*pad)/h,s.k==='excel'?1:999)
  const paperEl=d.createElement('div'),inner=d.createElement('div')
  paperEl.className='paper51';inner.className='source51'
  const rule=d.createElement('style')
  rule.textContent='@page bv'+i+'{size:'+W+'px '+H+'px;margin:0}'
  d.head.append(rule)
  Object.assign(paperEl.style,{width:W+'px',height:H+'px',page:'bv'+i})
  Object.assign(inner.style,{width:w+'px',height:h+'px',left:((W-scale*w)/2)+'px',top:(s.k==='excel'?pad:(H-scale*h)/2)+'px',transform:'scale('+scale+')'})
  paperEl.append(inner)
  if(raw.node){
   const clone=d.importNode(raw.node,true)
   clone.querySelectorAll('script,iframe,object,embed,video,[data-caret],.docx-caret').forEach(n=>n.remove())
   clone.querySelectorAll('[contenteditable],a').forEach(n=>{n.removeAttribute('contenteditable');n.removeAttribute('href')})
   inner.append(clone)
  }else{
   const c=d.createElement('canvas')
   c.width=raw.bitmap.width;c.height=raw.bitmap.height
   c.getContext('2d').drawImage(raw.bitmap,0,0)
   raw.bitmap.close?.()
   inner.append(c)
  }
  d.body.append(paperEl)
  await Promise.all([...inner.querySelectorAll('img')].map(im=>im.decode().catch(()=>{throw Error(L('그림을 모두 불러오지 못했습니다.','Some images failed to load.'))})))
  await d.fonts.ready
  return {W,H}
 }
 function showStatus(msg,err=false){o('status').title=msg;o('status').textContent=msg;o('status').classList.toggle('problem',err)}
 function fit(){
  const s=session;if(!s?.size)return
  const {W,H}=s.size,area=o('view'),frame=o('sheet').querySelector('iframe')
  if(!frame)return
  const z=o('zoom').value
  const pad=parseFloat(getComputedStyle(area).paddingTop)*2+2
  const scale=z==='fit'?Math.min((area.clientWidth-pad)/W,(area.clientHeight-pad)/H):z==='wide'?(area.clientWidth-pad)/W:+z
  const factor=Math.max(.08,scale)
  Object.assign(o('sheet').style,{width:Math.round(W*factor)+'px',height:Math.round(H*factor)+'px'})
  Object.assign(frame.style,{width:W+'px',height:H+'px',transform:'scale('+factor+')'})
  s.factor=factor
  o('minus').disabled=factor<=.25;o('plus').disabled=factor>=4
  o('measure').textContent=Math.round(W*25.4/96)+' × '+Math.round(H*25.4/96)+' mm'
  o('scale').textContent=Math.round(factor*100)+'%'
 }
 function lock(v){
  const s=session;if(!s)return
  s.loading=v
  for(let id of ['print','prev','next','num','paper','margin','range','scope'])o(id).disabled=v
  if(v)return
  const n=s.data?.pages?.length||0
  o('print').disabled=!s.size||!n
  o('prev').disabled=!n||s.index===0;o('next').disabled=!n||s.index===n-1
 }
 function fail(s,e){
  if(s!==session)return
  s.size=null;lock(false)
  showStatus(e?.message||L('미리보기에 실패했습니다. 문서와 선택 범위를 확인하세요.','Preview failed. Check the document and selection.'),true)
 }
 async function page(i){
  const s=session
  if(!s?.data?.pages?.length)return
  const n=s.data.pages.length
  s.index=Math.max(0,Math.min(n-1,Math.trunc(i)||0));o('num').value=s.index+1;o('num').max=n
  o('total').textContent='/ '+n
  lock(true);showStatus(L('쪽을 그리는 중…','Rendering…'))
  try{
   o('sheet').replaceChildren()
   const f=await surface(o('sheet'),s.k)
   const size=await draw(s,f,s.index)
   if(session!==s)return
   s.size=size;fit();o('view').scrollTo(0,0);lock(false);requestAnimationFrame(()=>{if(session===s)fit()})
   showStatus([s.data.sheet,s.data.pages[s.index].range,n>1?L('← → 쪽 이동','← → Pages'):L('현재 편집 내용','Current edits')].filter(Boolean).join('  ·  '))
  }catch(e){fail(s,e)}
 }
 function selection(){
  const s=session,n=s.data.pages.length,val=o('range').value.trim().replace(/^(전체|all)$/i,'')
  if(!val)return Array.from({length:n},(_,i)=>i)
  const list=new Set()
  for(const token of val.split(',')){
   let m=/^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(token)
   if(!m||+m[1]<1||+(m[2]??m[1])<+m[1]||+(m[2]??m[1])>n)throw Error(L('쪽 범위를 확인하세요. 예시 1, 3-5','Check page range, e.g. 1, 3-5'))
   for(let i=+m[1];i<=+(m[2]??m[1]);i++)list.add(i-1)
  }
  return [...list]
 }
 async function print(){
  const s=session;if(!s||s.loading||!s.size)return
  try{
   const pages=selection()
   if(pages.length>50)throw Error(L('한 번에 50쪽까지 인쇄할 수 있습니다. 범위를 지정하세요.','Print up to 50 pages per batch. Choose a range.'))
   lock(true)
   o('job').replaceChildren()
   const f=await surface(o('job'),s.k)
   for(const [j,i] of pages.entries()){
    if(session!==s)return
    showStatus(L('출력 준비 중 ','Preparing ')+(j+1)+' / '+pages.length)
    await draw(s,f,i,true)
   }
   if(s!==session)return
   await f.contentDocument.fonts.ready;await next()
   f.contentDocument.title=env.name(s.k)||'Bareum'
   f.contentWindow.print()
   if(s===session)showStatus(L('인쇄 창에서 프린터 또는 PDF로 저장을 선택하세요.','Choose a printer or Save as PDF in the print dialog.'))
  }catch(e){if(session===s)showStatus(e.message,true)}
  finally{if(session===s)lock(false)}
 }
 async function read(s){
  try{
   lock(true);showStatus(L('편집본을 읽고 있습니다…','Reading current edits…'))
   o('sheet').replaceChildren();s.size=null
   s.data?.free?.();s.data=null
   if(env.busy(s.k))throw Error(L('문서를 다 연 다음 다시 눌러 주세요.','Wait until the document is ready.'))
   let data=s.k==='hwp'?{pages:Array.from({length:env.pageCount()},()=>({}))}:await env.app(s.k).preview(o('scope').value==='selection')
   if(s!==session){data.free?.();return}
   s.data=data
   if(data.movie){
    const v=document.createElement('video');v.controls=true;v.src=URL.createObjectURL(data.movie)
    data.free=()=>{v.pause();URL.revokeObjectURL(v.src)}
    o('view').append(v);o('sheet').hidden=true
    dialog.classList.add('bv-movie');o('tools').hidden=true;o('print').hidden=true;o('title').textContent=L('녹화 미리보기','Recording preview')
    showStatus(L('녹화 영상 재생','Recording playback'));return
   }
   if(!data.pages?.length)throw Error(L('파일을 열거나 이미지를 추가한 다음 다시 눌러 주세요.','Open a file or add an image first.'))
   await page(data.initial||0)
  }catch(e){fail(s,e)}
 }
 function open(){
  if(session||document.querySelector('dialog[open],.modal-overlay'))return
  const s=session={k:env.mode(),from:document.activeElement,loading:true}
  const svg=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
  const icon=(id,ko,english,path)=>'<button type="button" id="bv-'+id+'" aria-label="'+L(ko,english)+'" title="'+L(ko,english)+'">'+svg(path)+'</button>'
  const mark=svg('M5 2h10l4 4v16H5z M14 2v5h5 M9 11h6 M9 15h6')
  const printer=svg('M6 9V3h12v6 M6 17H3V9h18v8h-3 M6 14h12v7H6z M17 11.5h1')
  dialog.classList.remove('bv-expanded','bv-movie')
  dialog.innerHTML=`<header><div>`+mark+'<strong id="bv-title">'+L('인쇄 미리보기','Print preview')+'</strong><span id="bv-name"></span></div>'+action('print',printer+'<span>'+L('인쇄 · PDF 저장','Print · Save PDF')+'</span>')+icon('expand','창 최대화','Maximize','M9 4H4v5 M15 4h5v5 M4 15v5h5 M20 15v5h-5')+icon('close','닫기','Close','M5 5l14 14M19 5 5 19')+`</header>
   <div id="bv-tools">
    <div class="bv-line" id="bv-layout">
    <select id="bv-scope" aria-label="${L('인쇄 영역','Print area')}" ${s.k!=='excel'?'hidden':''}><option value="used">${L('현재 시트','Current sheet')}</option><option value="selection">${L('선택 영역','Selection')}</option></select>
    <label for="bv-paper">${L('용지','Paper')}</label>
    <select id="bv-paper" aria-label="${L('용지','Paper')}"><option value="auto">${L('자동 방향','Automatic')}</option><option value="portrait">${L('A4 세로','A4 portrait')}</option><option value="land">${L('A4 가로','A4 landscape')}</option></select>
    <label for="bv-margin">${L('추가 여백','Extra margins')}</label>
    <select id="bv-margin" aria-label="${L('추가 여백','Extra margins')}"><option value="0">${L('없음','None')}</option><option value="38">10 mm</option><option value="76">20 mm</option></select>
    </div>
    <div class="bv-line" id="bv-rangebox"><label for="bv-range">${L('인쇄 범위','Print range')}</label><input type="text" id="bv-range" placeholder="${L('전체 또는 1, 3-5','All or 1, 3-5')}" autocomplete="off" spellcheck="false"></div>
    <div class="bv-line" id="bv-size">
     ${icon('minus','축소','Zoom out','M5 12h14')}
     <select id="bv-zoom" aria-label="${L('확대 비율','Zoom')}"><option value="fit">${L('한 쪽 맞춤','Fit page')}</option><option value="wide">${L('너비 맞춤','Fit width')}</option>${[.25,.5,.75,1,1.25,1.5,1.75,2,2.5,3,4].map(z=>'<option value="'+z+'">'+z*100+'%</option>').join('')}</select>
     ${icon('plus','확대','Zoom in','M5 12h14 M12 5v14')}
    </div>
   </div>
   <div id="bv-view" tabindex="0" aria-label="${L('미리보기 화면','Preview area')}"><div id="bv-sheet"></div></div>
   <footer id="bv-foot">
    <div id="bv-status" role="status"></div>
    <div class="bv-line" id="bv-nav">${icon('prev','이전 쪽','Previous page','M15 5l-7 7 7 7')}<input id="bv-num" type="number" min="1" aria-label="${L('쪽 번호','Page number')}"><span id="bv-total"></span>${icon('next','다음 쪽','Next page','M9 5l7 7-7 7')}</div>
    <div class="bv-line" id="bv-info"><span id="bv-measure"></span><b id="bv-scale"></b></div>
   </footer>
   <div id="bv-job"></div>`
  o('zoom').value='1'
  o('name').title=env.name(s.k)||''
  o('print').setAttribute('aria-label',L('인쇄 · PDF 저장','Print · Save PDF'))
  o('print').title=o('print').getAttribute('aria-label')+' · Ctrl / ⌘ + P'
  const resize=()=>{
   const full=dialog.classList.toggle('bv-expanded'),b=o('expand')
   b.title=full?L('창 복원','Restore window'):L('창 최대화','Maximize')
   b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(full))
   b.innerHTML=svg(full?'M4 9h5V4 M15 4v5h5 M4 15h5v5 M15 20v-5h5':'M9 4H4v5 M15 4h5v5 M4 15v5h5 M20 15v5h-5')
   fit()
  }
  o('expand').onclick=resize
  dialog.querySelector('header div').ondblclick=resize
  function stepZoom(dir){
   const select=o('zoom'),z=s.factor||1
   const steps=[...select.options].map(n=>Number(n.value)).filter(Boolean)
   select.value=String((dir>0?steps.find(n=>n>z+.001):steps.reverse().find(n=>n<z-.001))??(dir>0?4:.25))
   fit()
  }
  o('plus').onclick=()=>stepZoom(1);o('minus').onclick=()=>stepZoom(-1)
  o('range').onkeydown=ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();print()}}
  o('num').onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();ev.target.blur()}}
  o('view').onwheel=ev=>{
   if(!ev.ctrlKey&&!ev.metaKey||!ev.deltaY||!s.size)return
   ev.preventDefault();stepZoom(-Math.sign(ev.deltaY))
  }
  o('name').textContent=env.name(s.k)||''
  o('prev').title=L('이전 쪽','Previous page');o('next').title=L('다음 쪽','Next page')
  if(s.k==='excel')o('margin').value='38'
  o('close').onclick=()=>dialog.close()
  o('zoom').onchange=()=>{fit();requestAnimationFrame(fit)}
  o('scope').onchange=()=>{o('range').value='';read(s)}
  o('paper').onchange=o('margin').onchange=()=>page(s.index)
  o('prev').onclick=()=>page(s.index-1);o('next').onclick=()=>page(s.index+1)
  o('num').onchange=()=>page(+o('num').value-1)
  o('print').onclick=print
  dialog.showModal()
  o('view').focus();read(s)
 }
 dialog.onclose=()=>{
  let s=session;session=null;s?.data?.free?.();dialog.replaceChildren()
  s?.from?.focus?.({preventScroll:true})
 }
 window.addEventListener('resize',fit)
 function key(e){
  if(e.isComposing)return
  const cmd=(e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.code==='KeyP'
  if(cmd){
   e.preventDefault();e.stopImmediatePropagation()
   if(session)print();else open()
   return
  }
  if(!session)return
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();dialog.close();return}
  if(!session.loading&&!['INPUT','SELECT','VIDEO'].includes(e.target?.tagName)&&['ArrowLeft','ArrowRight','PageDown','PageUp'].includes(e.key)){
   e.preventDefault();e.stopImmediatePropagation();page(session.index+(['ArrowLeft','PageUp'].includes(e.key)?-1:1))
  }
 }
 document.addEventListener('click',e=>{
  const item=e.target.closest?.('[data-cmd="file:print"],[data-cmd="file:print-to-pdf"]')
  if(!item||env.mode()!=='hwp'||session)return
  e.stopImmediatePropagation();e.preventDefault()
  document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));open()
 },true)
 btn.onclick=open;btn.onmousedown=e=>e.preventDefault()
 window.bareumPreview=open;window.bareumPreviewKey=key
 window.addEventListener('keydown',key,true)
 const wired=new WeakSet()
 function wire(){
  for(const f of document.querySelectorAll('iframe[id^="ba-"]')){
   const d=f.contentDocument
   if(!d||wired.has(d))continue
   wired.add(d);f.contentWindow.addEventListener('keydown',key,true)
   d.addEventListener('click',e=>{
    const b=e.target.closest?.('button')
    if(b&&(b.dataset.run==='print'||['인쇄','Print'].includes(b.getAttribute('aria-label')))){
     e.preventDefault();e.stopImmediatePropagation();open()
    }
   },true)
  }
 }
 window.bareumWirePreview=wire
 window.addEventListener('load',wire,true)
 new MutationObserver(wire).observe(document.body,{childList:true})
 wire()
})()
