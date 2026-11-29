function fireQuake(q){const M=q[4],U=v3(q[2],q[3],1),t=`The ${q[1]} (M${M.toFixed(1)})${q[5]?', '+q[5]+' killed':''}`;EVLOC[t]=[q[2],q[3]];addEv(Math.floor(q[0]),t,null,false);
 toast(`<b>Earthquake: ${esc(q[1])}</b> · magnitude ${M.toFixed(1)}${q[5]?' · '+esc(q[5])+' killed':''}${q[6]?'<br>'+esc(q[6]):''}`,7000);if(U.angleTo(cam.t)<.5||cam.alt>30)quakeScene(U,{M,label:`${q[1]} · magnitude ${M.toFixed(1)}`,dur:50})}
function startPlume(v){boom(.25);try{if(v.U||v.lat!==undefined){const U=v.U||v3(v.lat,v.lon,1);if(U.angleTo(cam.t)<.5||cam.alt>30)eruptScene(U,{vei:VEI[v.n]||5,dur:50,name:v.n})}}catch(e){}const g=new THREE.BufferGeometry(),n=60+((VEI[v.n]||5)*15),pos=new Float32Array(n*3);g.setAttribute('position',new THREE.BufferAttribute(pos,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:DOTT(),alphaTest:.02,color:0x8a8078,size:.35,transparent:true,opacity:.8,depthWrite:false}));m.frustumCulled=false;scene.add(m);
 PLUMES.push({v,m,t:0,dir:v3(v.lat,v.lon,1),seed:Array.from({length:n},()=>[rnd(),rnd(),rnd()])});{const vei=VEI[v.n]||5,km3=v.km3||[.01,.01,.01,.1,.1,1,10,100,1000][vei];toast(`<b>Eruption: ${esc(v.n)}</b> · VEI ${vei} · ${km3>=1?'~'+km3+' km³':'~'+km3*1000+' million m³'} of rock and ash${v.note?'<br>'+esc(v.note):''}`,7000)}}
function updPlumes(dt){for(const v of VOLC){if(!v.done&&simY>=v.y){v.done=true;if(simY-v.y<3&&!catching)startPlume(v)}}
 while(qkI<QK.length&&simY>=QK[qkI][0]){const q=QK[qkI++];if(simY-q[0]<1&&!catching)try{if(q.nc)fireNCEI(q);else fireQuake(q)}catch(e){}}
 while(hzI<HZ.length&&simY>=HZ[hzI].y){const h=HZ[hzI++];if(simY-h.y<1&&!catching)try{fireHazard(h)}catch(e){}}
 if(!WHL&&simY>-12000)loadHeritage();
 if(!TBL&&simY>1850)loadTall();if(!LHL&&simY>-300)loadLighthouses();if(!DML&&simY>150)loadDams();if(tbM)tbM.visible=simY>=1880&&cam.alt<40;
 while(tbI<TBE.length&&simY>=TBE[tbI][0]){const e=TBE[tbI++];if(simY-e[0]<1&&!catching)try{fireTall(e)}catch(x){}}
 while(whI<WHE.length&&simY>=WHE[whI][0]){const e=WHE[whI++];if(simY-e[0]<1&&!catching)try{fireHeritage(e)}catch(x){}}
 while(btI<BT.length&&simY>=BT[btI][0]){const e=BT[btI++];if(simY-e[0]<1&&!catching)try{fireBattle(e)}catch(x){}}
 while(fdI<FD.length&&simY>=FD[fdI][0]){const e=FD[fdI++];if(simY-e[0]<1&&!catching)try{fireFounding(e)}catch(x){}}
 for(const p of PLUMES){p.t+=dt;const a=p.m.geometry.attributes.position.array,U=p.dir,base=U.clone().multiplyScalar(R+Math.max(0,hDir(U.x,U.y,U.z))),side=new THREE.Vector3(0,1,0).cross(U).normalize(),side2=U.clone().cross(side);
  p.seed.forEach((s,i)=>{const h=((s[0]+p.t*.08)%1)*4,sp=h*.35;const q=base.clone().addScaledVector(U,h).addScaledVector(side,(s[1]-.5)*sp).addScaledVector(side2,(s[2]-.5)*sp);a[i*3]=q.x;a[i*3+1]=q.y;a[i*3+2]=q.z});p.m.geometry.attributes.position.needsUpdate=true;p.m.material.opacity=Math.max(0,.8-p.t/120)}
 PLUMES=PLUMES.filter(p=>{if(p.t>120){scene.remove(p.m);return false}return true})}

// ---- great migrations: herds, flocks, swarms, pods and schools travel their real yearly routes (migrations.json: tracking studies and wildlife agencies; sources on each card) ----
let MGX=0,MG=[],mgT=0,mgClock=0,mgTT=-1e9;const MGW={},mgSeen=new Set();
// kind: colour, height above ground (world units), dots, spread
const MGC={herd:[0xe0c090,.01,90,.35],flock:[0xf4f1e8,.07,70,.3],swarm:[0xff8a2a,.04,110,.3],bats:[0xc0a090,.05,90,.2],crabs:[0xff3a22,.004,90,.04],pod:[0xe8f2ff,.004,12,.25],school:[0x9fe0ff,.004,40,.25],turtle:[0xa8e090,.004,10,.2]};
async function loadMigrations(){try{const r=await fetch('migrations.json');if(!r.ok)return;const j=await r.json();
 for(const m of j.mig||[]){if(!m||!m.n||!Array.isArray(m.p)||m.p.length<2||MGW[m.n]||!MGC[m.k])continue;m.P=m.p.map(q=>v3(q[0],q[1],1));if(m.a==null)m.a=-4000;MGW[m.n]=m;if(m.w)WIKI[m.n]=m.w;MG.push(m);MGX++}}catch(e){}}
