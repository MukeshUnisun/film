import {Link} from 'react-router-dom'
import {contact as c} from '../data/site'
const pages=[['Home',''],['Projects','projects'],['Team','team'],['Locations','locations'],['Services','services'],['Contact','contact']]
const H=({children})=><h2 className="text-2xl mb-5 pb-3 border-b border-line">{children}</h2>
export default function Footer({onTop}){
 return <footer className="relative overflow-hidden bg-black pb-[env(safe-area-inset-bottom)]">
  <div className="holes"/>
  <div className="wrap py-16 md:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-line">
   <p className="font-display text-5xl md:text-7xl leading-[1.05] max-w-3xl">Your next story starts with one call.</p>
   <div className="flex flex-col sm:flex-row gap-3 shrink-0"><a href={c.wa} target="_blank" rel="noreferrer" className="btn text-center !py-4 bg-tung text-bg border-tung hover:brightness-110">Chat on WhatsApp</a><Link to="/contact" className="btn text-center !py-4">Send your brief</Link></div></div>
  <div className="wrap py-14 grid grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1.2fr_1.2fr] gap-x-8 gap-y-12">
   <div className="col-span-2 lg:col-span-1 text-center lg:text-left"><img src="/m/logo.webp" alt="Uneer Private Limited, Film and Production" className="w-64 mx-auto lg:mx-0 lg:-ml-6 [mask-image:radial-gradient(closest-side,#000_62%,transparent)]"/><p className="text-mute text-sm max-w-xs mx-auto lg:mx-0">Film and production house from Dholpur, making stories for every screen.</p></div>
   <nav aria-label="Footer" className="col-span-2 lg:col-span-1"><H>Explore</H><ul className="grid grid-cols-2 lg:grid-cols-1">{pages.map(([n,p])=><li key={n}><Link to={'/'+p} className="group inline-flex items-center gap-0 py-2.5 lg:py-1.5 text-mute hover:text-ink transition-colors"><i className="h-px w-0 bg-tung transition-all duration-500 group-hover:w-5 group-hover:mr-3"/>{n}</Link></li>)}</ul></nav>
   <div className="col-span-2 sm:col-span-1"><H>Production desk</H>{c.phones.map(p=><a key={p} href={'tel:'+p.replace(/ /g,'')} className="block font-display text-2xl md:text-3xl py-1.5 hover:text-tung transition-colors">{p}</a>)}<a href={'mailto:'+c.email} className="block break-all text-sm py-3 text-mute hover:text-tung">{c.email}</a></div>
   <div className="col-span-2 sm:col-span-1"><H>Office</H><p className="text-mute leading-relaxed mb-5 max-w-xs">{c.address}</p><a className="btn" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.address)}>Get directions</a></div></div>
  <div className="reel select-none" aria-hidden><div className="holes"/><div className="grid grid-cols-5 gap-1 md:gap-3 px-1 md:px-3 py-2 md:py-3">{[['U','kirdaar'],['N','premi'],['E','disturbed'],['E','maang'],['R','chipkali']].map(([l,img],i)=><div key={i} className="cell" style={{'--d':i*1.2+'s'}}><img src={`/m/${img}.webp`} alt="" loading="lazy"/><span className="font-display">{l}</span></div>)}</div><div className="holes"/></div>
  <div className="wrap py-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-sm text-mute border-t border-line"><p>© {new Date().getFullYear()} Uneer Private Limited</p><button className="btn w-full sm:w-auto" onClick={onTop}>Back to top</button></div>
 </footer>}
