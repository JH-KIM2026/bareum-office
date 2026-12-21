// Project identity is independent of the path, local port and team credentials.
import {strToU8,strFromU8} from 'fflate'
export const tr=(ko,en)=>document.documentElement.lang==='en'?en:ko
export const id=()=>crypto.randomUUID().replaceAll('-','')
const tag=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x)
const empty=()=>({project:id(),revision:'',room:'',head:'',chain:[],tracks:{}})
export let pass=empty()
export const sha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(n=>n.toString(16).padStart(2,'0')).join('')
const bad=()=>{throw Error(tr('손상되었거나 일부가 빠진 작업 묶음입니다. 열기를 중단했습니다. 이전 사본을 선택하세요.','Damaged or incomplete project. Opening stopped. Choose a previous copy.'))}
export function adopt(p){
 pass=p?structuredClone(p):empty()
 window.dispatchEvent(new Event('bareum-handoff'))
}
export function split(){adopt(empty())}
export async function seal(ar,info){
 const p=structuredClone(pass)
 p.chain=[p.revision,...p.chain].filter(Boolean).slice(0,128)
 p.revision=id();p.saved=Date.now()
 for(const f of info.list)f.sha256=await sha(ar[f.path])
 ar['bundle.json']=strToU8(JSON.stringify({...info,portable:5,passport:p}))
 ar['seal.sha256']=strToU8(await sha(ar['bundle.json']))
 return p
}
export async function inspect(ar){
 if(!ar['bundle.json'])bad()
 let o;try{o=JSON.parse(strFromU8(ar['bundle.json']))}catch{bad()}
 if(o?.version!==1||!Array.isArray(o.list)||o.list.length>2500||!o.list.length)bad()
 const current=o.portable===5,p=o.passport
 if(!current&&(o.portable||p||ar['seal.sha256']||o.list.some(f=>f.sha256)))bad()
 if(current){
  if(!ar['seal.sha256']||await sha(ar['bundle.json'])!==strFromU8(ar['seal.sha256']))bad()
  if(!tag(p?.project)||!tag(p.revision)||!Array.isArray(p.chain)||!p.chain.every(tag)||p.chain.length>128||p.room&&!tag(p.room)||p.head&&!tag(p.head)||!p.tracks||typeof p.tracks!=='object')bad()
 }
 const paths=new Set()
 for(const f of o.list){
  if(!f||typeof f.name!=='string'||typeof f.path!=='string'||!/^items\/[^/\\]+$/.test(f.path)||paths.has(f.path)||!ar[f.path])bad()
  paths.add(f.path)
  if(current&&(await sha(ar[f.path]))!==f.sha256)bad()
 }
 const slots=new Set()
 for(const [k,n] of Object.entries(o.slots||{})){
  if(!['hwp','excel','ppt','word','photo','capture','paint','pdf'].includes(k)||!Number.isInteger(n)||!o.list[n]||slots.has(n))bad()
  slots.add(n)
 }
 if(current&&Object.keys(ar).length!==o.list.length+2)bad()
 return o
}
const marks=new WeakMap()
export function mark(b,p){marks.set(b,p);return b}
export function meta(b){return marks.get(b)}
export function committed(b){
 const p=meta(b)
 if(p&&p.project===pass.project&&p.chain[0]===(pass.revision||undefined)){
  pass.revision=p.revision;pass.chain=p.chain;pass.saved=p.saved
 }
}
export function ancestor(a,b){return a.revision===b.revision||b.chain.includes(a.revision)}
export function leaves(items){
 const parents=new Set(items.flatMap(x=>x.p?.chain||[]))
 return items.filter(x=>x.p&&!parents.has(x.p.revision))
}
