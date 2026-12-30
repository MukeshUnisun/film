import {useLocation} from 'react-router-dom'
import {pic,shots} from '../data/media'
import {useEffect,useRef} from 'react'
export function Head({title,children}){const i=['/projects','/team','/locations','/services','/contact'].indexOf(useLocation().pathname)
 return <header className="relative h-[70svh] min-h-[440px] overflow-hidden flex items-end border-b border-line"><div className="absolute inset-0 overflow-hidden"><img data-p src={pic(shots[Math.max(i,0)])} alt="" className="w-full h-full object-cover"/></div><div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-black/40"/><div className="relative wrap w-full pb-12"><h1 data-r className="text-6xl md:text-9xl">{title}</h1><p className="max-w-md mt-4">{children}</p></div></header>}
export function Drawer({open,onClose,children,wide}){const r=useRef()
 useEffect(()=>{open?r.current.showModal():r.current.close()},[open])
 return <dialog ref={r} onClose={onClose} data-lenis-prevent style={wide?{maxWidth:760}:undefined} aria-label="Details">{open&&<><button autoFocus className="btn mb-6" onClick={onClose}>Close</button>{children}</>}</dialog>}
export const Row=({k,v})=><div className="flex justify-between gap-6 border-b border-line py-3"><dt className="meta">{k}</dt><dd className="text-right text-sm">{v||'To be added'}</dd></div>
