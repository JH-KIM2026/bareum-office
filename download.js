const RELEASE={"win64":{"platform":"Windows","arch":"x64","name":"Bareum_v5.2.7_Local_Windows_x64.zip","size":104555511,"sha":"b5a1fa279540cd2e8412407272acaa97aac4714dbc087b1301d28d787902f4a8","exeSha":"cda0a6eafb4fdbff04af76883f486bcd381e986b64553e5a7ff101e7800df31a","patchSize":23818165,"patchSha":"88c3772ff62ce4dfa69a7499914e78c3cd5e3effd49a15a17e215835f497e004"},"macarm":{"platform":"macOS","arch":"Apple Silicon","name":"Bareum_v5.2.7_Local_macOS_Apple_Silicon.zip","size":106224824,"sha":"7dca881c0a829f88ee635445444a519d2bc019f0161cfe1af7ac8ff8fc0161a0","exeSha":"724623712bd3cebcb664f34ab137165c818857765408f7542963b9ddd21fcaf6","patchSize":25102215,"patchSha":"3ab8e37393100998fbbbfaa73621a517bbe7c5adb5dcae1266a1ef7d3b6a1d65"},"macintel":{"platform":"macOS","arch":"Intel","name":"Bareum_v5.2.7_Local_macOS_Intel.zip","size":106170216,"sha":"11b276d8900c9f6d73c7537f4d2632052df0c62eca88f28e71832b4adb2a0e55","exeSha":"111a2c30b51c83ec4edd76d6e01080ae2b454aa6339f24f9a1ca56bfbb0a23c0","patchSize":24674501,"patchSha":"59bd9aa37857fc8d68f47edd4037b974f003b39a54fc0364e007b31f9f25017b"},"linux64":{"platform":"Linux","arch":"x64","name":"Bareum_v5.2.7_Local_Linux_x64.zip","size":103831183,"sha":"1617908bf27f55d1648209f21fe08691baacc89ae4381603d5b651a381fbb237","exeSha":"3cd88ae95462764309f756e90a32e574406dc5e83e6f669b091ae2acd39f11f1","patchSize":23545396,"patchSha":"fefafba8b79f787eae4a1d53f906f831e07071d10f975982d0040fca736a09a4"},"linuxarm":{"platform":"Linux","arch":"ARM64","name":"Bareum_v5.2.7_Local_Linux_ARM64.zip","size":103233175,"sha":"4c8e6e890c1f23504c123e38fda923c1e99e24e5aef67005a2b09b297c006134","exeSha":"3cac83cba875ba001005d1944daf87b52b078ba3c4963c96bbdce3e1b2dd5d45","patchSize":23192512,"patchSha":"835e44cc0b2e04eb253c23777a416121c998708b8029fbab6600862f9e67dfc2"}},TERMS={"ko":["누구나 바름글 5.2.7을 무료로 이용할 수 있습니다. 학교와 교육기관도 포함됩니다. 고지문과 이용 조건을 포함한 온전한 배포본은 무료로 공유할 수 있습니다.","바름애드컴이 권리를 보유하고 별도 허가로 제공하지 않은 자체 프로그램의 유료 판매와 재판매는 허용하지 않습니다.","동의하면 무료 다운로드를 선택하세요. 동의하지 않으면 취소하세요. 무료로 전달할 때도 이 안내를 포함해 주세요.","외부 구성 요소는 각 라이선스가 우선하며 그에 따른 복제·수정·배포·판매 권리는 유지됩니다. 이용자가 만든 문서나 작품에는 이 판매 제한이 적용되지 않습니다. 관련 책임은 해당 법령에 따릅니다."],"en":["Everyone, including teachers and schools, can use Bareum 5.2.7 for free. Share the complete distribution at no charge with its original notices and terms.","Paid sale or resale of proprietary Bareum software owned by Bareum Adcom and not separately licensed is prohibited.","Choose Agree and download for free to accept the terms or Cancel to decline. Include these terms when sharing a copy.","Component licenses take precedence for their respective materials, including the right to copy, modify, distribute or sell where permitted. The sales restriction does not apply to your work. Applicable law governs liability."]}
'use strict'
const q=s=>document.querySelector(s), arg=new URLSearchParams(location.search).get('lang')
const ko=arg==='ko'||(arg!=='en'&&navigator.language.startsWith('ko')),lang=ko?'ko':'en',t=(a,b)=>ko?a:b
document.documentElement.lang=lang
document.title=t('바름글 5.2.7 | 무료 문서 편집과 로컬 저장','Bareum 5.2.7 | Free document editor for schools')
document.querySelectorAll('[data-ko]').forEach(n=>{if(ko)n.textContent=n.dataset.ko;const lines=n.textContent.split('|');if(lines.length>1)n.replaceChildren(lines[0],document.createElement('br'),lines[1])})
q('#switch').textContent=t('English','한국어')
q('#switch').onclick=()=>location.search='?lang='+t('en','ko')
q('#start').href='/editor.html?lang='+lang
if(ko){q('#notice').href='/notices.html';q('#terms').href='/terms-ko.txt'}
const info=q('#result'),bar=q('progress'),dialog=q('#agreement')
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('')
let selected=null,busy=false
const partCache=new Map()
function promptDownload(key){
 if(busy||dialog.open)return
 const item=RELEASE[key]
 selected=key
 q('#platform').textContent='BAREUM 5.2.7 · '+item.platform+' · '+item.arch
 const [allowed,sale,choice,note]=TERMS[lang]
 q('#allowed').textContent=allowed;q('#prohibited').textContent=sale;q('#acceptance').textContent=choice;q('#exception').textContent=note
 dialog.showModal()
 dialog.scrollTop=0
}
q('#cancel').onclick=()=>{selected=null;dialog.close()}
dialog.oncancel=()=>{selected=null}
q('#accept').onclick=()=>{
 if(!dialog.open||!selected||busy)return
 const key=selected;selected=null;dialog.close();download(key)
}
async function part(key,cache){
 if(partCache.has(key))return partCache.get(key)
 const path='/packages/'+key
 for(let tryNo=0;tryNo<3;tryNo++){
  try{
   const known=await cache?.match(path).catch(()=>null)
   const r=known||await fetch(path,{credentials:'omit',signal:AbortSignal.timeout(240000)})
   if(!r.ok)throw Error('HTTP '+r.status)
   const bytes=await r.arrayBuffer()
   if((await digest(bytes)).slice(0,28)!==key.split('.')[0]){
    await cache?.delete(path).catch(()=>{});throw Error('SHA-256')
   }
   if(!known&&cache)await cache.put(path,new Response(bytes)).catch(()=>{})
   let b=new Blob([bytes])
   if(key.endsWith('.gzpart'))b=await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).blob()
   partCache.set(key,b);return b
  }catch(e){
   if(tryNo===2)throw e
   info.textContent=t('연결 재시도 중','Retrying')+' · '+(tryNo+1)+'/2'
   await new Promise(r=>setTimeout(r,1000*(tryNo+1)))
  }
 }
}
async function download(platform){
 if(busy)return
 busy=true
 const buttons=[...q('#grid').querySelectorAll('button')]
 buttons.forEach(b=>b.disabled=true)
 const item=RELEASE[platform]
 info.textContent=t('다운로드 준비 중','Preparing download')
 bar.hidden=false;bar.value=0
 try{
  const r=await fetch('/_release/'+platform,{method:'POST',headers:{'X-Bareum-Agreement':'5.2.7-20261230'},credentials:'omit',cache:'no-store'})
  if(!r.ok)throw Error('HTTP '+r.status)
  const manifest=await r.json()
  if(manifest.sha!==item.sha||!Array.isArray(manifest.parts)||!manifest.parts.every(k=>/^[a-f0-9]{28}\.(gzpart|bin)$/.test(k)))throw Error('version')
  const cache=await (async()=>{try{return await caches.open('bareum-5-program-parts')}catch{return null}})()
  const parts=[]
  bar.max=manifest.parts.length
  for(const key of manifest.parts){
   parts.push(await part(key,cache));bar.value++
   info.textContent=t('받는 중','Downloading')+' · '+Math.round(bar.value/bar.max*100)+'%'
  }
  info.textContent=t('파일 검증 중','Verifying archive')
  const b=new Blob(parts,{type:'application/zip'})
  if(b.size!==item.size||await digest(await b.arrayBuffer())!==item.sha)throw Error('SHA-256')
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=item.name
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),90000)
  info.textContent=t('파일 검증 완료 · 다운로드 목록을 확인하세요.','File verified · Check your downloads.')+' '+item.name
 }catch(e){
  info.textContent=t('저장 중단 · 연결과 저장 공간을 확인하고 다시 선택하세요.','Download stopped. Check your connection and storage, then try again.')+' '+e.message
 }finally{partCache.clear();busy=false;bar.hidden=true;buttons.forEach(b=>b.disabled=false)}
}
for(const [key,item] of Object.entries(RELEASE)){
 const button=document.createElement('button')
 button.type='button';button.setAttribute('aria-haspopup','dialog')
 const b=document.createElement('strong'),small=document.createElement('small'),s=document.createElement('span')
 b.textContent=item.platform;small.textContent=item.arch+' · '+(item.size/1048576).toFixed(1)+' MiB'
 s.append(b,small);button.append(s)
 button.title=item.name+' · SHA-256 '+item.sha;button.onclick=()=>promptDownload(key);q('#grid').append(button)
}

