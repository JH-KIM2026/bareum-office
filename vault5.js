import {unpack} from './data'
import {bundle,unpackBundle} from './work'
import {env} from './ui'
import {pass,sha,meta,committed,inspect,leaves,tr} from './passport'

export class Vault{
 constructor(refresh){
  this.items=[];this.refresh=refresh;this.counter=0;this.saved=-1
  const touched=e=>{
   if(!e.target?.closest?.('#local-vault,#team5'))this.counter++
  }
  const watch=d=>{for(const k of ['input','paste','drop','cut','pointerup','change','keydown'])d.addEventListener(k,touched,true)}
  watch(document)
  window.addEventListener('bareum-shared-edit',()=>this.counter++)
  document.addEventListener('load',e=>{if(e.target?.classList?.contains('ba-frame'))watch(e.target.contentDocument)},true)
  window.addEventListener('bareum-handoff',()=>{this.auto=false;this.last='';this.counter++;this.saved=-1})
  setInterval(async()=>{
   if(env.hubBusy||!this.auto||this.busy||this.allow&&!this.allow()||Date.now()<(this.due||0)||this.counter===this.saved||document.querySelector('dialog[open],.modal-overlay')||window.baRendering)return
   try{this.due=Date.now()+(this.delay?.()||30)*1000;await this.write(true)}catch(e){this.auto=false;this.error=e.message;this.refresh();env.message(tr('USB 자동 저장 중지 · ','USB autosave stopped · ')+e.message)}
  },1000)
 }
 async select(){
  if(!window.showDirectoryPicker)throw Error(tr('폴더 접근을 지원하지 않습니다. USB 저장에서 작업 묶음을 다운로드하세요.','Folder access unavailable. Download a project using Save to USB.'))
  const d=await window.showDirectoryPicker({mode:'readwrite',id:'bareum-history'})
  this.auto=false;this.dir=await d.getDirectoryHandle('Bareum-Versions',{create:true})
  this.saved=-1;this.last='';this.error=''
  await this.scan()
 }
 async verify(handle){
  const f=await handle.getFile()
  if(!f.size||f.size>460e6)throw Error('size')
  const bytes=new Uint8Array(await f.arrayBuffer())
  if(!f.name.endsWith('-'+await sha(bytes)+'.bareum'))throw Error(tr('파일 손상 · 이전 저장본을 선택하세요.','Damaged copy. Choose another version.'))
  const ar=unpack(bytes,460e6)
  const p=(await inspect(ar)).passport
  if(!p||!f.name.startsWith('B5-'+p.project+'-'+p.revision+'-'))throw Error('version')
  return {p,ar}
 }
 async scan(recheck=true){
  const list=[]
  for await(const [name,h] of this.dir.entries()){
   if(h.kind!=='file'||!name.startsWith('B5-')||!name.endsWith('.bareum'))continue
   const cached=!recheck&&this.items.find(x=>x.name===name&&x.p)
   if(cached){list.push({...cached,h});continue}
   try{const {p}=await this.verify(h);list.push({name,h,p})}catch{list.push({name,h})}
  }
  this.items=list.sort((a,b)=>(b.p?.saved||0)-(a.p?.saved||0))
  const tips=leaves(this.items)
  this.items.forEach(x=>x.tip=tips.includes(x))
  this.fork=tips.some(x=>x.p.project===pass.project&&x.p.revision!==pass.revision&&!pass.chain.includes(x.p.revision))
  this.refresh()
 }
 async open(x){
  const {ar}=await this.verify(x.h)
  return unpackBundle(ar)
 }
 async write(automatic=false){
  if(!this.dir||this.busy)throw Error('busy')
  this.busy=true
  let stream
  try{
   const original=pass,counter=this.counter
   await this.scan(false)
   if(this.fork){
    this.auto=false
    const warning=tr('다른 저장본이 있습니다. 기존 파일을 남기고 별도 버전으로 저장합니다.','Another copy exists. Keep both as separate versions.')
    if(automatic)throw Error(warning)
    if(!confirm(warning))return
   }
   const bytes=await bundle(true,true,true),m=meta(bytes)
   if(!bytes||!m||original!==pass)throw Error('changed')
   const name='B5-'+m.project+'-'+m.revision+'-'+await sha(bytes)+'.bareum'
   const handle=await this.dir.getFileHandle(name,{create:true})
   if((await handle.getFile()).size)throw Error('duplicate')
   stream=await handle.createWritable()
   await stream.write(bytes);await stream.close();stream=null
   const {p}=await this.verify(handle)
   if(p.revision!==m.revision||original!==pass)throw Error('changed')
   committed(bytes);this.items.unshift({name,h:handle,p})
   this.error='';this.saved=counter;this.last=new Date(p.saved).toLocaleString()
   await this.scan(false)
   return true
  }catch(e){
   if(stream)try{await stream.abort()}catch{}
   this.auto=false;throw e
  }finally{this.busy=false;this.refresh()}
 }
}
