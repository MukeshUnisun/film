// wiki = Wikipedia article jiski main photo dikhegi. Apni photo ke liye: photo:'/m/x.webp'
export const regions=['All','Rajasthan','Mumbai','Himachal','Goa','International']
export const types=['Heritage Palaces','Historic Architecture','Lakes & Waterfronts','Hills & Natural Landscapes','Urban Backdrops']
const light=['Low sun brings out arches and carved stone.','Side light early or late gives the walls depth.','Still water and soft colour around sunrise and sunset.','Long shadows in the first and last hour.','Blue hour, when city lights meet the sky.']
export const locations=`City Palace, Udaipur|City_Palace,_Udaipur|Rajasthan|0|24.576|73.683
Amber Fort, Jaipur|Amber_Fort|Rajasthan|0|26.986|75.851
Umaid Bhawan Palace, Jodhpur|Umaid_Bhawan_Palace|Rajasthan|0|26.281|73.047
Jaisalmer Fort|Jaisalmer_Fort|Rajasthan|1|26.913|70.913
Mehrangarh, Jodhpur|Mehrangarh|Rajasthan|1|26.298|73.018
Chand Baori, Abhaneri|Chand_Baori|Rajasthan|1|27.007|76.606
Lake Pichola, Udaipur|Lake_Pichola|Rajasthan|2|24.572|73.679
Chambal river|Chambal_River|Rajasthan|3|26.65|77.90
Thar desert|Thar_Desert|Rajasthan|3|26.83|70.55
CSMT station|Chhatrapati_Shivaji_Maharaj_Terminus|Mumbai|1|18.940|72.835
Marine Drive|Marine_Drive,_Mumbai|Mumbai|4|18.944|72.823
Bandra-Worli Sea Link|Bandra%E2%80%93Worli_Sea_Link|Mumbai|4|19.036|72.817
Spiti valley|Spiti_Valley|Himachal|3|32.246|78.034
Rohtang Pass|Rohtang_Pass|Himachal|3|32.372|77.247
Shimla|Shimla|Himachal|4|31.105|77.173
Basilica of Bom Jesus|Basilica_of_Bom_Jesus|Goa|1|15.501|73.911
Palolem beach|Palolem_Beach|Goa|2|15.010|74.023
Phewa lake, Nepal|Phewa_Lake|International|2|28.215|83.945
Angkor Wat, Cambodia|Angkor_Wat|International|1|13.412|103.867
Dubai Marina, UAE|Dubai_Marina|International|4|25.080|55.140`.split('\n').map(r=>{const [name,wiki,region,t,lat,lon]=r.split('|');return{name,wiki,region,type:types[t],light:light[t],lat,lon}})
// Uneer ki apni location photos: Rajasthan mein sabse upar
locations.unshift(...`10|Chambal ravines, wide view|3|Chambal
12|Chambal ravine ridges|3|Chambal
44|Chambal river and cliffs|2|Chambal
35|Red sandstone palace, Dholpur|0|Dholpur
34|Palace on the water, Dholpur|2|Dholpur
52|Circular stepwell, Dholpur|1|Dholpur
55|Stepwell corridor, Dholpur|1|Dholpur
40|Carved sandstone facade, Dholpur|0|Dholpur
46|Chambal bridges|4|Chambal
79|Water tower on the Chambal|4|Chambal
70|Chambal badlands|3|Chambal
19|Sandstone mahal, Dholpur|0|Dholpur
25|Stepped baoli, Dholpur|1|Dholpur
28|Clock tower, Dholpur|4|Dholpur
4|Old gateway, Dholpur|1|Dholpur
61|Fort bastion, Dholpur|1|Dholpur
5|Ruined courtyard, Dholpur|1|Dholpur
24|Temple tank, Dholpur|2|Dholpur
65|Misty lakeshore, Dholpur|2|Dholpur
49|Rocky waterfall, Dholpur|3|Dholpur`.split('\n').map(r=>{const [n,name,t,area]=r.split('|');return{name,region:'Rajasthan',type:types[t],light:light[t],photo:`/m/loc/${n}.webp`,area,lat:area==='Dholpur'?'26.70':'26.65',lon:'77.89'}}))
