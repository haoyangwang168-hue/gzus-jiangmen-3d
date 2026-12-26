// Network first for the entry, cache first for content-addressed assets. Never collect play data.
const prefix='gzus-3d-v1-',name=prefix+'bb51524bc689',files=["index.html","manifest.webmanifest","mark192.png","mark512.png","worker.js",".nojekyll","assets/packPreview-f4a34006d46d.bin","assets/bookPreview-28f4a05e49dc.bin","assets/phonePreview-a94ec077a4d7.bin","assets/talkPreview-81816dde4dd0.bin","assets/sunPreview-53e4ec493b31.bin","assets/walkPreview-b95cf3ee660f.bin","assets/bobPreview-d2564d87dccf.bin","assets/runPreview-56190643c3d1.bin","assets/pacePreview-aaa17c627347.bin","assets/starter-e7b30b8b08f1.bin","assets/tile0-fbaed2af0cb1.bin","assets/tile1-6ac03e2637ba.bin","assets/tile2-e5c56753a4c2.bin","assets/tile3-6380a298bd69.bin","assets/paths-4b51e1d9d2c7.bin","assets/seal-f0a6b16b7a46.jpg","assets/bgm-199820398e38.mp3","assets/pack-e42026a341b2.bin","assets/packHair-5ba2213a8cd9.bin","assets/jade-742beb50dfc7.bin","assets/jadeHair-312891c29ca0.bin","assets/book-a4e1c63bfb77.bin","assets/bookHair-16753e4c9896.bin","assets/phone-7151cc09f7b7.bin","assets/phoneHair-6f0354df128e.bin","assets/talk-6303e458fa36.bin","assets/talkHair-1cb724ce9ede.bin","assets/sun-cea782a7591b.bin","assets/sunHair-79a76168940a.bin","assets/walk-309d820fb03a.bin","assets/walkHair-8f9ced7a85c7.bin","assets/bob-b3996b156a13.bin","assets/bobHair-c1af788df2ee.bin","assets/run-c139e67c8d31.bin","assets/runHair-2d4a1a339fb1.bin","assets/pace-0e07cd15ca4f.bin","assets/paceHair-bd9f60bf3c68.bin","assets/clothes-df07691e4536.bin","assets/surface-d601bc64c1bc.bin","assets/visages-0390a676de3d.bin","assets/hightextiles-9b9762777578.bin","assets/highstone-5e396ca08a43.bin","assets/icon_bob-9ce076183e4f.webp","assets/icon_book-a98e398cb86b.webp","assets/icon_jade-62f27c0f798f.webp","assets/icon_pace-007eb4217d89.webp","assets/icon_pack-9e38077be6b3.webp","assets/icon_phone-13ad923f59b3.webp","assets/icon_run-575700bc9ddc.webp","assets/icon_sun-6b5dd8ebb1c3.webp","assets/icon_talk-987d02d603fa.webp","assets/icon_walk-ebe953710522.webp","assets/plan-0ec38f762340.webp","assets/shade-b0332a1c8263.webp","assets/shot1-bc2568492de7.webp","assets/shot12-4688a58fca02.webp","assets/shot14-ed453fd87072.webp","assets/shot16-619e3085bb99.webp","assets/shot17-b6af093e3d71.webp","assets/shot18-46a2dec53bcc.webp","assets/shot19-ea4a95db460a.webp","assets/shot20-ad36ef25bf76.webp","assets/shot20Max-cb37d04a7b60.webp","assets/shot4-5aba3f038baf.webp","assets/shot5-400be0b1cbc0.webp","assets/shot6-a51c8afdd5ec.webp","assets/shot7-6e8024b5780b.webp","assets/shot8-3348ccea19d5.webp","assets/shot9-7855c6b361f3.webp","credits.txt"]
const absolute=k=>new URL(k,self.registration.scope).href
const allow=new Set(files.map(absolute))
self.addEventListener('install',e=>e.waitUntil((async()=>{
    const cache=await caches.open(name)
    // Use the HTML already in the HTTP cache where possible; saveAll also rechecks it.
    const res=await fetch(absolute('./'),{cache:'force-cache'})
    if(res.ok)await cache.put(absolute('index.html'),res)
    await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
    const cache=await caches.open(name)
    for(let prior of await caches.keys())if(prior.startsWith(prefix)&&prior!==name){
        const old=await caches.open(prior)
        for(let r of await old.keys()){
            if(allow.has(r.url)&&r.url.includes('/assets/')&&!await cache.match(r)){
                const data=await old.match(r)
                if(data)await cache.put(r,data)
            }
        }
        await caches.delete(prior)
    }
    await self.clients.claim()
})()))
self.addEventListener('message',e=>{
    if(!['visited','saveAll'].includes(e.data?.type))return
    e.waitUntil((async()=>{
        const all=e.data.type==='saveAll'
        const queue=all?[...allow].filter(u=>!u.endsWith('/.nojekyll')&&!u.endsWith('/worker.js')):[...new Set(e.data.urls)].filter(u=>allow.has(u))
        const store=await caches.open(name)
        let done=0,pos=0,stopped=false
        async function run(){
            while(pos<queue.length&&!stopped){
                const link=queue[pos++]
                if(!await store.match(link)){
                    const res=await fetch(link,{cache:all?'default':'force-cache'})
                    if(res.status!==200)throw Error('incomplete')
                    await store.put(link,res)
                }
                done++
                if(all)e.ports[0].postMessage({count:done,total:queue.length})
            }
        }
        try{await Promise.all([run(),run()])}catch{stopped=true;if(all)e.ports[0].postMessage({failed:true})}
    })())
})
self.addEventListener('fetch',e=>{
    if(e.request.method!=='GET')return
    const url=new URL(e.request.url)
    if(url.origin!==self.location.origin)return
    url.search='';url.hash=''
    const entry=(url.href===absolute('./')||url.href===absolute('index.html'))&&e.request.mode==='navigate'
    if(!entry&&(!allow.has(url.href)||e.request.headers.has('range')))return
    e.respondWith((async()=>{
        const store=await caches.open(name)
        if(entry){
            try{
                const res=await fetch(e.request)
                if(res.ok)return res
            }catch{}
            return (await store.match(absolute('index.html')))||Response.error()
        }
        if(e.request.cache!=='reload'){
            const hit=await store.match(url.href)
            if(hit)return hit
        }
        const res=await fetch(e.request)
        if(res.ok&&res.status===200)store.put(url.href,res.clone()).catch(()=>{})
        return res
    })())
})
