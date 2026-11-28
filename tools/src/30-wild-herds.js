// ---- wild herds across the planet ----
const WZ=[[-2.3,34.8,'savanna'],[-19.3,22.9,'savanna'],[13,12,'sahel'],[-23,22,'kalahari'],[0,20,'afforest'],[8,40,'savanna'],[22,15,'sahara'],[24,45,'arabia'],[55,60,'steppe'],[60,100,'taiga'],[48,88,'steppe'],[52,15,'euforest'],[46,2,'euforest'],[62,35,'taiga'],[22,80,'india'],[15,100,'seasia'],[30,105,'china'],[33,88,'tibet'],[40,-100,'plains'],[45,-105,'plains'],[35,-98,'plains'],[62,-110,'tundra'],[66,-150,'tundra'],[38,-82,'naforest'],[50,-80,'naforest'],[25,-105,'mexico'],[-5,-60,'amazon'],[-10,-52,'amazon'],[-36,-62,'pampas'],[-46,-70,'pampas'],[-17,-68,'altiplano'],[-28,140,'aus'],[-20,125,'aus'],[-32,118,'aus'],[-43,171,'nz'],[-20.2,57.5,'mauritius'],[72,-25,'arctic'],[74,-80,'arctic'],[71,140,'arctic'],[40,-40,'ocean'],[-45,0,'ocean'],[30,-150,'ocean'],[-50,110,'ocean'],[58,-160,'ocean'],[-60,-60,'ocean'],[20,65,'ocean'],[-18,147.5,'reef'],[18,-78,'reef'],[22,37.5,'reef'],[-3,126,'reef'],[4,73.3,'reef'],[-70.5,12,'antarctic'],[-0.8,-91.1,'galapagos'],[25.6,-80.9,'everglades'],[21.9,89.2,'sundarbans'],[1,114,'borneo'],[-8.55,119.5,'komodo'],[28.5,85,'himalaya'],[44.6,-110.5,'yellowstone'],[46.5,10,'alps'],[45,100,'mongolia'],[-19.5,46.8,'madagascar'],[-1.5,29.5,'virunga'],[-0.4,36.1,'riftlakes'],[19.6,-100.3,'monarch'],[-42,146.5,'tasmania'],[-30,152,'auseast'],[55,-160,'ocean'],[52,-30,'ocean']].map((z,i)=>({i,lat:z[0],lon:z[1],type:z[2],cx:0,cz:0,dx:rnd()-.5,dz:rnd()-.5,key:''}));
const EXTRA={savanna:[['cheetah',2],['leopard',1],['warthog',4],['baboon',5],['ostrich',3],['crocodile',2],['rhino',3,-1e9,1970],['rhino',1,1970],['vulture',2],['bees',1],['stork',1]],sahel:[['ostrich',2],['locusts',1],['warthog',2],['vulture',1]],kalahari:[['meerkat',6],['quagga',6,-1e9,1883],['ostrich',2],['cheetah',1]],afforest:[['gorilla',3],['chimpanzee',5],['okapi',2],['leopard',1],['parrots',1],['mosquitoes',1]],arabia:[['ibex',2],['vulture',1]],
steppe:[['przewalski',6,-1e9,1969],['przewalski',3,1992],['eagle',1],['rabbit',3],['marmot',4]],taiga:[['moose',3],['lynx',1],['redfox',2],['eagle',1],['mosquitoes',1]],euforest:[['redfox',2],['lynx',1,-1e9,1900],['rabbit',4],['stork',1],['bees',1,-7000],['butterflies',1],['beaver',2,-1e9,1800],['beaver',2,1995]],
india:[['leopard',1],['macaque',5],['peafowl',3],['crocodile',1],['mosquitoes',1],['vulture',2,-1e9,1995]],seasia:[['orangutan',3,-1e9,1950],['macaque',4],['parrots',1],['crocodile',1],['mosquitoes',1]],china:[['redpanda',2],['macaque',3],['crane',1]],tibet:[['snowleopard',1]],
plains:[['pronghorn',6],['prairiedog',6],['coyote',2],['baldeagle',1],['bees',1,1622]],tundra:[['arcticfox',2],['mosquitoes',1],['crane',1]],naforest:[['moose',2],['beaver',4],['raccoon',3],['cougar',1,-1e9,1900],['passengerpigeon',1,-1e9,1914],['baldeagle',1],['fireflies',1]],mexico:[['coyote',2],['armadillo',2],['vulture',1]],amazon:[['capybara',5],['parrots',1],['mosquitoes',1],['armadillo',2],['butterflies',1]],pampas:[['armadillo',2],['condor',1]],altiplano:[['condor',1]],
aus:[['wombat',2],['dingo',2,-1500],['eagle',1],['rabbit',8,1860],['camel',3,1880]],nz:[['kiwi',4]],mauritius:[['tortoise',2,-1e9,1700]],arctic:[['walrus',3],['arcticfox',2]],
ocean:[['dolphin',3],['shark',1],['tuna',3,-1e9,1990],['tuna',1,1990],['albatross',1],['humpback',1,-1e9,1900],['humpback',1,1985],['bluewhale',1,-1e9,1900],['bluewhale',1,1990],['seaturtle',1],['orca',1]],
reef:[['reeffish',6,-1e9,2040],['reeffish',3,2040],['seaturtle',2],['shark',1],['manta',1],['dolphin',1]],antarctic:[['penguin',12],['sealland',3]],galapagos:[['tortoise',4],['marineiguana',6],['penguin',2]],everglades:[['alligator',4],['flamingo',3],['crane',1],['mosquitoes',1]],sundarbans:[['tiger',2],['crocodile',2],['deer',4],['macaque',3]],borneo:[['orangutan',3],['macaque',3],['parrots',1],['crocodile',1]],komodo:[['komodo',4],['deer',3]],himalaya:[['snowleopard',1],['yak',4],['ibex',3],['eagle',1]],
yellowstone:[['bison',8,-1e9,1880],['bison',3,1880,1910],['bison',6,1910],['wolf',3,-1e9,1926],['wolf',3,1995],['bear',3],['elk',6],['baldeagle',1]],alps:[['ibex',4],['chamois',4],['eagle',1],['marmot',4]],mongolia:[['przewalski',5,-1e9,1969],['przewalski',3,1992],['bactrian',4],['saiga',6],['wolf',2],['eagle',1]],madagascar:[['lemur',8],['fossa',1],['elephantbird',3,-1e9,1000]],virunga:[['gorilla',5],['chimpanzee',2]],riftlakes:[['flamingo',14],['hippo',3],['crocodile',2],['pelican',1]],monarch:[['monarchs',4]],tasmania:[['tasdevil',3],['thylacine',3,-1e9,1936],['wombat',2],['platypus',2]],auseast:[['koala',4],['kangaroo',4],['platypus',1],['wombat',2]]};
EXTRA.ocean.push(['seacow',2,-1e9,1768]);EXTRA.euforest.push(['megaloceros',2,-1e9,-7700],['cavebear',2,-1e9,-24000],['cavelion',2,-1e9,-13000]);EXTRA.steppe.push(['elasmotherium',2,-1e9,-37000],['cavelion',1,-1e9,-13000]);EXTRA.naforest.push(['direwolf',2,-1e9,-11000],['arctodus',1,-1e9,-11000]);EXTRA.plains.push(['sabre',1,-1e9,-11000],['direwolf',2,-1e9,-11000]);EXTRA.pampas.push(['megatherium',2,-1e9,-10000],['glyptodon',2,-1e9,-10000],['toxodon',2,-1e9,-10000],['macrauchenia',2,-1e9,-10000]);EXTRA.amazon.push(['megatherium',1,-1e9,-10000]);EXTRA.aus.push(['megalania',1,-1e9,-40000],['thylacoleo',1,-1e9,-40000],['procoptodon',3,-1e9,-45000],['genyornis',3,-1e9,-45000]);EXTRA.arctic.push(['greatauk',4,-1e9,1844]);
function wildAt(ty,Y){const L=wildAt0(ty,Y);for(const e of EXTRA[ty]||[]){if(Y>=(e[2]??-1e9)&&Y<(e[3]??1e9))L.push([e[0],e[1]])}return L}
function wildAt0(ty,Y){const L=[],ad=(s,n)=>{if(n>0)L.push([s,Math.round(n)])};
 switch(ty){
 case'savanna':ad('wildebeest',Y>1950?8:14);ad('zebra',6);ad('elephant',Y>1950?3:6);ad('giraffe',4);ad('lion',3);ad('hyena',3);ad('gazelle',5);ad('hippo',2);break;
 case'sahel':ad('gazelle',5);ad('giraffe',Y<1900?3:0);ad('elephant',Y<1900?3:1);ad('lion',Y<1950?2:0);break;
 case'kalahari':ad('oryx',6);ad('gazelle',6);ad('lion',2);break;
 case'afforest':ad('elephant',4);ad('antelope',4);ad('boarw',3);break;
 case'sahara':if(Y>-9500&&Y<-3200){ad('giraffe',4);ad('elephant',3);ad('hippo',3);ad('antelope',6);ad('lion',2)}else ad('oryx',Y<1900?3:1);if(Y>-500)ad('camel',4);break;
 case'arabia':ad('oryx',Y<1950?5:2);ad('gazelle',4);if(Y>-1200)ad('camel',4);break;
 case'steppe':if(Y<-10000){ad('mammoth',6);ad('woollyrhino',Y<-12000?3:0);ad('bison',5)}ad('horse',Y<-3500?7:3);ad('saiga',8);ad('wolf',2);if(Y>-3000)ad('sheep',6);break;
 case'taiga':ad('caribou',8);ad('elk',4);ad('bear',2);ad('wolf',3);if(Y<-10000)ad('mammoth',4);break;
 case'euforest':ad('deer',7);ad('boarw',5);ad('wolf',Y<1900?3:1);ad('bear',Y<1700?2:0);ad('aurochs',Y<1627?5:0);if(Y<-12000){ad('mammoth',3);ad('woollyrhino',2)}if(Y>-4000)ad('cattle',Y>1000?5:2);break;
 case'india':ad('elephant',Y>1950?2:5);ad('tiger',Y>1950?1:3);ad('deer',8);ad('buffalo',4);break;
 case'seasia':ad('elephant',4);ad('tiger',2);ad('boarw',5);ad('buffalo',3);break;
 case'china':ad('deer',6);ad('panda',2);ad('tiger',Y<1950?2:0);ad('boarw',4);break;
 case'tibet':ad('yak',8);ad('wolf',2);ad('gazelle',4);break;
 case'plains':if(Y<-11000){ad('mammoth',4);ad('mastodon',2);ad('sloth',2)}ad('bison',Y<1870?30:Y<1890?lerp(30,1,(Y-1870)/20):Y<1950?1:5);ad('wolf',Y<1900?3:1);ad('deer',4);if(Y>1700&&Y<1890)ad('horse',4);if(Y>1880)ad('cattle',12);break;
 case'tundra':ad('caribou',16);ad('wolf',3);ad('muskox',4);if(Y<-11000)ad('mammoth',4);break;
 case'naforest':ad('deer',8);ad('bear',3);ad('wolf',Y<1900?3:1);ad('elk',3);if(Y<-11000)ad('mastodon',3);break;
 case'mexico':ad('deer',6);ad('jaguar',Y<1900?1:0);if(Y<-11000)ad('sloth',3);if(Y>1550)ad('cattle',6);break;
 case'amazon':ad('tapir',4);ad('jaguar',2);ad('deer',3);if(Y<-11000)ad('sloth',3);break;
 case'pampas':ad('guanaco',10);ad('rhea',6);if(Y<-11000)ad('sloth',3);if(Y>1600)ad('cattle',Y>1850?14:6);if(Y>1600)ad('horse',4);break;
 case'altiplano':ad('vicuna',8);ad('guanaco',4);if(Y>-4000)ad('llama',8);break;
 case'aus':if(Y<-44000)ad('diprotodon',5);ad('kangaroo',12);ad('emu',6);if(Y>1820)ad('sheep',14);break;
 case'nz':if(Y<1400)ad('moa',8);if(Y>1850)ad('sheep',16);break;
 case'mauritius':if(Y<1681)ad('dodo',10);break;
 case'arctic':ad('polarbear',3);ad('muskox',5);ad('caribou',6);break;
 case'ocean':ad('whale',Y>1850&&Y<1980?1:3);break}return L}
