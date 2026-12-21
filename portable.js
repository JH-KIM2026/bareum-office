import {label as uiLabel} from './languages'
import {env,$,btn,esc,fmt,pathName,base,clean,show,on,save,status,fail} from './ui'
import {committed,tr} from './passport'
import {bundle} from './work'

const usbIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h12l4 4v12H4zM8 4v6h8V4M8 20v-6h8v6M13 7h1"/></svg>'
async function output(k,all){
 if(env.mode()!==k)fail('작업 탭이 바뀌었습니다. 다시 열어 주세요.')
 if(all)return await bundle(true,true)
 await env.live?.flush()
 const b=await env.bytes(k)
 if(!b?.byteLength)fail('현재 문서에 저장할 데이터가 없습니다.')
 return b
}
function panel(){
 const k=env.mode(),picker=typeof window.showSaveFilePicker==='function'
 const doc=pathName(k),project=clean(base(env.name(k))+uiLabel('_작업'))+'.bareum'
 show('USB에 저장',`<div class="stack"><div class="box stack">
 <h3>완성 파일 한 개</h3>
 <p>${esc(env.names[k])} 탭의 현재 내용을 저장합니다. 다른 컴퓨터에서 개별 파일을 열 수 있습니다.</p>
 <div class="flex">${btn('usb-doc','현재 파일 저장 · '+fmt[k].toUpperCase(),'go')}<small translate="no">${esc(doc)}</small></div>
 </div><div class="box stack">
 <h3>다른 컴퓨터에서 이어서 작업</h3>
 <p>열린 탭과 연결 정보를 한 파일로 묶습니다. 새 창에서 이 파일을 열고 ‘문서 열고 연결 복구’를 누르세요.</p>
 <div class="flex">${btn('usb-bundle','작업 묶음 저장 · BAREUM','go')}<small translate="no">${esc(project)}</small></div>
 </div><div class="notice">${picker?'저장 창에서 USB 드라이브나 원하는 폴더를 선택하세요. 저장 완료를 확인하고 모든 바름글 창을 닫은 뒤 안전하게 꺼내세요.':'이 브라우저에서는 다운로드로 저장합니다. 다운로드 폴더에서 USB로 옮겨 주세요.'}</div></div>`,
 '파일 위치를 직접 선택합니다. 원본을 보관하려면 새 이름을 사용하세요.')
 const dialog=$('b4'),buttons=[$('usb-doc'),$('usb-bundle')]
 let busy=false
 function lock(e){if(busy)e.preventDefault()}
 async function write(all){
  if(busy)return
  const suggestedName=all?project.replace(/\.bareum$/, '-'+new Date().toISOString().replace(/\D/g,'').slice(0,17)+'.bareum'):doc
  let stream
  busy=true;buttons.forEach(b=>b.disabled=true);$('b4-close').disabled=true
  dialog.addEventListener('cancel',lock)
  try{
   status('저장할 위치를 선택하세요.')
   const h=picker?await window.showSaveFilePicker({id:'bareum-usb',suggestedName}):null
   if(h&&!h.name.toLowerCase().endsWith('.'+(all?'bareum':fmt[k])))fail('파일 이름의 확장자를 그대로 두세요.')
   status('문서와 연결 상태를 확인하고 있습니다.')
   if(all&&h&&(await h.getFile()).size>0)throw Error(tr('이전 작업 보존을 위해 빈 새 파일명을 선택하세요.','Choose a new file to keep the previous version.'))
   const data=await output(k,all)
   if(!data?.byteLength){status('저장을 취소했습니다.');return}
   if(!h){save(data,suggestedName);status('다운로드를 요청했습니다. 완료된 파일을 USB로 옮겨 주세요.');return}
   status('파일을 쓰고 있습니다. USB를 연결해 두세요.')
   if(all&&(await h.getFile()).size>0)throw Error(tr('다른 곳에서 저장된 파일입니다. 새 이름을 선택하세요.','File changed. Use a new name.'))
   stream=await h.createWritable()
   await stream.write(data);await stream.close();stream=null
   const saved=await h.getFile()
   if(saved.size!==data.byteLength)fail('저장 크기를 확인할 수 없습니다. 드라이브를 확인하세요.')
   for(let i=0;i<saved.size;i+=1048576){
    const part=new Uint8Array(await saved.slice(i,i+1048576).arrayBuffer())
    if(part.length!==Math.min(1048576,saved.size-i)||part.some((v,j)=>v!==data[i+j]))fail('다시 읽은 파일이 원본과 다릅니다. 다른 위치에 저장하세요.')
   }
   if(all)committed(data)
   status('저장 완료 · '+saved.name+' · '+saved.size.toLocaleString('ko-KR')+'바이트 확인')
  }catch(e){
   if(stream)try{await stream.abort()}catch{}
   if(e.name==='AbortError')status('저장을 취소했습니다.')
   else status(/[가-힣]|Choose a new|File changed|Finish restoring/.test(e.message)?e.message:'저장하거나 다시 읽지 못했습니다. 드라이브의 쓰기 권한과 남은 공간을 확인하세요.',true)
  }finally{
   busy=false;dialog.removeEventListener('cancel',lock);buttons.forEach(b=>b.disabled=false);$('b4-close').disabled=false
  }
 }
 on('usb-doc',()=>write(false));on('usb-bundle',()=>write(true))
}
export function portable(){
 const b=document.createElement('button')
 b.type='button';b.id='usb-save';b.title='USB 또는 원하는 폴더에 저장';b.setAttribute('aria-label','USB 저장')
 b.translate=false
 const label=()=>{b.title=b.ariaLabel=tr('내 기기 또는 USB에 저장','Save to device or USB');b.innerHTML=usbIcon+'<span>'+tr('로컬 저장','Save locally')+'</span>'}
 window.addEventListener('bareum-locale',label);label()
 b.onmousedown=e=>e.preventDefault();b.onclick=panel
 env.bar.querySelector('[data-ba="file:save"]').after(b)
}
