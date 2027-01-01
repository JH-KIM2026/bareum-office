// Only shared, public program assets. No work files, model requests or server APIs.
const id='bareum-phone-5.2.11-r1'
const files=[
 "/assets/index-BOsPH-p8.js",
 "/assets/index-Bzu6MGL1.css",
 "/device528.js",
 "/editor",
 "/fonts/style0.woff2",
 "/fonts/style1.woff2",
 "/icons/icon-192.png",
 "/icons/icon-512.png",
 "/images/icon_small_ko.svg",
 "/locale-init.js",
 "/lock528.css",
 "/lock528.js",
 "/notices-en.html",
 "/notices.html",
 "/office/bridge521.js",
 "/office/studio4.css",
 "/office/studio4.js",
 "/office/touch521.css",
 "/packages/7d23875cf1a68911ad368d35f5aa.bin",
 "/packages/d94d375dfe2ead31819c1fe3b336.bin",
 "/packages/d9d117fa5f95bfa2cb045af0ba33.bin",
 "/phone.css",
 "/phone.js",
 "/phone.webmanifest",
 "/recovery-key.js",
 "/theme-init.js",
 "/web-assets.js",
 "/work528.js"
]
const allowed=new Set(files.concat([
 "/office/blank.docx",
 "/office/blank.pptx",
 "/office/blank.xlsx",
 "/office/chunk-2IAYKJDT.js",
 "/office/chunk-2PD5OXSN.js",
 "/office/chunk-3EBQ27N2.js",
 "/office/chunk-3EICD4SQ.js",
 "/office/chunk-3YWWUKHR.js",
 "/office/chunk-4L3FTGFU.js",
 "/office/chunk-4OJICIHF.js",
 "/office/chunk-ADQL3NHA.js",
 "/office/chunk-DOH6GLGI.js",
 "/office/chunk-G2EJQ2QC.js",
 "/office/chunk-GBWVRHLL.js",
 "/office/chunk-GWCNLYSX-H6WXDZRZ.js",
 "/office/chunk-LCZYW3GN.js",
 "/office/chunk-NECJYRLR.js",
 "/office/chunk-OAPKMRNE.js",
 "/office/chunk-OCUIWTBY.js",
 "/office/chunk-OR4KKUUH-RN7Q4GW6.js",
 "/office/chunk-QOTC7AXF.js",
 "/office/chunk-QZNAV3QJ.js",
 "/office/chunk-SKUX4ZOV.js",
 "/office/chunk-UJ5GGQIX.js",
 "/office/chunk-V5M2WCJP.js",
 "/office/chunk-VDCPQIXL-UPBTCJVS.js",
 "/office/chunk-XBK2EUVS.js",
 "/office/chunk-Y5VE34T7.js",
 "/office/chunk-YBSE5VBO.js",
 "/office/deck.css",
 "/office/deck.js",
 "/office/en-blank.docx",
 "/office/en-blank.pptx",
 "/office/en-blank.xlsx",
 "/office/face/ui.mjs",
 "/office/generated/xlsx_wasm_lean_bg.wasm",
 "/office/media.css",
 "/office/media.html",
 "/office/media.js",
 "/office/office.css",
 "/office/office.html",
 "/office/office.js",
 "/office/slides.html",
 "/office/xlsxSessionWorker.mjs"
]))
const key=p=>p==='/editor.html'?'/editor':p
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(id)
 try{
   for(let i=0;i<files.length;i+=4){
    await Promise.all(files.slice(i,i+4).map(async name=>{
     const r=await fetch(name,{credentials:'omit',cache:'reload'})
     if(!r.ok||r.type!=='basic'||new URL(r.url).origin!==location.origin)throw Error('Program resource missing')
     await cache.put(name,r)
    }))
   }
 }catch(e){await caches.delete(id);throw e}
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('bareum-phone-')&&k!==id)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url),p=key(u.pathname)
 if(req.method!=='GET'||u.origin!==location.origin||!allowed.has(p)||req.headers.has('Range'))return
 if(p!=='/editor'&&u.search&&!/^\?(excel|word|ppt|pdf|paint|photo|capture)$/.test(u.search))return
 e.respondWith((async()=>{
   const bucket=await caches.open(id)
   try{
    const r=await fetch(req)
    if(r.status===200&&r.type==='basic'&&new URL(r.url).origin===location.origin&&!files.includes(p)){
      const copy=r.clone()
      try{await bucket.put(p,copy)}catch{}
    }
    return r
   }catch{
    const r=await bucket.match(p)
    if(!r)return Response.error()
    return r.redirected?new Response(r.body,{headers:r.headers,status:r.status}):r
   }
 })())
})
