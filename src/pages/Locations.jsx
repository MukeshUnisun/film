import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {locations,regions,types} from '../data/locations'
import Photo,{usePhoto} from '../components/Photo'
import Reels from '../components/Reels'
import {Drawer,Row} from '../components/ui'
const heroes=['Chambal ravines, wide view','Red sandstone palace, Dholpur','Chambal river and cliffs','Circular stepwell, Dholpur'].map(n=>locations.find(l=>l.name===n))
function Credit({l}){const p=usePhoto(l);if(!p?.full)return null
 const file=p.full.split('/').pop()
 return <a className="text-xs text-mute underline" target="_blank" rel="noreferrer" href={'https://commons.wikimedia.org/wiki/File:'+file}>Photo credit and licence</a>}
function Chips({items,value,set,count}){return <div className="flex gap-2 overflow-x-auto py-1.5">{items.map(x=><button key={x} aria-pressed={value===x} onClick={()=>set(value===x?items[0]:x)} className={'shrink-0 px-4 py-2 text-sm border transition-colors '+(value===x?'bg-tung border-tung text-bg':'border-line hover:border-tung')}>{x} <span className="opacity-60 ml-1">{count(x)}</span></button>)}</div>}
export default function Locations(){const [r,setR]=useState('All'),[t,setT]=useState('All landscapes'),[s,setS]=useState(null),[h,setH]=useState(0)
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const i=setInterval(()=>setH(x=>(x+1)%heroes.length),5000);return()=>clearInterval(i)},[])
 const inR=(l,x)=>x==='All'||l.region===x,inT=(l,x)=>x==='All landscapes'||l.type===x
 const list=locations.filter(l=>inR(l,r)&&inT(l,t))
 const span=i=>['lg:col-span-8','lg:col-span-4','lg:col-span-4','lg:col-span-4','lg:col-span-4','lg:col-span-6','lg:col-span-6'][i%7]
 return <><header className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black">{heroes.map((l,i)=><div key={l.name} className={'absolute inset-0 transition-all duration-[1800ms] '+(h===i?'opacity-100 scale-105':'opacity-0 scale-100')}><Photo l={l} className="w-full h-full"/></div>)}
  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-black/60"/><div className="absolute inset-x-0 bottom-0 wrap pb-10"><h1 data-r className="text-[14vw] md:text-[8vw] max-w-[10ch]">Where we shoot</h1>
  <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 mt-6"><p className="max-w-md">From Dholpur and the Chambal ravines to palaces, mountains and coastlines.</p><p className="font-display text-2xl text-tung">{heroes[h].name}</p></div></div></header>
 <div className="sticky top-[64px] md:top-[68px] z-30 bg-bg/95 backdrop-blur border-y border-line py-2"><div className="wrap"><Chips items={regions} value={r} set={setR} count={x=>locations.filter(l=>inR(l,x)&&inT(l,t)).length}/><Chips items={['All landscapes',...types]} value={t} set={setT} count={x=>locations.filter(l=>inR(l,r)&&inT(l,x)).length}/></div></div>
 <ul key={r+t} className="wrap grid sm:grid-cols-2 lg:grid-cols-12 gap-3 py-10">{list.map((l,i)=><li key={l.name} className={'rise '+span(i)} style={{animationDelay:(i%6)*80+'ms'}}><button onClick={()=>setS(l)} className="group relative block w-full h-[360px] md:h-[460px] overflow-hidden text-left"><Photo l={l} className="absolute inset-0"/><span className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"/><span className="absolute inset-x-0 bottom-0 p-5 md:p-7"><span className="block text-sm text-tung">{l.type}</span><span className="block font-display text-3xl md:text-4xl mt-1">{l.name}</span></span></button></li>)}</ul>
 {!list.length&&<div className="wrap py-16 text-center"><h2 className="text-3xl mb-5">No location matches both filters yet.</h2><button className="btn" onClick={()=>{setR('All');setT('All landscapes')}}>Show all locations</button></div>}
 <Reels/>
 <section className="wrap py-20 text-center"><h2 data-r className="text-4xl md:text-6xl mb-8">Looking for somewhere else?</h2><Link to="/contact" className="btn border-tung">Send us your location brief</Link></section>
 <Drawer wide open={!!s} onClose={()=>setS(null)}>{s&&<><Photo l={s} className="aspect-video"/><Credit l={s}/><h2 className="text-4xl md:text-5xl mt-6 mb-5">{s.name}</h2><dl><Row k="Region" v={s.region}/><Row k="Landscape" v={s.type}/><Row k="Golden hour" v={s.light}/><Row k="GPS" v={s.area?'Approximate area: '+s.area:s.lat+'° N, '+s.lon+'° E'}/><Row k="Studio / stage" v="Scout on request"/><Row k="Permit lead time" v="Confirmed per production"/></dl>
  <iframe title={'Map of '+s.name} loading="lazy" className="w-full h-64 mt-6 border border-line" src={`https://maps.google.com/maps?q=${s.lat},${s.lon}&z=12&output=embed`}/><Link to="/contact" className="btn bg-tung text-bg mt-6">Enquire about this location</Link></>}</Drawer></>}
