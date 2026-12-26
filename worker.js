// Only this game's build is cached. Save files and pictures are not sent anywhere.
const prefix='gzus-3d-v1-',version='b8ae572e1d61',name=prefix+version,files=["index.html","manifest.webmanifest","mark192.png","mark512.png","worker.js",".nojekyll","assets/packPreview-5b292e6d8385.bin","assets/bookPreview-daa91e896dbf.bin","assets/phonePreview-7d737699cc62.bin","assets/talkPreview-1dccca7b7f75.bin","assets/sunPreview-ceb0fd036b53.bin","assets/walkPreview-e4d99e2850ee.bin","assets/bobPreview-95a190d62a66.bin","assets/runPreview-98947b1c1843.bin","assets/pacePreview-85ff741f1802.bin","assets/starter-7c7e42da5665.bin","assets/seal-f0a6b16b7a46.jpg","assets/bgm-199820398e38.mp3","assets/pack-e42026a341b2.bin","assets/jade-742beb50dfc7.bin","assets/book-a4e1c63bfb77.bin","assets/phone-7151cc09f7b7.bin","assets/talk-6303e458fa36.bin","assets/sun-cea782a7591b.bin","assets/walk-309d820fb03a.bin","assets/bob-b3996b156a13.bin","assets/run-c139e67c8d31.bin","assets/pace-0e07cd15ca4f.bin","assets/clothes-df07691e4536.bin","assets/visages-0390a676de3d.bin","assets/hightextiles-9b9762777578.bin","assets/icon_bob-9ce076183e4f.webp","assets/icon_book-a98e398cb86b.webp","assets/icon_jade-62f27c0f798f.webp","assets/icon_pace-007eb4217d89.webp","assets/icon_pack-9e38077be6b3.webp","assets/icon_phone-13ad923f59b3.webp","assets/icon_run-575700bc9ddc.webp","assets/icon_sun-6b5dd8ebb1c3.webp","assets/icon_talk-987d02d603fa.webp","assets/icon_walk-ebe953710522.webp","assets/plan-0ec38f762340.webp","assets/shot1-bc2568492de7.webp","assets/shot12-4688a58fca02.webp","assets/shot14-ed453fd87072.webp","assets/shot16-619e3085bb99.webp","assets/shot17-b6af093e3d71.webp","assets/shot18-46a2dec53bcc.webp","assets/shot19-ea4a95db460a.webp","assets/shot20-ad36ef25bf76.webp","assets/shot20Max-cb37d04a7b60.webp","assets/shot4-5aba3f038baf.webp","assets/shot5-400be0b1cbc0.webp","assets/shot6-a51c8afdd5ec.webp","assets/shot7-6e8024b5780b.webp","assets/shot8-3348ccea19d5.webp","assets/shot9-7855c6b361f3.webp","assets/jadePreview-39eac62375eb.bin","credits.txt"]
const absolute=k=>new URL(k,self.registration.scope).href
const allow=new Set(files.map(absolute)),sizes=new Map(Object.entries({"assets/packPreview-5b292e6d8385.bin":539847,"assets/bookPreview-daa91e896dbf.bin":355210,"assets/phonePreview-7d737699cc62.bin":329560,"assets/talkPreview-1dccca7b7f75.bin":304556,"assets/sunPreview-ceb0fd036b53.bin":311879,"assets/walkPreview-e4d99e2850ee.bin":315197,"assets/bobPreview-95a190d62a66.bin":324292,"assets/runPreview-98947b1c1843.bin":337652,"assets/pacePreview-85ff741f1802.bin":343146,"assets/starter-7c7e42da5665.bin":93198,"assets/seal-f0a6b16b7a46.jpg":261870,"assets/bgm-199820398e38.mp3":1554044,"assets/pack-e42026a341b2.bin":1555091,"assets/jade-742beb50dfc7.bin":1499792,"assets/book-a4e1c63bfb77.bin":1628365,"assets/phone-7151cc09f7b7.bin":817991,"assets/talk-6303e458fa36.bin":790820,"assets/sun-cea782a7591b.bin":766808,"assets/walk-309d820fb03a.bin":723326,"assets/bob-b3996b156a13.bin":752969,"assets/run-c139e67c8d31.bin":904623,"assets/pace-0e07cd15ca4f.bin":826502,"assets/clothes-df07691e4536.bin":664970,"assets/visages-0390a676de3d.bin":936864,"assets/hightextiles-9b9762777578.bin":3239794,"assets/icon_bob-9ce076183e4f.webp":7526,"assets/icon_book-a98e398cb86b.webp":8570,"assets/icon_jade-62f27c0f798f.webp":8464,"assets/icon_pace-007eb4217d89.webp":8060,"assets/icon_pack-9e38077be6b3.webp":8340,"assets/icon_phone-13ad923f59b3.webp":8948,"assets/icon_run-575700bc9ddc.webp":7306,"assets/icon_sun-6b5dd8ebb1c3.webp":8086,"assets/icon_talk-987d02d603fa.webp":4902,"assets/icon_walk-ebe953710522.webp":7084,"assets/plan-0ec38f762340.webp":246940,"assets/shot1-bc2568492de7.webp":66718,"assets/shot12-4688a58fca02.webp":56210,"assets/shot14-ed453fd87072.webp":56580,"assets/shot16-619e3085bb99.webp":38180,"assets/shot17-b6af093e3d71.webp":48846,"assets/shot18-46a2dec53bcc.webp":39844,"assets/shot19-ea4a95db460a.webp":72264,"assets/shot20-ad36ef25bf76.webp":43524,"assets/shot20Max-cb37d04a7b60.webp":237266,"assets/shot4-5aba3f038baf.webp":108464,"assets/shot5-400be0b1cbc0.webp":45926,"assets/shot6-a51c8afdd5ec.webp":65850,"assets/shot7-6e8024b5780b.webp":44490,"assets/shot8-3348ccea19d5.webp":39160,"assets/shot9-7855c6b361f3.webp":56774,"assets/jadePreview-39eac62375eb.bin":513472}).map(([p,size])=>[absolute(p),size]))
async function verified(response){
    if(!response||response.status!==200||!response.headers.get('content-type')?.includes('text/html'))return false
    const bytes=await response.clone().arrayBuffer()
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
    return Array.from(hash.slice(0,6),v=>v.toString(16).padStart(2,'0')).join('')===version
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
    const cache=await caches.open(name)
    const entry=absolute('index.html')
    let res
    // Reuse the bytes of the navigation. An empty cache, a page restored
    // from an earlier version or an unsupported cache mode takes the normal
    // verified network path. Never intercept or store unrelated requests.
    try{
        const own=[absolute('./'),entry,absolute('ready.html')]
        const pages=await self.clients.matchAll({type:'window',includeUncontrolled:true})
        const attempts=new Set(pages.map(p=>p.url.split('#')[0]).filter(u=>own.includes(u.split('?')[0])))
        attempts.add(absolute('./?v=13'))
        for(const url of attempts){
            const previous=await fetch(url,{cache:'only-if-cached',mode:'same-origin',credentials:'same-origin'})
            if(await verified(previous)){res=previous;break}
        }
    }catch{}
    if(!res){
        res=await fetch(entry+'?build='+version)
        if(!await verified(res))throw Error('stale index')
    }
    await cache.put(entry,res)
    await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
    const cache=await caches.open(name)
    for(const prior of await caches.keys())if(prior.startsWith(prefix)&&prior!==name){
        const old=await caches.open(prior)
        for(const r of await old.keys()){
            if(allow.has(r.url)&&r.url.includes('/assets/')&&!await cache.match(r)){
                const data=await old.match(r)
                if(data)await cache.put(r,data)
            }
        }
        await caches.delete(prior)
    }
    await self.clients.claim()
})()))
async function putChecked(cache,key,response){
    if(response.status!==200)throw Error('not received')
    if(!sizes.has(key))return cache.put(key,response)
    const b=await response.blob()
    if(b.size!==sizes.get(key))throw Error('incomplete file')
    return cache.put(key,new Response(b,{headers:{'Content-Type':response.headers.get('Content-Type')||'application/octet-stream'}}))
}
self.addEventListener('message',event=>{
    const {data}=event
    if(data?.type==='activateGame'){event.waitUntil(self.skipWaiting());return}
    if(data?.type==='opening'){
        const url=absolute(data.file)
        if(sizes.has(url)&&url.includes('/starter-')&&data.blob instanceof Blob&&data.blob.size===sizes.get(url)){
            event.waitUntil((async()=>{
                const cache=await caches.open(name)
                if(!await cache.match(url))await putChecked(cache,url,new Response(data.blob))
                const cover=files.find(k=>k.startsWith('assets/shot20-'))
                if(cover&&!await cache.match(absolute(cover)))await putChecked(cache,absolute(cover),await fetch(absolute(cover),{cache:'force-cache'}))
            })().catch(()=>{}))
        }
        return
    }
    if(data?.type!=='saveAll'||!event.ports[0])return
    event.waitUntil((async()=>{
        const queue=[...allow].filter(u=>!u.endsWith('/.nojekyll')&&!u.endsWith('/worker.js'))
        const store=await caches.open(name)
        const port=event.ports[0]
        let done=0,pos=0,stopped=false
        const report=()=>{if(!stopped)port.postMessage({count:done,total:queue.length})}
        const heartbeat=setInterval(report,16000)
        async function run(){
            while(pos<queue.length&&!stopped){
                const link=queue[pos++]
                if(!await store.match(link)){
                    const res=await fetch(link,{cache:'force-cache'})
                    await putChecked(store,link,res)
                }
                done++;report()
            }
        }
        try{await Promise.all([run(),run()])}
        catch{stopped=true;port.postMessage({failed:true})}
        finally{clearInterval(heartbeat)}
    })())
})
self.addEventListener('fetch',event=>{
    if(event.request.method!=='GET')return
    const url=new URL(event.request.url)
    if(url.origin!==self.location.origin)return
    url.search='';url.hash=''
    const entry=(url.href===absolute('./')||url.href===absolute('index.html')||url.href===absolute('ready.html'))&&event.request.mode==='navigate'
    if(!entry&&(!allow.has(url.href)||event.request.headers.has('range')))return
    let resolve
    event.waitUntil(new Promise(done=>resolve=done))
    event.respondWith((async()=>{
        let save
        try{
            const store=await caches.open(name).catch(()=>null)
            if(!store)return fetch(event.request)
            if(entry){
                // Returning players may have a captive or completely stalled connection.
                // A fresh build query still tries the network before using the verified copy.
                const cached=await store.match(absolute('index.html')).catch(()=>null)
                // Prefer this release while the browser checks for worker updates.
                const asked=Number(new URL(event.request.url).searchParams.get('v'))
                if(cached&&asked>=10&&asked<=13)return cached
                const controller=new AbortController()
                const timer=cached&&setTimeout(()=>controller.abort(),4300)
                try{
                    const res=await fetch(event.request,{cache:'no-cache',signal:controller.signal})
                    if(res.ok&&res.headers.get('content-type')?.includes('text/html'))return res
                }catch{}finally{clearTimeout(timer)}
                return cached||Response.error()
            }
            if(event.request.cache!=='reload'){
                const hit=await store.match(url.href).catch(()=>null)
                if(hit)return hit
            }
            const res=await fetch(event.request)
            if(res.status===200)save=putChecked(store,url.href,res.clone()).catch(()=>{})
            return res
        }finally{resolve(save)}
    })())
})