let WA=[],BIRDL=[];
function abund(k){const L=lenOf(k)||1.5,sp=spec(k);let n=Math.round(4000/Math.pow(L,1.6));if(sp.pred)n=Math.round(n/8);if(sp.hab==='w')n=100000;if(sp.hom)n=40;return Math.max(4,n)}
function ecoStep(dt){for(const z of WZ){if(!z.N||!z.key)continue;const near=S.filter(s=>s.U&&s.pop>0&&s.tier>=0&&s.tier<=2&&z.U&&s.U.angleTo(z.U)<.3);let preyTot=0,predTot=0;for(const k in z.N){const sp=spec(k);if(sp.pred)predTot+=z.N[k];else preyTot+=z.N[k]}
 for(const k in z.N){const sp=spec(k),K=z.K[k],n=z.N[k];let g=(sp.pred?.08:.35)*n*(1-n/K);if(sp.pred)g-=n*.05*(preyTot<1?1:0);else g-=Math.min(n*.3,predTot*.6*(n/Math.max(1,preyTot)));
  if(!sp.pred&&!sp.hom&&(lenOf(k)||1)>1.4)for(const s of near)g-=n*.004*s.pop/30;z.N[k]=Math.max(0,n+g*Math.min(dt,1));if(z.N[k]<1&&n>=1&&!z.dyn&&z.U.angleTo(cam.t)<.2)addEv(simY,`${sp.n} disappear from this region`,'',true)}}}
