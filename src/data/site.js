// Sab kuch yahin se badlein. null = "To be added" dikhega.
export const SHOWREEL = null // e.g. '/m/showreel.mp4'
export const contact = { email:'uneerprivatelimited@gmail.com', phones:['+91 72400 63266','+91 7976171415'], wa:'https://wa.me/917240063266',
 address:'Ondela Road, Durga Colony, Behind V Mart, Dholpur, Rajasthan, India 328001' }
// cat: original | coproduction | commercial    type: Film | Short | Series | Music video | Service
const p=(id,title,type,status,director=null,cat='original')=>({id,title,type,status,director,cat,img:`/m/${id}.webp`,logline:null,format:null,runtime:null,trailer:null})
export const projects=[
 p('kirdaar','Kirdaar','Film',null,'Raju Thapa'),p('premi','Hum Dono Do Premi','Film',null,'Raju Thapa'),p('disturbed','Disturbed','Film',null,'Raju Thapa'),
 p('casting','Casting Couch','Film',null,'Raju Thapa'),p('shadow','Shadow of the Streets','Film',null,'Raju Thapa'),p('maang','Maang Bhar De Meri','Film','Coming soon'),
 p('astitva','Astitva','Short',null,'Raju Thapa'),p('chipkali','Chipkali','Short','AI thriller'),p('uninvited','Uninvited','Film',null),p('prank','Bloody Prank','Film',null),
 p('dil','Dil Bachchon Sa Khush Hota Hai','Music video','Coming soon'),p('subah','Subah Ki Roshni Hai Tu','Music video','AI-generated song')]
export const team={Leadership:[],'Directing and DP':[{name:'Raju Thapa',role:'Writer, director',credits:projects.filter(x=>x.director).map(x=>x.title)}],
 Producers:[{name:'Jitesh Panchal',role:'Producer, music',credits:['Hum Dono Do Premi','Kirdaar']}],'Post-production':[]}
export const services=[
 ['Development',['Script reading and feedback','Treatment and pitch deck','Budget and schedule']],
 ['Line production',['Permits and location management','Crew and casting coordination','Daily production reports']],
 ['Camera and lighting',['Camera and lens packages','Lighting and grip','DIT and data backup']],
 ['Sound and VFX',['Sync sound, dubbing, mix','Music','Cleanup and compositing']],
 ['DI colour grading',['Look development','Final grade','Cinema and OTT masters']],
 ['EPK and delivery',['Posters and trailers','Behind-the-scenes kit','Festival and platform deliverables']]]
// Udaipur stills: live karne se pehle inke use ki permission confirm karein.
export const stills=[['palace','City Palace precinct','Heritage palace'],['aerial','Lake Pichola from above','Waterfront'],['lake','Jaisamand lake','Lake and hills'],['terrace','Palace terraces','Architecture'],['city','Old city panorama','Cityscape'],['ghats','Pichola ghats','Ghats']]
