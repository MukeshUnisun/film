import {useEffect,useRef} from 'react'
import * as T from 'three'
export default function Reel(){const box=useRef()
 useEffect(()=>{const el=box.current;let r;try{r=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return}
  r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement)
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,100);cam.position.z=11
  const metal=new T.MeshStandardMaterial({color:'#d8cbb4',metalness:.85,roughness:.32}),film=new T.MeshStandardMaterial({color:'#17110d',metalness:.6,roughness:.4})
  const sh=new T.Shape().absarc(0,0,2.3,0,Math.PI*2)
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;sh.holes.push(new T.Path().absarc(Math.cos(a)*1.35,Math.sin(a)*1.35,.6,0,Math.PI*2,true))}
  sh.holes.push(new T.Path().absarc(0,0,.22,0,Math.PI*2,true))
  const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelSize:.04,bevelThickness:.04,curveSegments:64}),reel=new T.Group()
  for(const z of [-.45,.37]){const m=new T.Mesh(g,metal);m.position.z=z;reel.add(m)}
  for(const [rad,mat,len] of [[1.95,film,.66],[.5,metal,1]]){const m=new T.Mesh(new T.CylinderGeometry(rad,rad,len,64,1,rad>1),mat);m.rotation.x=Math.PI/2;mat.side=T.DoubleSide;reel.add(m)}
  const rig=new T.Group();rig.add(reel);scene.add(rig,new T.AmbientLight('#fff',.5))
  for(const [c,i,x,y] of [['#D9822B',90,-4,2],['#fff4e0',60,4,4],['#D9822B',40,3,-4]]){const l=new T.PointLight(c,i);l.position.set(x,y,3);scene.add(l)}
  const n=900,p=new Float32Array(n*3);for(let i=0;i<n;i++){const d=Math.random()*12,s=(Math.random()-.5)*d*.45;p.set([4-d,s+d*.12,(Math.random()-.5)*d*.3],i*3)}
  const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(p,3))
  const dust=new T.Points(dg,new T.PointsMaterial({color:'#ffc47a',size:.035,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));scene.add(dust)
  let mx=0,my=0,id;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  const size=()=>{const w=el.clientWidth,h=el.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();const vh=22*Math.tan(T.MathUtils.degToRad(17.5)),vw=vh*w/h,wide=w>=768,k=Math.min(1,vw*(wide?.23:.3)/2.3);rig.position.set(vw*(wide?.23:.14),vh*(wide?.06:.17),0);rig.scale.setScalar(k);r.render(scene,cam)}
  const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
  const loop=t=>{id=requestAnimationFrame(loop);if(scrollY>innerHeight)return
   reel.rotation.z=-t*.00035-scrollY*.004;rig.rotation.y+=(mx*1.1-.45-rig.rotation.y)*.05;rig.rotation.x+=(my*.6-rig.rotation.x)*.05;dust.position.y=Math.sin(t*.0004)*.15;r.render(scene,cam)}
  addEventListener('resize',size);size();if(!calm){addEventListener('pointermove',move);id=requestAnimationFrame(loop)}
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('pointermove',move);r.dispose();r.domElement.remove()}},[])
 return <div ref={box} className="absolute inset-0" aria-hidden/>}