// ---- spacing: no two animals drawn on top of each other. Body length on screen = mesh length x drawn scale. Each animal gets its own spot in the
// group (a sunflower spiral, so spots are evenly spread at any group size), about 1.4 body lengths apart for herds; predators spread wider. ----
const GLEN={};
function bodyLen(sp){const M=WMESH[sp.m];if(!M||!M.geometry)return .02*(sp.s||1);let g=GLEN[sp.m];if(g===undefined){M.geometry.computeBoundingBox();const b=M.geometry.boundingBox;g=GLEN[sp.m]=Math.max(b.max.x-b.min.x,b.max.z-b.min.z)||.02}return g*(sp.s||1)}
function slotOf(i,type,sp,hk){const d=bodyLen(sp)*(sp.pred?2.2:1.4),r=d*.6*Math.sqrt(i+.5),an=i*2.39996+(hk||0);return[Math.cos(an)*r,Math.sin(an)*r]}
let SEPT=0;
function separate(T){if(T-SEPT<.15)return;SEPT=T;for(const z of WZ){if(!z.animals||z.water||!(z.ang<.08)||z.d2>1)continue;const A=z.animals.filter(a=>a.sp&&a.sp.hab==='l'&&!a.sp.hom&&!a.dead&&!(a.fight>T));
  for(let i=0;i<A.length;i++){const a=A[i],la=a.bl||(a.bl=bodyLen(a.sp));for(let j=i+1;j<A.length;j++){const b=A[j];if(a.prey===b||b.prey===a)continue;const lb=b.bl||(b.bl=bodyLen(b.sp)),m=(la+lb)*.45,dx=b.x-a.x,dz=b.zz-a.zz,d=Math.hypot(dx,dz);if(d>=m)continue;
   const ux=d>1e-6?dx/d:Math.cos(i*7.1+j),uz=d>1e-6?dz/d:Math.sin(i*7.1+j),p=(m-d)*.5,wa=b.run?1:a.run?0:.5,ax=a.x-ux*p*2*wa,az=a.zz-uz*p*2*wa,bx=b.x+ux*p*2*(1-wa),bz=b.zz+uz*p*2*(1-wa);
   if(gH(z,ax,az)>=0){a.x=ax;a.zz=az}if(gH(z,bx,bz)>=0){b.x=bx;b.zz=bz}}}}}
