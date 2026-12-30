import {useState} from 'react'
import {projects} from '../data/site'
import {Head,Drawer,Row} from '../components/ui'
const F={All:null,'Company Originals':'original','Co-Productions':'coproduction',Commercials:'commercial'}
export default function Projects(){const [f,setF]=useState('All'),[s,setS]=useState(null)
 const own=projects.filter(p=>p.cat==='original'),n=t=>own.filter(p=>p.type===t).length,list=projects.filter(p=>!F[f]||p.cat===F[f])
 return <><Head title="Our films">{own.length} in-house titles from the Uneer slate.</Head>
  <div className="wrap grid grid-cols-2 md:grid-cols-5 gap-px py-8">{[['Features','Film'],['Shorts','Short'],['Music videos','Music video'],['Series','Series'],['Service shoots','Service']].map(([k,t])=><div key={k}><b className="font-display font-normal text-5xl text-tung">{n(t)}</b><p className="meta">{k}</p></div>)}</div>
  <div className="wrap flex flex-wrap gap-2 pb-8">{Object.keys(F).map(k=><button key={k} aria-pressed={f===k} onClick={()=>setF(k)} className={'btn '+(f===k?'border-tung text-tung':'')}>{k}</button>)}</div>
  <ul className="wrap grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10">{list.map(p=><li key={p.id}><button className="text-left w-full group" onClick={()=>setS(p)}><div className="overflow-hidden aspect-[4/3]"><img src={p.img} alt="" loading="lazy" className="w-full h-full object-cover grayscale-[.4] group-hover:grayscale-0 group-focus-visible:grayscale-0 transition"/></div><h3 className="text-2xl mt-3">{p.title}</h3><p className="meta">{p.type}{p.status&&', '+p.status}</p></button></li>)}{!list.length&&<li className="text-mute">No titles here yet. Talk to us about making the first one.</li>}</ul>
  <Drawer open={!!s} onClose={()=>setS(null)}>{s&&<><img src={s.img} alt={s.title+' poster'} className="w-full mb-5"/><h2 className="text-4xl mb-4">{s.title}</h2><dl>{[['Logline',s.logline],['Director',s.director],['Format',s.format],['Runtime',s.runtime],['Status',s.status]].map(([k,v])=><Row key={k} k={k} v={v}/>)}</dl>{s.trailer?<a className="btn mt-6" href={s.trailer}>Watch trailer</a>:<p className="meta mt-6">Trailer or screener will appear here.</p>}</>}</Drawer></>}
