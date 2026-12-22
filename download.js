const RELEASE={"win64":{"platform":"Windows","arch":"x64","name":"Bareum_v5.2.0_Local_Windows_x64.zip","size":89336839,"sha":"0761ba594775323aa88adac4a4648a07b3e0d7de0262ec756e6f5706dd4e44c3","exeSha":"65957448dd43f71c1c9412890df48ec381df6c939bb94a9f1721cd8d8f94cc4f","patchSize":10012585,"patchSha":"76ed4e86c7e3192fd2fd5a506b65fca0e11246b221bfa11796dd540edb2a9ae7"},"macarm":{"platform":"macOS","arch":"Apple Silicon","name":"Bareum_v5.2.0_Local_macOS_Apple_Silicon.zip","size":91074557,"sha":"805973c47148ddbde5c4e2aa971f7ef0a124f38e3468c1955c0dacb65a164c31","exeSha":"07481d3e4ca73b2c5872e4194483b7868cf53f84259a8a0bfb3c66971baacb4e","patchSize":11244251,"patchSha":"717af204229bc7206a0e9adcb8ba205dc4c580dd831091cce7b9a614a1b292df"},"macintel":{"platform":"macOS","arch":"Intel","name":"Bareum_v5.2.0_Local_macOS_Intel.zip","size":90906539,"sha":"1427a8c06b8e57e654ff2c62e408ce192fc2455e47ed8bf81a5ff26ff5bd45b3","exeSha":"359bec31e70a60d4351635ee9a798fed3f6c05c4ee289d50c39c2d99e7f1d8b5","patchSize":10859092,"patchSha":"e6b3946027ac5737a98cb036a1a56505328dc730658a4c8c5b20aca070dfa966"},"linux64":{"platform":"Linux","arch":"x64","name":"Bareum_v5.2.0_Local_Linux_x64.zip","size":88623801,"sha":"08059f027b3cbf380c0273848939b205103ec78729621138f19bb9ad5c38f9c8","exeSha":"ee7048285353f59977fc5b0c62baecbdbe7e68d403336c54ebe78b0177ef10ef","patchSize":9759330,"patchSha":"8e122f2370d2bc24ea712e05a3c5365a5fc9f21465dba33ed3946bdc1d93eb64"},"linuxarm":{"platform":"Linux","arch":"ARM64","name":"Bareum_v5.2.0_Local_Linux_ARM64.zip","size":88185536,"sha":"c4e95a91b267bb2623d314fc532bab5e4a7e643f566b14b775f3e8d06ad718d7","exeSha":"f464dfc939863cc169110075896c45957f96d8d125798c99a48287359941313e","patchSize":9473035,"patchSha":"45bf648500409e44ae40ac36ec10ca03d37d4bf83374d018578c7b85ec8e5bc2"}},TERMS={"ko":["누구나 바름글 5.2.0을 무료로 이용할 수 있습니다. 학교와 교육기관도 포함됩니다. 고지문과 이용 조건을 포함한 온전한 배포본은 무료로 공유할 수 있습니다.","바름애드컴이 권리를 보유하고 별도 허가로 제공하지 않은 자체 프로그램의 유료 판매와 재판매는 허용하지 않습니다.","동의하면 무료 다운로드를 선택하세요. 동의하지 않으면 취소하세요. 무료로 전달할 때도 이 안내를 포함해 주세요.","외부 구성 요소는 각 라이선스가 우선하며 그에 따른 복제·수정·배포·판매 권리는 유지됩니다. 이용자가 만든 문서나 작품에는 이 판매 제한이 적용되지 않습니다. 관련 책임은 해당 법령에 따릅니다."],"en":["Everyone, including teachers and schools, can use Bareum 5.2.0 for free. Share the complete distribution at no charge with its original notices and terms.","Paid sale or resale of proprietary Bareum software owned by Bareum Adcom and not separately licensed is prohibited.","Choose Agree and download for free to accept the terms or Cancel to decline. Include these terms when sharing a copy.","Component licenses take precedence for their respective materials, including the right to copy, modify, distribute or sell where permitted. The sales restriction does not apply to your work. Applicable law governs liability."]}
'use strict'
const q=s=>document.querySelector(s), arg=new URLSearchParams(location.search).get('lang')
const ko=arg==='ko'||(arg!=='en'&&navigator.language.startsWith('ko')),lang=ko?'ko':'en',t=(a,b)=>ko?a:b
document.documentElement.lang=lang
document.title=t('바름글 5.2.0 | 무료 문서 편집과 로컬 저장','Bareum 5.2.0 | Free document editor for schools')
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
 q('#platform').textContent='BAREUM 5.2.0 · '+item.platform+' · '+item.arch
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
  const r=await fetch('/_release/'+platform,{method:'POST',headers:{'X-Bareum-Agreement':'5.2.0-20261222'},credentials:'omit',cache:'no-store'})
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