function rebuildWild(){WA=[];for(const z of WZ){if(!z.U){frameSite(z);z.rad=.3}const L=faunaFor(z,simY),key=L.map(x=>x.join(':')).join();if(z.key===key&&z.animals&&z.ok){WA.push(...z.animals);continue}z.animals=null;z.HC=null;const i0=WA.length;z.key=key;z.ok=1;z.fire=false;
  for(const[sp,n]of L){const S_=spec(sp);if(sp==='locals'){const t=localPeople(z,simY)||0;S_.n=t<=1?'Hunter-gatherer band':t<=3?(['st','arc'].includes(z.type)?'Herder family':'Farming family'):t<=5?'Villagers':t<=6?'Farmers':'Rural households';S_.c=t<=1?0x7a5a3a:t<=4?0xb9a37f:t<=6?0x4a4a52:0x457b9d;if(t<=2)z.fire=true}if(S_.hom&&sp!=='locals'){const h=HOM.find(x=>'hom_'+x[0]===sp);if(h&&-simY/1e6<=h[7])z.fire=true}
   const hk=hash(z.i*13+sp.length,sp.charCodeAt(0))*6.283,land=S_.hab==='l'&&!S_.hom;
   for(let i=0;i<n;i++){let x0=(rnd()-.5)*.8,z0=(rnd()-.5)*.8;if(land){{const c=homeOf(z,{type:sp,sp:S_}),Q=routePos(z,c),o=slotOf(i,sp,S_,hk);x0=Q.x+o[0];z0=Q.z+o[1]}if(gH(z,x0,z0)<0){const p=onLand(z,x0,z0,0,0);x0=p[0];z0=p[1]}for(let t=0;t<14&&gH(z,x0,z0)<0;t++){const a2=rnd()*6.283,r2=rnd()*(t<7?.6:1.4);x0=(z.cx||0)+Math.cos(a2)*r2;z0=(z.cz||0)+Math.sin(a2)*r2}}
    else if(S_.hab==='l'){for(let t=0;t<14&&gH(z,x0,z0)<0;t++){x0=(rnd()-.5)*.8;z0=(rnd()-.5)*.8}}
    const a={z:z.i,zo:z,type:sp,sp:S_,x:x0,zz:z0,y:0,tx:0,tz:0,ty:0,w:rnd()*6,h:rnd()*6.28,ph:rnd()*6.28};a.tx=a.x;a.tz=a.zz;a.y=a.ty=gY(z,a.x,a.zz)||0;WA.push(a)}}z.animals=WA.slice(i0);z.N={};z.K={};z.nB={};for(const a of z.animals){if(!(a.type in z.N)){z.K[a.type]=z.N[a.type]=abund(a.type);z.nB[a.type]=0}a.idx=z.nB[a.type]++}}
 const cnt={};for(const a of WA){const m=a.sp.m,M=WMESH[m];if(!M||m==='swarm')continue;const i=cnt[m]=(cnt[m]||0);cnt[m]++;if(i>=M.instanceMatrix.count)continue;_c.setHex(a.sp.c);M.instanceColor.setXYZ(i,_c.r,_c.g,_c.b);if(m==='hum'){_c.setHex(a.type==='robot'?0xb8c0c8:0x4a3426);homH.instanceColor.setXYZ(i,_c.r,_c.g,_c.b)}}
 for(const k in WMESH)WMESH[k].instanceColor.needsUpdate=true;homH.instanceColor.needsUpdate=true}
