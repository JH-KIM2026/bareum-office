import {Vault} from './vault5'
import {env,$,esc} from './ui'
import {tr as t} from './passport'

export function localWorkspace(){
 const btn=document.createElement('button'),panel=document.createElement('dialog')
 btn.type='button';btn.id='team5';btn.translate=false;btn.onmousedown=e=>e.preventDefault()
 panel.id='local-vault';panel.translate=false;panel.setAttribute('aria-labelledby','vault-title')
 env.bar.insertBefore(btn,$('bareum-language'));document.body.append(panel)
 let pending=false
 const vault=new Vault(refresh)
 env.changeCounter=()=>vault.counter
 const folder=typeof window.showDirectoryPicker==='function'
 panel.innerHTML='<form method="dialog"><button class="dismiss" aria-label="Close / 닫기">×</button></form><h2 id="vault-title"></h2><p id="local-info"></p><div class="local-row"><button id="local-file"></button><button id="local-folder"></button></div><div id="local-active"><p id="local-path"></p><div class="local-row"><button id="local-snapshot"></button><button id="local-auto"></button><button id="local-refresh"></button></div></div><p role="status" id="local-status"></p><div id="local-history"></div>'
 function refresh(){
  const title=t('내 기기에 저장','Save on this device')
  btn.textContent=(vault.auto?'● ':'')+t('로컬 보관함','Local copies')
  btn.title=title
  $('vault-title').textContent=title
  $('local-info').textContent=t('문서와 첨부는 이 기기에서 처리합니다. 파일 한 개 또는 작업 묶음을 저장하세요. 공용 PC에서는 개인 USB를 선택하고 작업이 끝나면 남은 다운로드와 복구 사본을 확인하세요.','Documents and attachments are processed on this device. Save one file or the whole project. On shared computers, use a personal USB drive and check for downloads and recovery copies when finished.')
  if(!folder)$('local-info').textContent+=' '+t('이 브라우저에서는 다운로드 폴더에 저장할 수 있습니다.','Use the Downloads folder in this browser.')
  $('local-file').textContent=t('파일 또는 작업 묶음 저장','Save file or project')
  $('local-folder').textContent=t('저장 폴더 선택','Choose folder')
  $('local-folder').hidden=!folder
  $('local-active').hidden=!vault.dir
  $('local-path').textContent=t('선택한 폴더 안의 Bareum-Versions에 변경된 작업을 새 사본으로 저장합니다.','Save changed work in Bareum-Versions in the selected folder.')
  $('local-snapshot').textContent=t('지금 사본 저장','Save a copy now')
  $('local-auto').textContent=t('폴더에도 저장','Folder copies')+(vault.auto?' · ON':' · OFF')
  $('local-auto').setAttribute('aria-pressed',String(vault.auto))
  $('local-refresh').textContent=t('다시 읽기','Rescan')
  $('local-status').textContent=vault.error||(vault.last?t('저장 확인 · ','Verified · ')+vault.last:'')
  $('local-history').replaceChildren()
  for(const row of vault.items){
   const b=document.createElement('button')
   b.disabled=!row.p
   b.textContent=row.p?new Date(row.p.saved).toLocaleString()+' · '+row.p.project.slice(0,8)+' · '+t('열기','Open'):t('손상된 사본','Damaged copy')
   b.onclick=()=>use(async()=>{panel.close();await vault.open(row)})
   $('local-history').append(b)
  }
  for(const b of panel.querySelectorAll('.local-row button'))b.disabled=pending||vault.busy
 }
 async function use(fn){
  if(pending||vault.busy)return
  pending=true;vault.error='';refresh()
  try{await fn()}catch(e){if(e.name!=='AbortError')vault.error=e.message||t('저장 실패. 기기의 권한이나 남은 공간을 확인하세요.','Check device permissions and free space.')}
  finally{pending=false;refresh()}
 }
 btn.onclick=()=>{refresh();panel.showModal()}
 $('local-file').onclick=()=>{panel.close();$('usb-save').click()}
 $('local-folder').onclick=()=>use(()=>vault.select())
 $('local-auto').onclick=()=>{if(vault.allow&&!vault.allow()){panel.close();$('br-status')?.click();return}vault.auto=!vault.auto;vault.due=0;vault.error='';refresh()}
 $('local-snapshot').onclick=()=>use(()=>vault.write())
 $('local-refresh').onclick=()=>use(()=>vault.scan())
 window.addEventListener('bareum-locale',refresh)
 window.addEventListener('bareum-handoff',refresh)
 refresh()
}
