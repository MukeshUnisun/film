import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {projects,services,stills,contact as c} from '../data/site'
import {Form} from '../pages/Contact'
const H=({children})=><h2 data-r className="text-4xl md:text-6xl">{children}</h2>
import {pic,shots} from '../data/media'
export function About(){return <section className="wrap py-40"><p className="say font-display text-4xl md:text-7xl leading-[1.15] max-w-6xl">{'From the lanes of Dholpur we make horror that lingers, thrillers that bite and love songs that stay with you.'.split(' ').map((w,i)=><span key={i} className="lit">{w} </span>)}</p></section>}
export function Films(){const [stop,setStop]=useState(false)
 const row=hidden=><div className="flex gap-4 md:gap-8 pr-4 md:pr-8" aria-hidden={hidden} inert={hidden?'':undefined}>{projects.map(p=><Link to="/projects" key={p.id} className="group w-[78vw] md:w-[44vw] lg:w-[36vw] shrink-0"><div className="overflow-hidden aspect-video"><img src={p.img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-700"/></div><h3 className="text-2xl md:text-4xl mt-4">{p.title}</h3><p className="meta">{p.type}</p></Link>)}</div>
 return <section className="py-20 md:py-28 bg-black overflow-hidden"><div className="wrap mb-8 flex justify-between items-end gap-4"><H>From our slate</H><button className="btn" aria-pressed={stop} onClick={()=>setStop(!stop)}>{stop?'Play':'Pause'}</button></div>
 <div className="holes"/><div className="py-6 overflow-hidden motion-reduce:overflow-x-auto"><div className="marquee flex w-max" style={stop?{animationPlayState:'paused'}:undefined}>{row(false)}{row(true)}</div></div><div className="holes"/></section>}
export function Support(){return <section className="wrap py-32"><H>Script to screen</H><ol className="mt-14">{services.map(([t,d],i)=><li key={t} className="card sticky mb-[8vh]" style={{top:76+i*8}}><div className="grid md:grid-cols-2 min-h-[64vh] bg-card border border-line shadow-[0_-20px_60px_#000a] origin-top">
 <div className="p-5 md:p-14 flex flex-col justify-between gap-4 md:gap-8"><h3 className="text-3xl md:text-6xl">{t}</h3><ul>{d.map(x=><li key={x} className="border-t border-line py-2 md:py-4 text-sm md:text-lg">{x}</li>)}</ul><Link to="/services" className="text-tung">See this stage</Link></div>
 <img src={pic(shots[i+3],1000)} alt="" loading="lazy" className="w-full h-40 md:h-full object-cover order-first md:order-none md:absolute md:right-0 md:top-0 md:w-1/2"/></div></li>)}</ol></section>}
const C='https://commons.wikimedia.org/wiki/Special:FilePath/', U=id=>`https://unsplash.com/photos/${id}/download?force=true&w=1920`
const spots=[
 ['City Palace from the lake',C+'Lake_view_of_City_Palace_(Udaipur),_Rajasthan,_India_-2.jpg?width=1920','ghats','Honzasoukup, Wikimedia Commons'],
 ['Lake Pichola',U('Nbxgkrfq_WQ'),'aerial','Unsplash'],
 ['City Palace',U('ZArhAxOL1QM'),'palace','Jinish Shah, Unsplash'],
 ['Jagmandir chhatri',U('adm8BTKBkTc'),'terrace','Unsplash'],
 ['Old city',C+'Panoroma_of_Old_City_od_Udaipur.jpg?width=1920','city','Wikimedia Commons']]
export function Places(){const [a,setA]=useState(0),[hold,setHold]=useState(false)
 useEffect(()=>{if(hold||matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches)return;const t=setInterval(()=>setA(x=>(x+1)%spots.length),4000);return()=>clearInterval(t)},[hold])
 return <section className="py-20 md:py-28"><div className="wrap flex flex-wrap justify-between items-end gap-4 mb-10"><H>Shoot in Udaipur</H><Link to="/locations" className="btn">View locations</Link></div>
 <ul className="wrap flex gap-3 overflow-x-auto snap-x snap-mandatory md:overflow-hidden md:h-[72vh]" data-lenis-prevent-touch onPointerEnter={()=>setHold(true)} onPointerLeave={()=>setHold(false)}>{spots.map(([n,src,local,by],i)=><li key={n} className={'relative snap-center shrink-0 w-[82vw] h-[65svh] md:w-auto md:h-full md:shrink md:basis-0 md:min-w-0 overflow-hidden transition-[flex-grow] duration-1000 '+(a===i?'md:grow-[6]':'md:grow')}>
  <button className="absolute inset-0 w-full h-full" onClick={()=>setA(i)} onFocus={()=>{setA(i);setHold(true)}} onMouseEnter={()=>setA(i)} aria-label={n}><img src={src} alt="" loading="lazy" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=`/m/${local}.webp`}} className={'w-full h-full object-cover transition duration-1000 '+(a===i?'scale-105':'md:grayscale md:brightness-50')}/></button>
  <div className={'absolute inset-x-0 bottom-0 p-5 md:p-8 bg-gradient-to-t from-black pointer-events-none transition-opacity duration-700 '+(a===i?'':'md:opacity-0')}><h3 className="text-3xl md:text-5xl">{n}</h3><p className="text-xs text-mute mt-2">Photo: {by}</p></div></li>)}</ul></section>}
export function Spotlight(){const p=projects[0]
 return <section className="scene relative md:min-h-screen grid items-end overflow-hidden"><img data-p src={p.img} alt={p.title+' poster'} className="w-full md:absolute md:inset-0 md:h-full md:object-cover"/><div className="hidden md:block absolute inset-0 bg-gradient-to-t from-bg via-bg/30"/><div className="relative wrap w-full py-16"><H>{p.title}</H><p className="my-5">A thriller written and directed by {p.director}.</p><Link to="/projects" className="btn bg-black/50">See our films</Link></div></section>}
export function Desk(){return <section className="wrap py-20"><div className="grid md:grid-cols-2 gap-12 border border-line bg-card p-6 md:p-12"><div><H>Planning a shoot?</H><p className="text-mute mt-5 mb-8">Share your script, schedule or location brief.</p>{c.phones.map(p=><a key={p} href={'tel:'+p.replace(/ /g,'')} className="block text-2xl">{p}</a>)}<a href={'mailto:'+c.email} className="block break-all mt-4">{c.email}</a><p className="text-mute mt-4">{c.address}</p></div><Form/></div></section>}