let WMESH={},HUMN=0,SWN=0;
let DUNG=[],dungM=null;
function dropDung(z,a,T){if(cam.alt>3||DUNG.length>=60)return;const L=lenOf(a.type)||1.5,o=z.o,e=z.e,u=z.u,so=z.so,y=a.y||0;DUNG.push({p:[o[0]+e[0]*a.x+so[0]*a.zz+u[0]*y,o[1]+e[1]*a.x+so[1]*a.zz+u[1]*y,o[2]+e[2]*a.x+so[2]*a.zz+u[2]*y],u:[u[0],u[1],u[2]],f:[e[0],e[1],e[2]],s:Math.min(2.2,.35+L*.12),t:T})}
function updDung(T){if(!dungM){dungM=new THREE.InstancedMesh(new THREE.SphereGeometry(.004,6,4,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x4a3524}),60);dungM.frustumCulled=false;dungM.count=0;scene.add(dungM)}
 DUNG=DUNG.filter(d=>T-d.t<240);let n=0;for(const d of DUNG){const k=1-Math.max(0,(T-d.t-180)/60);setInst(dungM.instanceMatrix.array,n*16,d.p[0],d.p[1],d.p[2],d.u[0],d.u[1],d.u[2],d.f[0],d.f[1],d.f[2],d.s*k,.6);n++}dungM.count=n;dungM.instanceMatrix.needsUpdate=true}
