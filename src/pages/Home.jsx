import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {projects,SHOWREEL} from '../data/site'
import {pic,shots} from '../data/media'
import Reel from '../components/Reel'
import {About,Films,Support,Places,Spotlight,Desk} from '../components/Sections'
function Ring(){const r=useRef(),items=projects.slice(0,10)
 useEffect(()=>{let a=0,x=0;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  const place=()=>r.current.style.transform=`translateZ(calc(-1 * clamp(260px,36vw,470px))) rotateY(${a+x}deg)`
  const move=e=>x=(e.clientX/innerWidth-.5)*40,tick=(t,d)=>{a-=d*.006;place()};place()
  if(calm)return;addEventListener('pointermove',move);gsap.ticker.add(tick);return()=>{removeEventListener('pointermove',move);gsap.ticker.remove(tick)}},[])
 return <div className="stage" aria-hidden><div className="ring" ref={r}>{items.map((p,i)=><img key={p.id} src={p.img} alt="" style={{transform:`rotateY(${i*36}deg) translateZ(clamp(260px,36vw,470px))`}}/>)}</div></div>}
export default function Home(){const root=useRef(),[muted,setM]=useState(true),[leader]=useState(()=>!sessionStorage.getItem('seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 useEffect(()=>{sessionStorage.setItem('seen','1')},[])
 useLayoutEffect(()=>{const mm=gsap.matchMedia(root.current)
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.from('.word',{yPercent:110,stagger:.09,duration:1.2,ease:'power4.out',delay:leader?2.1:.5})
   gsap.fromTo('.lit',{opacity:.12},{opacity:1,stagger:.1,scrollTrigger:{trigger:'.say',start:'top 80%',end:'bottom 45%',scrub:true}})
   gsap.utils.toArray('.card').forEach((c,i,a)=>a[i+1]&&gsap.to(c.firstChild,{scale:.9,opacity:.35,ease:'none',scrollTrigger:{trigger:a[i+1],start:'top bottom',end:'top 20%',scrub:true}}))
   gsap.utils.toArray('.scene').forEach(e=>gsap.fromTo(e,{clipPath:'inset(14% 12% 14% 12%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:e,start:'top bottom',end:'top 20%',scrub:true}}))
  })
  const f=requestAnimationFrame(()=>{ScrollTrigger.sort();ScrollTrigger.refresh()})
  return()=>{cancelAnimationFrame(f);mm.revert()}},[])
 return <div ref={root}>{leader&&<div className="leader" aria-hidden><i/><span/></div>}
  <section className="relative h-[100svh] min-h-[600px] overflow-hidden bg-black">
   {SHOWREEL?<video className="absolute inset-0 w-full h-full object-cover" src={SHOWREEL} autoPlay loop playsInline muted={muted}/>:shots.slice(0,3).map((id,i)=><img key={id} src={pic(id)} alt="" className="slide" style={{animationDelay:i*6+'s'}}/>)}
   <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/20"/><Reel/>
   <div className="absolute inset-x-0 bottom-0 wrap pb-12"><h1 className="text-[13vw] md:text-[7.5vw] max-w-[11ch]">{'Stories born in the dark'.split(' ').map((w,i)=><span key={i} className="inline-block overflow-hidden align-top pb-2 mr-[.22em]"><span className="word inline-block">{w}</span></span>)}</h1>
    {SHOWREEL&&<button className="btn mt-4" onClick={()=>setM(!muted)}>{muted?'Unmute':'Mute'}</button>}</div></section>
  <About/><section className="py-10 overflow-hidden"><Ring/></section><Films/><Support/><Places/><Spotlight/><Desk/></div>}