function migActive(m,y){return y>=m.a&&(m.end==null||y<m.end)}
function migPos(m,mo){const p=m.p;let i=0;while(i<p.length-2&&p[i+1][2]<=mo)i++;const a=p[i],b=p[i+1],f=b[2]>a[2]?clamp((mo-a[2])/(b[2]-a[2]),0,1):0,A=m.P[i],B=m.P[i+1],ang=A.angleTo(B);let U;
 if(ang<1e-6)U=A.clone();else{const sn=Math.sin(ang);U=A.clone().multiplyScalar(Math.sin((1-f)*ang)/sn).addScaledVector(B,Math.sin(f*ang)/sn)}U.normalize();
 let d=null;if(ang>1e-6&&f<1){d=B.clone().addScaledVector(U,-B.dot(U));if(d.lengthSq()<1e-12)d=null;else d.normalize()}return{U,i,d,moving:!!d&&f>0}}
function migNow(m){return migPos(m,(((simY%1)+1)%1)*12)}
function migMesh(m){const c=MGC[m.k],n=c[2],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
 const pm=new THREE.Points(g,new THREE.PointsMaterial({map:DOTT(),alphaTest:.02,color:c[0],size:m.k==='pod'||m.k==='turtle'?4.5:3.5,sizeAttenuation:false,transparent:true,opacity:.95,depthWrite:false}));pm.frustumCulled=false;pm.visible=false;scene.add(pm);m.mesh=pm;m.seed=Array.from({length:n},()=>[rnd()*2-1,rnd()*2-1,rnd()]);return pm}
function migLine(m){const pts=[];for(let k=0;k<=96;k++){const q=migPos(m,k/8).U;pts.push(q.multiplyScalar(R+gnd(q)+.03))}const g=new THREE.BufferGeometry().setFromPoints(pts);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:MGC[m.k][0],transparent:true,opacity:.35,depthWrite:false}));l.frustumCulled=false;l.visible=false;scene.add(l);m.line=l;return l}
function updMig(dt){mgT-=dt;mgClock+=dt;if(mgT>0||!MG.length)return;mgT=.1;const cd=camera.position.clone().normalize(),far=Math.max(1,cam.alt/18);
 for(const m of MG){const on=!catching&&migActive(m,simY)&&cam.alt<160;let st=null,vis=false;if(on){st=migNow(m);vis=st.U.dot(cd)>.35}
  if(!vis){if(m.mesh)m.mesh.visible=false;if(m.line)m.line.visible=false;continue}
  const c=MGC[m.k],pm=m.mesh||migMesh(m),U=st.U,a=pm.geometry.attributes.position.array,h=c[1]+gnd(U),sp=c[3]*Math.min(far,6);
  let e1=st.d;if(!e1){e1=new THREE.Vector3(0,1,0).cross(U);if(e1.lengthSq()<1e-6)e1.set(1,0,0);e1.normalize()}const e2=U.clone().cross(e1),base=U.clone().multiplyScalar(R+h);
  for(let i=0;i<m.seed.length;i++){const q=m.seed[i],w=Math.sin(mgClock*(.6+q[2])+q[2]*6.28)*.12,x=(q[0]*1.7+w)*sp,y=(q[1]+w*.5)*sp*(st.moving?.6:1),z=m.k==='flock'||m.k==='swarm'||m.k==='bats'?q[2]*c[1]*.8:0;
   a[i*3]=base.x+e1.x*x+e2.x*y+U.x*z;a[i*3+1]=base.y+e1.y*x+e2.y*y+U.y*z;a[i*3+2]=base.z+e1.z*x+e2.z*y+U.z*z}
  pm.geometry.attributes.position.needsUpdate=true;pm.visible=true;const near=U.angleTo(cam.t)<.3&&cam.alt<35;(m.line||(near?migLine(m):null))&&(m.line.visible=near);
  if(near&&!mgSeen.has(m.n)){mgSeen.add(m.n);slabel(U.clone(),m.n,25);const tn=performance.now();if(tn-mgTT>90000&&(mgTT=tn))toast(`<b>🐾 ${esc(m.n)}</b> · ${esc(m.p[st.i][3])}${m.num?'<br><small>'+esc(m.num)+'</small>':''}`,6000)}}}
function migFacts(title,L){const m=MGW[title];if(!m)return;const st=migNow(m);L.push(['Who',m.sp]);L.push(['Right now',m.p[st.i][3]]);if(m.km)L.push(['Distance',m.km]);if(m.num)L.push(['How many',m.num]);if(m.f)L.push(['What makes it special',m.f]);
 L.push(['Route in the sim',m.lc===1?'This journey really takes years; the sim shows it as one loop a year':m.lc===2?'The return trip is not well recorded, so the sim draws a simple path back':'Follows the tracked route through the real seasons of each sim year']);L.push(['Source',m.s||'Tracking studies'])}
