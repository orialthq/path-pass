// Cache only this public handbook and its two shared icons.
const prefix='pathpass-coex-guide-'
const version=prefix+'v1.1'
const assets=['./','./index.html','./guide.css','./guide.js','../book/logo.png','../book/favicon.png']
  .map(path=>new URL(path,self.location.href).href)
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(version)
    await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET')return
  const url=new URL(req.url)
  url.hash=''
  url.search=''
  if(!assets.includes(url.href))return
  event.respondWith((async()=>{
    const cache=await caches.open(version)
    try{
      const response=await fetch(req)
      if(response.ok)return response
      return await cache.match(url.href)||response
    }catch{
      return await cache.match(url.href)||Response.error()
    }
  })())
})
