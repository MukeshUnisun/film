import Journey from './pages/Journey'
import Footer from './components/Footer'
import {createRoot} from 'react-dom/client'
import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {BrowserRouter,Routes,Route,NavLink,Link,useLocation} from 'react-router-dom'
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';import 'lenis/dist/lenis.css';import './index.css'
import Home from './pages/Home';import Projects from './pages/Projects';import Team from './pages/Team';import Locations from './pages/Locations';import Services from './pages/Services';import Contact from './pages/Contact'
import {contact} from './data/site'
gsap.registerPlugin(ScrollTrigger)
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function App(){const [menu,setMenu]=useState(false);const {pathname}=useLocation(),sh=useRef(),lenis=useRef()
 useEffect(()=>setMenu(false),[useLocation().pathname])
 useEffect(()=>{if(still())return;const l=lenis.current=new Lenis(),t=s=>l.raf(s*1000);l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t);return()=>{gsap.ticker.remove(t);l.destroy()}},[])
 useLayoutEffect(()=>{lenis.current?lenis.current.scrollTo(0,{immediate:true}):scrollTo(0,0);if(still())return
  const c=gsap.context(()=>{
   gsap.fromTo(sh.current.children,{scaleY:1},{scaleY:0,duration:.8,ease:'power3.inOut'})
   gsap.utils.toArray('[data-r]').forEach(e=>gsap.from(e,{clipPath:'inset(0 0 100% 0)',yPercent:30,duration:1.1,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:e,start:'top 92%'}}))
   gsap.utils.toArray('[data-p]').forEach(e=>gsap.fromTo(e,{yPercent:-6,scale:1.14},{yPercent:6,scale:1.14,ease:'none',scrollTrigger:{trigger:e.parentNode,scrub:true}}))})
  return()=>c.revert()},[pathname])
 return <><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><div className="grain" aria-hidden/>
  <div ref={sh} aria-hidden className="fixed inset-0 z-50 pointer-events-none">{['top-0 origin-top','bottom-0 origin-bottom'].map(c=><div key={c} className={'absolute inset-x-0 h-1/2 bg-black scale-y-0 '+c}/>)}</div>
  <nav className="fixed top-0 inset-x-0 z-40 bg-bg/85 backdrop-blur border-b border-line"><div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3">
   <Link to="/" className="flex items-center gap-3 font-display tracking-[.3em]"><img src="/m/mark.webp" alt="" className="w-9 h-9"/>UNEER</Link>
   <button className="md:hidden btn !py-2" aria-expanded={menu} aria-controls="menu" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
   <div id="menu" className={(menu?'flex':'hidden')+' md:flex w-full md:w-auto flex-col md:flex-row md:gap-8 text-lg md:text-sm'}>{['projects','team','locations','services','contact'].map(n=><NavLink key={n} to={'/'+n} className={({isActive})=>'capitalize py-3 md:py-2 border-t md:border-0 border-line '+(isActive?'text-tung':'text-mute hover:text-ink')}>{n}</NavLink>)}</div><Link to="/contact" className="hidden lg:inline-block bg-tung text-bg px-5 py-2.5 text-sm">Plan your shoot</Link></div></nav>
  <main id="main" className="min-h-screen"><Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="/team" element={<Team/>}/><Route path="/locations" element={<Locations/>}/><Route path="/services" element={<Services/>}/><Route path="/journey" element={<Journey/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main>
  <Footer onTop={()=>lenis.current?lenis.current.scrollTo(0):scrollTo(0,0)}/></>}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
