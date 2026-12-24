const RELEASE={"win64":{"platform":"Windows","arch":"x64","name":"Bareum_v5.2.4_Local_Windows_x64.zip","size":103418230,"sha":"99f7e1f39bad86d86a01a4918751f3f8667ccb1282020d17d366d771ede53e5b","exeSha":"ae39b3d8f20dd94f5857c27c9715b20704f25e16d385b8337239f26d1954e68c","patchSize":23373279,"patchSha":"f1dd3116c0013f32bf89d4f14cccb763ac4dc9d462fed0b9d20e36c279d75705"},"macarm":{"platform":"macOS","arch":"Apple Silicon","name":"Bareum_v5.2.4_Local_macOS_Apple_Silicon.zip","size":105262590,"sha":"d593d3ee0cb5dcedc6f8c08b6a6e4c839583b77724fd569d9311bc842a118d56","exeSha":"22c294cc3fa4a483cc7684c6b339c278b6bcb8ad52dd7bb035f3e276fbe9e7ac","patchSize":24711979,"patchSha":"1bfab30431a3baab9bd6637b07498c7a73954ef8f5804ad0995c615efbecb231"},"macintel":{"platform":"macOS","arch":"Intel","name":"Bareum_v5.2.4_Local_macOS_Intel.zip","size":104984988,"sha":"beff90a6241b80b8b45bbf8ca934103cc0bbe976c2572548fc955a6096a009ec","exeSha":"bf6b994902341f494d07bb2acc5a5c3a54cab573bdbf70f14a4a7569fed631cc","patchSize":24221087,"patchSha":"cd0ad3117dcddae1c1d46ef0fe23032c34ec0a57f1b4add49d7a77472be20c10"},"linux64":{"platform":"Linux","arch":"x64","name":"Bareum_v5.2.4_Local_Linux_x64.zip","size":102706217,"sha":"fe4fe2bcec05a6194c09fd09936e2d3cc2b43f5bd660b913d4c757ae326cc8f7","exeSha":"ad5ba2751ba03b360358f14eb10c9595ab766b76f3c2007f6def7ff5654cc76b","patchSize":23117123,"patchSha":"c0343550cc4d74d00dac237067f996ac734e7beebb3ef822e719c6de3d4ddf95"},"linuxarm":{"platform":"Linux","arch":"ARM64","name":"Bareum_v5.2.4_Local_Linux_ARM64.zip","size":102263858,"sha":"fb2678727409364651000de5d9c5b25cbe8c9dee5bf5ace656bb7d1131040457","exeSha":"1880bf82f8563e888038cfc86f2cb3e9c21762f7e2c8b9de69f85cb2bef201e2","patchSize":22831909,"patchSha":"22ed4b081688c5794a82c235d8176c105c49f0cd82131f1321f13f90a66b2e5c"}},TERMS={"ko":["누구나 바름글 5.2.4을 무료로 이용할 수 있습니다. 학교와 교육기관도 포함됩니다. 고지문과 이용 조건을 포함한 온전한 배포본은 무료로 공유할 수 있습니다.","바름애드컴이 권리를 보유하고 별도 허가로 제공하지 않은 자체 프로그램의 유료 판매와 재판매는 허용하지 않습니다.","동의하면 무료 다운로드를 선택하세요. 동의하지 않으면 취소하세요. 무료로 전달할 때도 이 안내를 포함해 주세요.","외부 구성 요소는 각 라이선스가 우선하며 그에 따른 복제·수정·배포·판매 권리는 유지됩니다. 이용자가 만든 문서나 작품에는 이 판매 제한이 적용되지 않습니다. 관련 책임은 해당 법령에 따릅니다."],"en":["Everyone, including teachers and schools, can use Bareum 5.2.4 for free. Share the complete distribution at no charge with its original notices and terms.","Paid sale or resale of proprietary Bareum software owned by Bareum Adcom and not separately licensed is prohibited.","Choose Agree and download for free to accept the terms or Cancel to decline. Include these terms when sharing a copy.","Component licenses take precedence for their respective materials, including the right to copy, modify, distribute or sell where permitted. The sales restriction does not apply to your work. Applicable law governs liability."]}
'use strict'
const q=s=>document.querySelector(s), arg=new URLSearchParams(location.search).get('lang')
const ko=arg==='ko'||(arg!=='en'&&navigator.language.startsWith('ko')),lang=ko?'ko':'en',t=(a,b)=>ko?a:b
document.documentElement.lang=lang
document.title=t('바름글 5.2.4 | 무료 문서 편집과 로컬 저장','Bareum 5.2.4 | Free document editor for schools')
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
 q('#platform').textContent='BAREUM 5.2.4 · '+item.platform+' · '+item.arch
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
  const r=await fetch('/_release/'+platform,{method:'POST',headers:{'X-Bareum-Agreement':'5.2.4-20261224'},credentials:'omit',cache:'no-store'})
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

