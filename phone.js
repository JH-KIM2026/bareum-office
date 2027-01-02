/* Bareum 5.2.11 · Phone controls. All editing and storage stay in the active editor. */
(()=>{
'use strict'
const d=document,html=d.documentElement,$=id=>d.getElementById(id),params=new URLSearchParams(location.search)
const compact=params.get('phone')==='1'||(navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<560&&!/iPad|Tablet/i.test(navigator.userAgent))
if(!compact||params.get('phone')==='0')return
html.classList.add('bn-phone')
const ko=()=>html.lang!=='en',tr=(a,b)=>ko()?a:b
let install
addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e})
addEventListener('appinstalled',()=>{install=null})
if('serviceWorker' in navigator) navigator.serviceWorker.register('/phone-sw.js',{scope:'/editor',updateViaCache:'none'}).catch(()=>{})
const watch=()=>{const v=window.visualViewport
 if(!v||v.scale===1){html.style.setProperty('--bn-h',(v?Math.round(v.height):innerHeight)+'px');html.classList.toggle('bn-typing',!!v&&innerHeight-v.height>140)}
}
window.visualViewport?.addEventListener('resize',watch);addEventListener('resize',watch);watch()
if($('gate')){
  if(navigator.onLine===false){const n=d.createElement('p');n.textContent=tr('오프라인 · 이 기기의 파일만 사용할 수 있습니다.','Offline · Only local files are available.');$('gate').before(n)}
  $('lang')?.addEventListener('click',()=>{const u=new URL(location.href);u.searchParams.set('lang',html.lang);history.replaceState(null,'',u)})
  return
 }
