const RELEASE={"win64":{"platform":"Windows","arch":"x64","name":"Bareum_v5.1.4_Local_Windows_x64.zip","size":89554745,"sha":"ce30920dee326abece34ee8dc0116408b63650bcceab909f30ca5959553e7039","exeSha":"34eb118b50f92a10a1b32a8ce1efad3207d3c2d53f797d2a54ea24d084043308","patchSize":10003989,"patchSha":"b7a0425dff124fe4387aad77de6f2a75cdee06a3376cee78d818525ac87165b6"},"macarm":{"platform":"macOS","arch":"Apple Silicon","name":"Bareum_v5.1.4_Local_macOS_Apple_Silicon.zip","size":90961745,"sha":"cc814bf28cc63df2da6b01b530d1f04e127f8ff9c73ad21d166051170708ef5f","exeSha":"c937521c522618e51fabc3571db6b7912eb7c7a4e08b865d6e2926f02a8251be","patchSize":11196609,"patchSha":"e882df71d45426ca64bf1208b32e26f4e44dc2c12b56a53a1999be21027fb6da"},"macintel":{"platform":"macOS","arch":"Intel","name":"Bareum_v5.1.4_Local_macOS_Intel.zip","size":90794350,"sha":"563a0a5922a39272ba3b17fe23bb8adc7c2a0b6d57917dc43e813f1281419cf3","exeSha":"b0f47e146c72171c032d676c81a71b400605466ebe33e44d7633a0e238d4abc7","patchSize":10813855,"patchSha":"fd912d3a9d103a56cd38de988705612a7917df4bb57e12eaed37eba7937118a2"},"linux64":{"platform":"Linux","arch":"x64","name":"Bareum_v5.1.4_Local_Linux_x64.zip","size":88512493,"sha":"b5dbafcb26c9924d1cc9790d23b03a6ab3d83d5f0db5a1f1cfbbfa6bdd572c8d","exeSha":"cec6a2e476936655f7fe3f32c4a97ed5e026363f9c6bf053561f1fecefe8048c","patchSize":9709825,"patchSha":"bfb4612b7d05890ae87317df1aae1cf605f7a327e0224cbe6eaeb3ece1a73503"},"linuxarm":{"platform":"Linux","arch":"ARM64","name":"Bareum_v5.1.4_Local_Linux_ARM64.zip","size":88025074,"sha":"28a59cee2e9a1fdcab4980dc514d5b7984ea51c9454c3e57b3c4b98b5a4c1401","exeSha":"41aa5ad18d92aa4a759e6c47d6a54ed3452a3526b18f0d4c44fe6cef12df9334","patchSize":9426368,"patchSha":"042e370d89264e1fdac79769a6da15a532b71e5b118ef28f5ab99f0350dda9b6"}},TERMS={"ko":["누구나 바름글 5.1.4을 무료로 이용할 수 있습니다. 학교와 교육기관도 포함됩니다. 고지문과 이용 조건을 포함한 온전한 배포본은 무료로 공유할 수 있습니다.","바름애드컴이 권리를 보유하고 별도 허가로 제공하지 않은 자체 프로그램의 유료 판매와 재판매는 허용하지 않습니다.","동의하면 무료 다운로드를 선택하세요. 동의하지 않으면 취소하세요. 무료로 전달할 때도 이 안내를 포함해 주세요.","외부 구성 요소는 각 라이선스가 우선하며 그에 따른 복제·수정·배포·판매 권리는 유지됩니다. 이용자가 만든 문서나 작품에는 이 판매 제한이 적용되지 않습니다. 관련 책임은 해당 법령에 따릅니다."],"en":["Everyone, including teachers and schools, can use Bareum 5.1.4 for free. Share the complete distribution at no charge with its original notices and terms.","Paid sale or resale of proprietary Bareum software owned by Bareum Adcom and not separately licensed is prohibited.","Choose Agree and download for free to accept the terms or Cancel to decline. Include these terms when sharing a copy.","Component licenses take precedence for their respective materials, including the right to copy, modify, distribute or sell where permitted. The sales restriction does not apply to your work. Applicable law governs liability."]}
'use strict'
const q=s=>document.querySelector(s), arg=new URLSearchParams(location.search).get('lang')
const ko=arg==='ko'||(arg!=='en'&&navigator.language.startsWith('ko')),lang=ko?'ko':'en',t=(a,b)=>ko?a:b
document.documentElement.lang=lang
document.title=t('바름글 5.1.4 | 무료 문서 편집과 로컬 저장','Bareum 5.1.4 | Free document editor for schools')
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
 q('#platform').textContent='BAREUM 5.1.4 · '+item.platform+' · '+item.arch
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
  const r=await fetch('/_release/'+platform,{method:'POST',headers:{'X-Bareum-Agreement':'5.1.4-20261222'},credentials:'omit',cache:'no-store'})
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

