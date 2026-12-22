const RELEASE={"win64":{"platform":"Windows","arch":"x64","name":"Bareum_v5.1.5_Local_Windows_x64.zip","size":89206690,"sha":"d4471e39d1b46bc0c312a848a94dd1209b94f66f371c95de02952ccb5d56c406","exeSha":"89ddb35b449d506f9bfd2f85bcfb561b089d8e1f51a0171fb4d1b4d31801d3c0","patchSize":9966780,"patchSha":"538a489d14f899d9d02ae404267e33c239e6f7b49427cbeba85a2e0f78b438a7"},"macarm":{"platform":"macOS","arch":"Apple Silicon","name":"Bareum_v5.1.5_Local_macOS_Apple_Silicon.zip","size":90987786,"sha":"e5eae68d589950c2d51e4eaa6ca6dd37cfa4b4c920d34d67111c7c272c006b09","exeSha":"2c1c8946b1cf73e7fc3d3cc8c81e1410d8cc9929dacbede970f1c063a70612dc","patchSize":11220387,"patchSha":"3ac0403194fd5de2e11b043134c1dec24a96b566e102e4aae1bdf45609fa9bae"},"macintel":{"platform":"macOS","arch":"Intel","name":"Bareum_v5.1.5_Local_macOS_Intel.zip","size":90844839,"sha":"079d7cecddf607ceb921413415247d8019e98902145ca647348a88bac986b82b","exeSha":"893c974a3458537cbf28e2995f2b80264921a9467f80bb7e81864c1ce8b2376e","patchSize":10837562,"patchSha":"360dffe725bae0331a60ad8929256b5f13cb73f8b0fadf02f6a8ad5037c25cbc"},"linux64":{"platform":"Linux","arch":"x64","name":"Bareum_v5.1.5_Local_Linux_x64.zip","size":88562264,"sha":"784524bcc3ece9e13f196d7e57fab90c3610f6c719437fa6fc52077c9230502b","exeSha":"c593806cbd765cef2847561660db346f120e9335871a28f31e8b17dec48549d0","patchSize":9735316,"patchSha":"30fff9501f15397b1e10aaea5e0ac69b47eff49640f5ed32c91c8ea8ec34c03e"},"linuxarm":{"platform":"Linux","arch":"ARM64","name":"Bareum_v5.1.5_Local_Linux_ARM64.zip","size":88164956,"sha":"37bf8e120abbe3b996729fea93a54f5cb47dd2af88454b74bf47598bf1507562","exeSha":"f812ba4c6e3c8b8652d18cab02b16c18725cfbd8e36c0f53b016ccfc5a0a074f","patchSize":9449637,"patchSha":"04913ee02a90080b131a151d368abd9e172005f85d394f31edb54d52b76aefba"}},TERMS={"ko":["누구나 바름글 5.1.5을 무료로 이용할 수 있습니다. 학교와 교육기관도 포함됩니다. 고지문과 이용 조건을 포함한 온전한 배포본은 무료로 공유할 수 있습니다.","바름애드컴이 권리를 보유하고 별도 허가로 제공하지 않은 자체 프로그램의 유료 판매와 재판매는 허용하지 않습니다.","동의하면 무료 다운로드를 선택하세요. 동의하지 않으면 취소하세요. 무료로 전달할 때도 이 안내를 포함해 주세요.","외부 구성 요소는 각 라이선스가 우선하며 그에 따른 복제·수정·배포·판매 권리는 유지됩니다. 이용자가 만든 문서나 작품에는 이 판매 제한이 적용되지 않습니다. 관련 책임은 해당 법령에 따릅니다."],"en":["Everyone, including teachers and schools, can use Bareum 5.1.5 for free. Share the complete distribution at no charge with its original notices and terms.","Paid sale or resale of proprietary Bareum software owned by Bareum Adcom and not separately licensed is prohibited.","Choose Agree and download for free to accept the terms or Cancel to decline. Include these terms when sharing a copy.","Component licenses take precedence for their respective materials, including the right to copy, modify, distribute or sell where permitted. The sales restriction does not apply to your work. Applicable law governs liability."]}
'use strict'
const q=s=>document.querySelector(s), arg=new URLSearchParams(location.search).get('lang')
const ko=arg==='ko'||(arg!=='en'&&navigator.language.startsWith('ko')),lang=ko?'ko':'en',t=(a,b)=>ko?a:b
document.documentElement.lang=lang
document.title=t('바름글 5.1.5 | 무료 문서 편집과 로컬 저장','Bareum 5.1.5 | Free document editor for schools')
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
 q('#platform').textContent='BAREUM 5.1.5 · '+item.platform+' · '+item.arch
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
  const r=await fetch('/_release/'+platform,{method:'POST',headers:{'X-Bareum-Agreement':'5.1.5-20261222'},credentials:'omit',cache:'no-store'})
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

