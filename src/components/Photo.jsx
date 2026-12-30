import {useEffect,useState} from 'react'
const cache={}
const load=w=>cache[w]??=fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+w).then(r=>r.json()).then(j=>{const o=j.originalimage,t=j.thumbnail
 return{src:o.width>1920?t.source.replace(/\/\d+px-/,'/1920px-'):o.source,full:o.source,page:j.content_urls.desktop.page}}).catch(()=>{delete cache[w];return null})
export function usePhoto(l){const [p,set]=useState(null)
 useEffect(()=>{let on=true;set(l.photo?{src:l.photo}:null);if(!l.photo)load(l.wiki).then(x=>on&&set(x));return()=>{on=false}},[l.wiki,l.photo]);return p}
export default function Photo({l,className=''}){const p=usePhoto(l)
 return <div className={'bg-card overflow-hidden '+className}>{p&&<img src={p.src} alt={l.name} loading="lazy" onError={e=>{if(p.full&&e.currentTarget.src!==p.full)e.currentTarget.src=p.full}} className="w-full h-full object-cover transition duration-[1200ms] group-hover:scale-110"/>}</div>}