const icons={
 hwp:'M5 2.8h9l5 5V21H5z M14 3v5h5M8 12h8m-8 4h6',
 excel:'M3 4h18v16H3zM3 9h18M3 14.5h18M9 9v11M15 9v11',
 ppt:'M2 4h20v13H2zM12 17v4m-4 0h8M6 12l4-4 3 3 4-4',
 word:'M4 3h16v18H4zM8 7h8m-8 4h4m-4 4h8',
 more:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14v6m-3-3h6',
 file:'M3 18V5h7l2 3h9v3M2 20l3-9h17l-3 9z',
 menu:'M3 6h18M3 12h18M3 18h18',save:'M4 3h12l4 4v14H4zM8 3v6h7V3M8 21v-7h8v7',
 view:'M3 3h12l4 4v3M3 3v18h8M7 8h5M7 12h2M19 15a4 4 0 1 1-8 0a4 4 0 1 1 8 0m-1 3 4 4',
 write:'M4 20l1-5L17 3q1-1 2 0l2 2q1 1 0 2L9 19zM14 6l4 4M13 20h8',
 fit:'M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M4 12h16m-3-3 3 3-3 3M7 9l-3 3 3 3',
 undo:'M8 5l-5 5 5 5M3 10h11q6 0 6 5t-6 5h-3',redo:'M16 5l5 5-5 5m5-5H10q-6 0-6 5t6 5h3',
 style:'M2 19 8 4l6 15M4 14h8m4-5q7-2 6 4v6m0-6q-7-1-7 3t7 1',
 close:'M5 5l14 14M19 5 5 19',work:'M3 7h18v14H3zM2 3h20v4H2zM9 12h6',
 clock:'M3 12a9 9 0 1 1 9 9a9 9 0 0 1-9-9M12 7v6l4 2',
 add:'M12 4v16M4 12h16', lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3'
}
function el(tag,id,text){
 const n=d.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;return n
}
function key(id,icon,label,handler,caption=false){
 const e=el('button','bn-'+id);e.type='button';e.setAttribute('aria-label',label);e.title=label
 if(icon){const s=d.createElementNS('http://www.w3.org/2000/svg','svg')
 s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true')
 const path=d.createElementNS(s.namespaceURI,'path');path.setAttribute('d',icons[icon]);s.append(path);e.append(s)}
 if(caption||!icon)e.append(el('span',null,label))
 e.onclick=handler;return e
}
function init(a){
 if($('bn-top'))return
 const top=el('div','bn-top'),nav=el('nav','bn-nav'),sheet=el('dialog','bn-sheet'),tools=el('div','bn-tools')
 const name=el('span','bn-name'),stage=el('div','bn-stage')
 for(const e of [top,tools,nav,sheet]){e.translate=false;e.className='bn-ui';d.body.append(e)}
 const hit=id=>{const v=$(id);if(!v||v.disabled)return a.message(tr('아직 준비 중입니다.','Still loading.'));v.click()}
 const format=on=>{html.classList.toggle('bn-format',on);$('bn-style')?.setAttribute('aria-pressed',String(on));window.dispatchEvent(new Event('resize'))}
 const seen=new Set(['hwp','excel'])
 const change=m=>{
  format(false);if(m!==a.mode())a.activate(m)
  if(seen.has(m))return
  let tries=0
  const fit=setInterval(()=>{
   if(m!==a.mode()||++tries>80)return clearInterval(fit)
   if(a.busy(m))return
   clearInterval(fit);seen.add(m)
   if(['ppt','word','photo','paint','pdf'].includes(m))hit('bd-fit')
  },125)
 }
 function dialog(title){
  if(sheet.open)sheet.close()
  sheet.replaceChildren();const h=el('header');h.append(el('h2','bn-title',title),key('close','close',tr('닫기','Close'),()=>sheet.close()))
  sheet.setAttribute('aria-labelledby','bn-title');sheet.append(h)
 }
 function grid(items,columns=2){
  const g=el('div');g.className='bn-grid';g.style.setProperty('--columns',columns)
  items.forEach(([id,icon,kr,en,fn])=>g.append(key(id,icon,tr(kr,en),()=>{sheet.close();fn()},true)))
  sheet.append(g)
 }
 function hint(kr,en){sheet.append(el('p',null,tr(kr,en)))}
 // Use the existing control tree. Never clone commands or move the editor.
 const panel=$('ba-commands'),shade=$('dock-shade'),body=d.body
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let phase='closed',motion=0,swipe=null,scroll=0,watchdog
 // Keep one stable touch target clear of slide objects, selection handles and drawing surfaces.
 const grip=key('grip',null,tr('전체 메뉴','All menus'),()=>{if(!blocked(d))detailed()})
 grip.className='bn-ui';grip.setAttribute('aria-controls','ba-commands');body.append(grip)
 const resetTimer=()=>{clearTimeout(watchdog);watchdog=setTimeout(()=>finish(true),3500)}
 const openNow=()=>phase==='open'||phase==='opening'
 const blocked=doc=>!!doc.querySelector('dialog[open],.modal-overlay:not([hidden]),[aria-modal=true]:not([hidden])')
 const transform=p=>'translate3d('+((p-1)*100)+'%,0,0)'
 function draw(p){
  panel.style.transform=transform(p);shade.style.opacity=String(p)
 }
 function prepare(){
  if(body.classList.contains('ba-focus'))hit('focus-exit')
  if(!body.classList.contains('side42'))hit('dock-switch')
  if(body.classList.contains('rail42'))hit('dock-handle')
  html.classList.add('bn-detail')
  $('dock-content').scrollTop=scroll
 }
 function settle(on,from=on?0:1,animate=true){
  const current=++motion
  phase=on?'opening':'closing'
  const restore=panel.contains(d.activeElement)||d.activeElement===$('bn-exit')
  if(on&&!html.classList.contains('bn-detail'))prepare()
  html.classList.remove('bn-drag')
  html.classList.toggle('bn-leaving',!on)
  $('bn-all')?.setAttribute('aria-expanded',String(on))
  if(!on)scroll=$('dock-content').scrollTop
  const end=()=>{
   if(motion!==current)return
   phase=on?'open':'closed'
   if(!on){
    html.classList.remove('bn-detail','bn-leaving')
    if(body.classList.contains('drawer42'))hit('dock-shade')
    if(restore&&!blocked(d))$('bn-all')?.focus({preventScroll:true})
   }
   panel.style.removeProperty('transform');shade.style.removeProperty('opacity')
  }
  for(const node of [panel,shade])for(const a of node.getAnimations?.()||[])if(a.id==='bn-motion')a.cancel()
  const to=Number(on)
  draw(to)
  if(!animate||reduced.matches||Math.abs(from-to)<0.015||!panel.animate)return end()
  const timing={id:'bn-motion',duration:Math.round(110+105*Math.abs(from-to)),easing:'cubic-bezier(.2,.72,.23,1)'}
  shade.animate([{opacity:from},{opacity:to}],timing)
  panel.animate([{transform:transform(from)},{transform:transform(to)}],timing).finished.then(end,()=>{})
 }
 function detailed(){if(!openNow())settle(true)}
 function hide(){if(phase!=='closed'){swipe=null;settle(false)}}
 function finish(cancel){
  clearTimeout(watchdog)
  const g=swipe;swipe=null
  if(!g?.drag)return
  const distance=(g.on?1-g.progress:g.progress)*g.width
  const flip=!cancel&&distance>=Math.min(78,g.width*.21)
  settle(flip?!g.on:g.on,g.progress)
 }
 const wired=new WeakSet()
 function wire(doc){
  if(!doc||wired.has(doc))return
  wired.add(doc)
  doc.addEventListener('touchstart',e=>{
   if(e.touches.length!==1||swipe){finish(true);return}
   if(!['open','closed'].includes(phase)||window.visualViewport?.scale>1.01)return
   const point=e.touches[0],target=e.target,on=phase==='open'
   if(on){
    if(doc!==d||!target.closest('#ba-commands,#dock-shade,#bn-top'))return
   }else{
    if(point.clientX>34||target.closest('#bn-nav,#bn-tools,#status-bar'))return
    if(doc!==d&&(!doc.defaultView.frameElement?.classList.contains('ba-frame')||target.closest('.obj,#paper,canvas,[draggable=true]')))return
   }
   if(target.closest('input,textarea,select,[contenteditable=true],[role=slider],dialog,.modal-overlay')||blocked(d)||(d!==doc&&blocked(doc)))return
   resetTimer()
   swipe={doc,on,x:point.clientX,y:point.clientY,id:point.identifier,drag:false,progress:Number(on)}
  },{capture:true,passive:true})
  doc.addEventListener('touchmove',e=>{
   const g=swipe
   if(!g||g.doc!==doc)return
   const p=e.touches[0]
   if(!e.cancelable||e.touches.length!==1||p.identifier!==g.id)return finish(true)
   const dx=p.clientX-g.x,dy=p.clientY-g.y
   if(!g.drag){
    if(Math.max(Math.abs(dx),Math.abs(dy))<6)return
    if(Math.abs(dx)<Math.abs(dy)*1.35||(g.on?dx>=0:dx<=0)||blocked(d))return finish(true)
    g.drag=true
    if(!g.on)prepare()
    g.width=panel.offsetWidth||innerWidth
    html.classList.add('bn-drag')
   }
   resetTimer();e.preventDefault();e.stopPropagation()
   g.progress=Math.max(0,Math.min(1,Number(g.on)+dx/g.width))
   draw(g.progress)
  },{capture:true,passive:false})
  doc.addEventListener('touchend',e=>{
   if(swipe?.doc!==doc)return
   if(swipe.drag){if(e.cancelable)e.preventDefault();e.stopPropagation()}
   finish(false)
  },{capture:true,passive:false})
  doc.addEventListener('pointerup',e=>{
   const g=swipe
   if(e.pointerType==='touch'&&g?.doc===doc)setTimeout(()=>{if(swipe===g)finish(false)},0)
  },true)
  doc.addEventListener('touchcancel',()=>finish(true),{capture:true,passive:true})
 }
 wire(d)
 const bindFrame=f=>{if(f.matches?.('iframe.ba-frame'))wire(f.contentDocument)}
 d.querySelectorAll('iframe.ba-frame').forEach(bindFrame)
 d.addEventListener('load',e=>bindFrame(e.target),true)
 addEventListener('blur',()=>finish(true))
 addEventListener('resize',()=>finish(true))
 shade.addEventListener('click',e=>{if(phase!=='closed'){e.stopImmediatePropagation();hide()}},true)
 $('dock-end')?.addEventListener('click',e=>{e.stopImmediatePropagation();hide()},true)
 addEventListener('keydown',e=>{
  if(e.key==='Escape'&&html.classList.contains('bn-detail')&&!blocked(d))hide()
 },true)
 new MutationObserver(()=>{
  if(!html.classList.contains('bn-detail')||phase==='closing')return
  if(body.classList.contains('rail42')||body.classList.contains('ba-focus')){
   swipe=null;settle(false,1,false)
  }
 }).observe(body,{attributes:true,attributeFilter:['class']})

 const save=async()=>{
  const m=a.mode()
  if(a.busy(m))return a.message(tr('문서가 준비되면 다시 눌러 주세요.','Please wait for the document.'))
  if(!['hwp','excel','word','ppt'].includes(m))return a.exec('save')
  const ext={hwp:'hwpx',excel:'xlsx',word:'docx',ppt:'pptx'}[m]
  const n=(a.name(m)||a.names[m]).replace(/\.(hwp[x]?|hml|docx?|pptx?|xlsx?|csv|tsv|txt|md)$/i,'')
  dialog(tr('work에 저장','Save to work'))
  const box=el('input','bn-filename');box.value=n;box.setAttribute('aria-label',tr('파일 이름','File name'));box.maxLength=220
  sheet.append(box);hint('암호화된 사본을 이 브라우저에 보관합니다. 기기에 파일을 받으려면 ‘work 보관함’에서 ‘외부로 저장’을 선택하세요.','An encrypted copy stays in this browser. Open work and choose Export for a device file.')
  async function commit(x){
   try{
    if(a.mode()!==m||a.busy(m))throw Error()
    const title=box.value.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').replace(/\.(hwpx?|docx|xlsx|pptx)$/i,'')||n
    const data=await a.bytes(m,x)
    if(!data?.byteLength)throw Error()
    await BareumWork.save(new Blob([data],{type:'application/octet-stream'}),title+'.'+x)
   }catch{a.message(tr('저장이 완료되지 않았습니다. 문서를 열어 둔 채 다시 시도하세요.','Not saved. Keep this document open and try again.'))}
  }
  grid([['savecopy','save',ext.toUpperCase()+' 저장','Save '+ext.toUpperCase(),()=>commit(ext)],...(m==='hwp'?[['savehwp',null,'HWP 저장','Save HWP',()=>commit('hwp')]]:[])],m==='hwp'?2:1)
  grid([['openwork','work','work 보관함','Open work',()=>BareumWork.browse()]],1)
  sheet.showModal()
 }
 function readText(){
  dialog(tr('본문 크게 읽기','Reading view'))
  const body=el('div','bn-text'),info=el('div','bn-state')
  sheet.append(info,body);sheet.showModal()
  Promise.resolve().then(()=>a.bodyTextSGPU()).then(v=>{
   const text=String(v||'')
   info.textContent=tr('일반 텍스트 · '+text.length.toLocaleString()+'자','Plain text · '+text.length.toLocaleString()+' characters')
   body.textContent=text.trim()?text:tr('아직 내용이 없습니다. 입력을 눌러 글을 작성하세요.','Use Type to add text to your document.')
  }).catch(()=>{body.textContent=tr('본문을 표시할 수 없습니다.','Text unavailable.')})
 }
 function installHelp(){
  if(install){install.prompt();install=null;return}
  dialog(tr('홈 화면에서 열기','Home screen'))
  hint('Android에서는 브라우저 메뉴의 ‘앱 설치’ 또는 ‘홈 화면에 추가’를, iPhone에서는 Safari의 공유 메뉴에서 ‘홈 화면에 추가’를 선택하세요.','Use Install app or Add to Home Screen in your browser. On iPhone, open Safari, then Share and Add to Home Screen.')
  hint('작업은 브라우저별로 따로 보관됩니다. 홈 화면에서 처음 시작하거나 사이트 데이터를 지우기 전에 work에서 중요한 파일을 외부로 저장하세요.','Work stays in this browser. Export important files before switching to the home screen app or clearing site data.')
  sheet.showModal()
 }
 function more(){
  dialog(tr('모든 도구','All tools'))
  grid([['photo',null,'사진 편집','Photo'],['capture',null,'캡처·녹화','Capture'],['paint',null,'포토에디터','Paint'],['pdf',null,'PDF','PDF']].map(([id,i,l,e])=>[id,i,l,e,()=>change(id)]))
  grid([['radio',null,'바름워키토키','Walkie Talkie',()=>hit('bareum-walkie')],['edu',null,'교육활용자료','Learning tools',()=>hit('bareum-education')],['ai',null,'AI 도우미','AI assistant',()=>hit('bareum-work')],['detail','menu','전체 메뉴','All menus',detailed]])
  hint('화면 녹화와 마이크 사용은 기기와 브라우저 지원 여부에 따라 달라집니다.','Recording and microphone access depend on your device and browser.')
  sheet.showModal()
 }
 function menu(){
  dialog(tr('문서와 설정','Files & settings'))
  grid([['new','add','새 문서','New',()=>a.exec('new')],['open','file','파일 열기','Open file',()=>hit('bd-browse')],['store','work','work 보관함','Open work',()=>BareumWork.browse()],['recover','clock','자동저장·복구','Autosave',()=>hit('br-status')],['export','save','내보내기','Export',()=>hit('b4-out')],['layout','menu','전체 메뉴','All menus',detailed]])
  grid([['lang',null,'English','한국어',()=>hit('bareum-language')],['install',null,'홈 화면 추가','Home screen',installHelp]])
  const info=el('a',null,tr('이용 조건과 고지','Terms & notices'));info.href=ko()?'/notices.html#rights':'/notices-en.html#rights';info.target='_blank';info.rel='noopener'
  const foot=el('footer');foot.append(el('span',null,'BAREUM 5.2.11'),info);sheet.append(foot)
  sheet.showModal()
 }
 sheet.addEventListener('click',e=>{if(e.target===sheet&&e.clientY<sheet.getBoundingClientRect().top)sheet.close()})
 function nameSync(){
  const m=a.mode(),label=a.name(m)||a.names[m]||'Bareum'
  name.textContent=label;name.title=label
  stage.textContent=a.dirty(m)?tr('변경됨','Edited'):(ko()?a.names[m]:({hwp:'Bareum',excel:'Cells',word:'Writer',ppt:'PRESEN',pdf:'PDF',paint:'Paint',photo:'Photo',capture:'Capture'})[m]||'Bareum')
 }
 function sync(){
  if(html.dataset.bnMode&&html.dataset.bnMode!==a.mode())scroll=0
  const m=a.mode(),doc=['hwp','excel','word','ppt'].includes(m)
  nameSync();const titles=el('span','bn-doc');titles.append(name,stage)
  const gripLabel=tr('전체 메뉴','All menus')
  grip.title=gripLabel;grip.setAttribute('aria-label',gripLabel)
  const files=key('menu',null,tr('문서와 설정','Files & settings'),()=>{
   if(openNow())settle(false,1,false)
   menu()
  })
  files.firstChild.className='bn-label';files.prepend(titles)
  const all=key('all','menu',tr('전체 메뉴','All menus'),()=>openNow()?hide():detailed(),true)
  all.setAttribute('aria-controls','ba-commands');all.setAttribute('aria-expanded',String(openNow()))
  top.replaceChildren(all,files,key('browse','file',tr('파일 열기','Open file'),()=>hit('bd-browse')),key('preview','view',tr('미리보기','Preview'),()=>hit('bv-open')),key('save','save',tr('저장','Save'),save,true))
  tools.replaceChildren()
  if(doc)tools.append(key('write','write',tr('입력','Type'),()=>hit('bd-write'),true))
  if(m==='hwp')tools.append(key('read','hwp',tr('본문 크게 읽기','Reading view'),readText),key('style','style',tr('서식','Format'),()=>format(!html.classList.contains('bn-format'))))
  if(m!=='capture')tools.append(key('undo','undo',tr('실행 취소','Undo'),()=>a.exec('undo')),key('redo','redo',tr('다시 실행','Redo'),()=>a.exec('redo')))
  if(['hwp','ppt','word'].includes(m))tools.append(key('fit','fit',tr('폭 맞춤','Fit'),()=>hit('bd-fit'),true))
  else tools.append(key('extras','menu',tr('메뉴','Menu'),detailed,true))
  nav.replaceChildren()
  for(const [id,k,e] of [['hwp','바름글','Bareum'],['excel','바름셀','Cells'],['ppt','PRESEN','PRESEN'],['word','서식툴','Writer'],['more','더보기','More']]){
   const item=key(id,id,tr(k,e),id==='more'?more:()=>change(id),true)
   item.setAttribute('aria-pressed',String(m===id||!doc&&id==='more'));nav.append(item)
  }
  nav.setAttribute('aria-label',tr('작업 전환','Workspaces'))
  if(!doc)html.classList.remove('bn-format')
  html.dataset.bnMode=m
 }
 new MutationObserver(sync).observe(d.body,{attributes:true,attributeFilter:['data-ba-mode']})
 for(const name of ['ba-name','ba-office-name'])if($(name))new MutationObserver(nameSync).observe($(name),{childList:true,subtree:true,characterData:true})
 addEventListener('bareum-locale',()=>setTimeout(sync,50))
 const exit=key('exit','close',tr('메뉴 닫기','Close menus'),hide);exit.className='bn-ui';d.body.append(exit)
 sync();window.dispatchEvent(new Event('resize'))
 setTimeout(()=>{if(a.mode()==='hwp')hit('fit-wide')},160)
}
const timer=setInterval(()=>{if(!window.bareumStudio?.dropTools||!$('bd-browse')||!$('br-status'))return;clearInterval(timer);init(window.bareumStudio)},100)
})()
