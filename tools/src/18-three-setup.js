// ================== three setup ==================
const canvas=$('c');(()=>{let ok=false;try{const c=document.createElement('canvas');ok=!!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){}if(!ok){$('load').innerHTML='Humanity, Live needs 3D graphics (WebGL), and this browser has it turned off.<br>Try Safari or Chrome on your phone or computer.';throw new Error('no webgl')}})();
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();scene.background=new THREE.Color(0x03050a);if(window.__TEST)window.__R={renderer,scene};
const camera=new THREE.PerspectiveCamera(55,1,.01,4000);
const sun=new THREE.DirectionalLight(0xfff1dc,1.15);scene.add(sun);scene.add(sun.target);
const amb=new THREE.AmbientLight(0x9aaad0,.46);scene.add(amb);const AMB_NIGHT=new THREE.Color(0x6a7fc0);
// From space the night side of the Earth is close to black: only moonlight (and city lights) show. The ambient light lit every
// part of the globe the same, so the night half looked navy blue. AMBK scales the ambient light per pixel on the night side of the
// globe and the sea layer: 0.10 at new moon to 0.40 at full moon from space, unchanged near the ground (the moonlit ground view stays).
const AMBK={value:1};
function ambNP(sh){sh.uniforms.ambK=AMBK;sh.uniforms.ambSun=window.__ATMU?window.__ATMU.uSun:{value:new THREE.Vector3(1,0,0)};
 sh.vertexShader='varying vec3 vAmbW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vAmbW=position;');
 sh.fragmentShader='uniform float ambK;uniform vec3 ambSun;varying vec3 vAmbW;\n'+sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.indirectDiffuse*=mix(ambK,1.,smoothstep(-.14,.08,dot(normalize(vAmbW),ambSun)));')}
// Sunlight never reaches things on the night side of the planet: trees, animals and buildings near the surface lose direct sun
// as their spot passes the terminator (no shadow maps needed; costs a few vertex ops).
THREE.ShaderChunk.lights_lambert_vertex+=`
#if NUM_DIR_LIGHTS > 0
{vec4 hlW=vec4(transformed,1.0);
#ifdef USE_INSTANCING
hlW=instanceMatrix*hlW;
#endif
hlW=modelMatrix*hlW;
if(length(hlW.xyz)<115.0){float hlD=smoothstep(-0.10,0.08,dot(normalize(mat3(viewMatrix)*hlW.xyz),directionalLights[0].direction));vLightFront*=hlD;
#ifdef DOUBLE_SIDED
vLightBack*=hlD;
#endif
}}
#endif
`;
let globeTex,specTex,globeGeo,globe,DIRS;
function detailTex(){const S=256,d=new Uint8Array(S*S*4),oct=(f,ch)=>{const g=new Float32Array(f*f);for(let i=0;i<f*f;i++)g[i]=rnd();return(x,y)=>{const X=x/S*f,Y=y/S*f,i0=Math.floor(X),j0=Math.floor(Y),fx=X-i0,fy=Y-j0,a=g[(j0%f)*f+i0%f],b=g[(j0%f)*f+(i0+1)%f],c=g[((j0+1)%f)*f+i0%f],e=g[((j0+1)%f)*f+(i0+1)%f],sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);return a+(b-a)*sx+(c-a)*sy+(a-b-c+e)*sx*sy}};
 const n1=oct(8),n2=oct(16),n3=oct(32),n4=oct(64),n5=oct(128);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const p=(y*S+x)*4,v=n1(x,y)*.3+n2(x,y)*.25+n3(x,y)*.2+n4(x,y)*.15+n5(x,y)*.1;d[p]=v*255;d[p+1]=(n2(x+31,y+17)*.5+n4(x,y)*.3+n5(x+7,y)*.2)*255;d[p+2]=(n4(x+11,y+5)*.5+n5(x,y+3)*.5)*255;d[p+3]=255}
 const t=new THREE.DataTexture(d,S,S,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t}
function makeGlobe(){
 globeTex=new THREE.CanvasTexture(tex);globeTex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 specTex=new THREE.CanvasTexture(spc);
 globeGeo=new THREE.SphereGeometry(R,512,256);
 const uv=globeGeo.attributes.uv.array,n=uv.length/2;DIRS=new Float32Array(n*3);
 for(let i=0;i<n;i++){const lon=uv[i*2]*360-180,lat=uv[i*2+1]*180-90,v=v3(lat,lon,1);DIRS[i*3]=v.x;DIRS[i*3+1]=v.y;DIRS[i*3+2]=v.z}
 updGlobeHeights();
 // water is a mirror for the sun: a sharp, bright glint on open water only (the specular map is dark on land and sea ice)
 const gm=new THREE.MeshPhongMaterial({map:globeTex,specularMap:specTex,specular:0x262c34,shininess:150});
 // close-up ground detail: a fine tiling grain on land that fades in as the camera gets low, so the ground stays crisp instead of blurry
 const DT=detailTex();gm.onBeforeCompile=sh=>{sh.uniforms.detailMap={value:DT};nlInit(sh);sh.fragmentShader='uniform sampler2D detailMap;\n'+NLF(sh.fragmentShader).replace('#include <specularmap_fragment>',`#include <specularmap_fragment>
  { float land=1.-smoothstep(.12,.3,specularStrength); float dist=length(vViewPosition);
    vec4 d1=texture2D(detailMap,vUv*vec2(1536.,768.)),d2=texture2D(detailMap,vUv*vec2(192.,96.));
    float nearF=1.-smoothstep(2.,14.,dist),midF=1.-smoothstep(10.,90.,dist);
    float g=mix(1.,.78+.44*d1.r,nearF*.75)*mix(1.,.86+.28*d2.g,midF*.6);
    diffuseColor.rgb*=mix(1.,g,land); diffuseColor.rgb+=land*nearF*(d1.b-.5)*.05; }`);ambNP(sh)};
 globe=new THREE.Mesh(globeGeo,gm);scene.add(globe);
 seaWater=new THREE.Mesh(new THREE.SphereGeometry(R-.01,256,128),new THREE.MeshPhongMaterial({color:0x1d5486,transparent:true,opacity:.32,specular:0x44556a,shininess:70,depthWrite:false}));seaWater.renderOrder=-1;seaWater.material.onBeforeCompile=ambNP;/* drawn before the clouds: drawn after them it tinted every cloud over the sea blue-grey while clouds over land stayed white, so coastlines showed through thick cloud */seaWater.visible=SEAFLOOR;scene.add(seaWater);
 // atmosphere
 // Light scatters in the air: short (blue) wavelengths scatter most, so the sunlit limb glows blue; where sunlight crosses the long path
 // through the air at the terminator, blue is scattered away and the light left is orange-red; the night side has only faint airglow.
 const ATMU={uSun:{value:new THREE.Vector3(1,0,0)},uCam:{value:new THREE.Vector3()},uAlt:{value:1}};
 const atm=new THREE.Mesh(new THREE.SphereGeometry(R*1.03,96,48),new THREE.ShaderMaterial({uniforms:ATMU,transparent:true,side:THREE.BackSide,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:'varying vec3 vN;varying vec3 vW;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vP=(modelMatrix*vec4(position,1.)).xyz;vW=normalize(vP);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 uSun;varying vec3 vN;varying vec3 vW;varying vec3 vP;void main(){vec3 rd=normalize(vP-cameraPosition);vec3 cp=cameraPosition+rd*max(dot(-cameraPosition,rd),0.);float b=length(cp);float ag=exp(-pow((b-102.35)/.32,2.))*smoothstep(.08,-.22,dot(cp/b,uSun))*smoothstep(106.,120.,length(cameraPosition));float i=pow(clamp(.72-dot(vN,vec3(0,0,1.)),0.,1.),3.);float s=dot(vW,uSun);float day=smoothstep(-.3,.3,s);float tw=exp(-pow((s+.06)/.17,2.));vec3 c=mix(vec3(.30,.56,1.),vec3(1.,.48,.18),tw*.8)*(day*1.35+tw*.55)+vec3(.015,.02,.045);gl_FragColor=vec4(c*i*1.45+vec3(.16,.62,.26)*ag*.55,1.);}'}));
 scene.add(atm);
 // horizon haze over the surface: the thicker air seen edge-on near the limb looks pale blue in daylight (fades out close to the ground)
 const haze=new THREE.Mesh(new THREE.SphereGeometry(R*1.004,128,64),new THREE.ShaderMaterial({uniforms:ATMU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 uSun;uniform vec3 uCam;uniform float uAlt;varying vec3 vW;void main(){vec3 n=normalize(vW),v=normalize(uCam-vW);float f=pow(1.-max(dot(n,v),0.),3.5);float s=dot(n,uSun);float day=smoothstep(-.15,.35,s);float tw=exp(-pow((s+.02)/.16,2.));vec3 c=mix(vec3(.42,.62,1.),vec3(1.,.55,.3),tw*.7);gl_FragColor=vec4(c*f*(day*.55+tw*.25)*uAlt,1.);}'}));
 haze.renderOrder=2;scene.add(haze);window.__ATMU=ATMU;
 // clouds
 const cc=document.createElement('canvas');cc.width=1024;cc.height=512;const cx=cc.getContext('2d'),ci=cx.createImageData(1024,512);
 // mean cloud cover by latitude follows the real belts (NASA MODIS/ISCCP climatology): a cloudy band at the Intertropical Convergence Zone
 // (~5°N), clear subtropical highs (15–30°, where the big deserts are), cloudy mid-latitude storm tracks (45–65°, cloudiest over the Southern Ocean),
 // and fewer clouds over the poles; mid-latitude clouds are stretched east-west along the westerlies
 const G_=(x,m,w)=>Math.exp(-(((x-m)/w)**2)),CB=lat=>.22+.42*G_(lat,5,7)-.17*G_(Math.abs(lat),23,8)+.34*G_(Math.abs(lat),55,11)*(lat<0?1.15:1)-.12*clamp((Math.abs(lat)-72)/12,0,1);
 // the cloud pattern (noise) is made once; how much of it shows in each place comes from the real monthly cloud cover (cloudPaint)
 // (domain-warped so cells, swirls and frontal bands form instead of straight streaks; mid-latitude cloud is still drawn out along the westerlies)
 // two finer octaves add the small cumulus cells and ragged edges seen in satellite photos. The pattern wraps around the planet: the last
 // 96 columns blend into the noise continued past 180 degrees (variance kept), so there is no seam in the Pacific, and the texture repeats
 // (the drift shift used to clamp at the edge and smear straight streaks).
 const cnF=(x,y)=>{const lat=90-y/512*180,ml=clamp((Math.abs(lat)-30)/20,0,1),sx_=1+ml*.9,wx=(vn(x/90,y/45)-.5)*2.6,wy=(vn(x/90+17,y/45+9)-.5)*2;
  return fbm(x/(60*sx_)+wx,y/52+wy)*.7+fbm(x/(18*sx_)+wx*2.6,y/16+wy*2.6)*.4+(vn(x/(5*sx_)+wx*5,y/5+wy*5)-.5)*.14+(vn(x/2.2,y/2.2)-.5)*.06};
 const CN=new Float32Array(1024*512),t0_=performance.now();let cnM=0;for(let y=0;y<512;y++)for(let x=0;x<1024;x++)cnM+=CN[y*1024+x]=cnF(x,y);cnM/=1024*512;
 for(let y=0;y<512;y++)for(let x=928;x<1024;x++){let s=(x-928)/96;s=s*s*(3-2*s);CN[y*1024+x]=cnM+(CN[y*1024+x]*(1-s)+cnF(x-1024,y)*s-cnM)/Math.sqrt((1-s)*(1-s)+s*s)}
 if(window.__TEST)window.__CLDMS=performance.now()-t0_;
 CLD={cx,ci,N:CN,q:CN.filter((_,i)=>i%37===0).sort(),CB,key:'',t:0};cloudPaint(null);
 clouds=new THREE.Mesh(new THREE.SphereGeometry(R+3.2,128,64),new THREE.MeshLambertMaterial({map:Object.assign(new THREE.CanvasTexture(cc),{wrapS:THREE.RepeatWrapping}),color:0xc4c4c4,/* full sun plus sky light no longer burns thick cloud to flat white */transparent:true,depthWrite:false,opacity:.5}));scene.add(clouds);setTimeout(loadCloudClim,2500);
 // cloud formations drift with the real wind belts (trade winds blow west in the tropics, westerlies blow east in mid-latitudes) and slowly form and break up (flow-map blend of two drifting copies)
 clouds.material.onBeforeCompile=sh=>{sh.uniforms.uCT={value:0};clouds.userData.u=sh.uniforms.uCT;sh.uniforms.cSun=ATMU.uSun;
  // day and night are worked out per pixel from the real Sun direction, with a soft twilight band (about 20 degrees, sun from 7 degrees below
  // to 10 above the horizon), so the terminator is a smooth curve instead of the jagged hard line the per-vertex lighting drew
  sh.vertexShader='varying vec3 vCWN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCWN=normal;');
  sh.fragmentShader='uniform float uCT;uniform vec3 cSun;varying vec3 vCWN;\n'+sh.fragmentShader.replace('#include <output_fragment>','float cDay=smoothstep(-.12,.18,dot(normalize(vCWN),cSun));outgoingLight=diffuseColor.rgb*(.05+.95*cDay);\n#include <output_fragment>').replace('#include <map_fragment>',`#ifdef USE_MAP
 float la=abs(vUv.y-.5);float w=mix(-1.,1.,smoothstep(.1,.18,la))*(1.-smoothstep(.36,.45,la)*.6);
 float p1=fract(uCT/150.),p2=fract(uCT/150.+.5);
 vec4 c1=texture2D(map,vec2(vUv.x+w*p1*.035,vUv.y+sin(vUv.x*25.+uCT*.01)*.004*p1));
 vec4 c2=texture2D(map,vec2(vUv.x+w*p2*.035,vUv.y));
 vec4 texelColor=mix(c1,c2,abs(2.*p1-1.));texelColor=mapTexelToLinear(texelColor);diffuseColor*=texelColor;
 diffuseColor.a*=.4+.6*smoothstep(-.12,.18,dot(normalize(vCWN),cSun));
#endif`)};
 // stars
 const sg=new THREE.BufferGeometry(),sp=new Float32Array(4500);for(let i=0;i<1500;i++){const v=new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(2500);sp.set([v.x,v.y,v.z],i*3)}
 sg.setAttribute('position',new THREE.BufferAttribute(sp,3));scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false})));
}
let clouds,CLD=null,CLM=null;
// Real cloud cover by place and month: NCEP/NCAR Reanalysis 1 long-term monthly mean total cloud cover 1991-2020 (NOAA PSL; Kalnay et al. 1996),
// 2-degree grid in tex/clouds.jpg (tools/cloudclim.py). Shows the ITCZ band moving north in July and south in January, the clear Sahara,
// Arabia and Australia, the Indian and West African monsoons, the stormy Southern Ocean. In each place the cloud pattern covers that share of the sky.
// Before 10,000 BC the continents' climate differed, so only the month's average by latitude is used (the real belts, no modern regional detail).
// ---- night lights: NASA Black Marble 2016 (public domain; Suomi NPP VIIRS day/night band, NASA Earth Observatory) ----
// public/tex/lights.jpg is the 2016 composite with the dark land/sea base removed (2048x1024, square root of brightness).
// Earlier and later years scale it per 2-degree cell by how many people live in that cell's cities then compared with 2016
// (cityPop) and by an approximate curve for the spread of electric light (none before 1880, about half the 2016 level in the
// 1960s); so the US, Europe and Japan glow first and East and South Asia and Africa light up later, as they did.
// Lights show only on the night side, fading in through dusk; the clouds above dim them.
const NL={u:{nlMap:{value:null},nlEra:{value:null},nlOn:{value:0}},img:0,G:null,P16:null,k:''};
const NLE=[[1880,0],[1900,.06],[1920,.15],[1940,.28],[1960,.48],[1980,.7],[2000,.9],[2016,1]];
function nlInit(sh){if(!NL.u.nlMap.value){const z=new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat);z.needsUpdate=true;NL.u.nlMap.value=z;
  const g=new THREE.DataTexture(new Uint8Array(180*90*4),180,90,THREE.RGBAFormat);g.magFilter=g.minFilter=THREE.LinearFilter;g.wrapS=THREE.RepeatWrapping;g.needsUpdate=true;NL.u.nlEra.value=g;NL.G=g}
 sh.uniforms.nlMap=NL.u.nlMap;sh.uniforms.nlEra=NL.u.nlEra;sh.uniforms.nlOn=NL.u.nlOn;sh.uniforms.nlSun=window.__ATMU?window.__ATMU.uSun:{value:new THREE.Vector3(1,0,0)};
 sh.vertexShader='varying vec3 vNlW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vNlW=position;')}
const NLF=f=>'uniform sampler2D nlMap,nlEra;uniform float nlOn;uniform vec3 nlSun;varying vec3 vNlW;\n'+f.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(nlOn>0.){ float nt=smoothstep(.06,-.1,dot(normalize(vNlW),nlSun)); if(nt>0.){ float l=texture2D(nlMap,vUv).r; l*=l; float e=texture2D(nlEra,vUv).r*2.;
  totalEmissiveRadiance+=vec3(1.,.73,.4)*min(l*e*1.25,1.)*nt*nlOn; } }`);
function nlTick(){const Y=simY;if(Y<1880||!NL.G){NL.u.nlOn.value=0;return}
 if(!NL.img){NL.img=1;new THREE.TextureLoader().load('tex/lights.jpg',t=>{t.anisotropy=4;NL.u.nlMap.value=t;NL.img=2;NL.k=''},undefined,()=>{NL.img=3})}
 if(NL.img!==2){NL.u.nlOn.value=0;return}
 NL.u.nlOn.value=lerp(.55,1,clamp((cam.alt-2)/10,0,1));
 const k=Math.floor(Y)+(CITY?'c':'');if(k===NL.k)return;NL.k=k;const d=NL.G.image.data,E=pw(NLE,Math.min(Y,2016)),wr=clamp(worldPop(Y)/worldPop(2016),0,1.6);
 let P=null,P16=NL.P16;if(CITY){P=nlCells(Y);if(!P16)P16=NL.P16=nlCells(2016)}
 const v=new Float32Array(180*90);for(let i=0;i<16200;i++)v[i]=E*(P&&P16[i]>0?clamp(P[i]/P16[i],0,1.6):wr);
 for(let j=0;j<90;j++)for(let i=0;i<180;i++){const c=j*180+i;let s=0;for(const[di,dj]of [[1,0],[-1,0],[0,1],[0,-1]])s+=v[clamp(j+dj,0,89)*180+(i+di+180)%180];
  d[c*4]=d[c*4+1]=d[c*4+2]=Math.round(clamp((v[c]*.6+s*.1)/2,0,1)*255);d[c*4+3]=255}
 NL.G.needsUpdate=true}
function nlCells(Y){const P=new Float32Array(180*90),c=CITY;for(let i=0;i<c.n;i++){const p=cityPop(i,Y);if(!p)continue;P[clamp(Math.floor((c.lat[i]+90)/2),0,89)*180+clamp(Math.floor((c.lon[i]+180)/2),0,179)]+=p}return P}
async function loadCloudClim(){if(CLM)return;try{const r=await fetch('tex/clouds.jpg');if(!r.ok)return;const b=await createImageBitmap(await r.blob());const c=document.createElement('canvas');c.width=180;c.height=1080;const x=c.getContext('2d');x.drawImage(b,0,0);const d=x.getImageData(0,0,180,1080).data,m=new Float32Array(180*1080);for(let i=0;i<m.length;i++)m[i]=d[i*4]/255;CLM=m;CLD.key='';cloudTick(1)}catch(e){}}
function cloudPaint(G){if(!CLD)return;const{ci,N,q}=CLD,D=ci.data,nq=q.length-1;
 for(let y=0;y<512;y++){const lat=90-(y+.5)/512*180,gy=clamp((90-lat)/2-.5,0,89),y0=Math.floor(gy),y1=Math.min(89,y0+1),fy=gy-y0;
  for(let x=0;x<1024;x++){let f;if(G){const gx=((x+.5)/1024*180-.5+180)%180,x0=Math.floor(gx),x1=(x0+1)%180,fx=gx-x0;f=(G[y0*180+x0]*(1-fx)+G[y0*180+x1]*fx)*(1-fy)+(G[y1*180+x0]*(1-fx)+G[y1*180+x1]*fx)*fy}else f=clamp(CLD.CB(lat)+.1,.05,.9);
   const i=y*1024+x,v=N[i]-q[clamp(Math.round((1-f)*nq),0,nq)],p=i*4,a=clamp(v/.035,0,1),th=clamp(v/.22,0,1);D[p]=D[p+1]=D[p+2]=165+90*th;D[p+3]=a*(150+105*clamp(v/.1,0,1))}}
 CLD.cx.putImageData(ci,0,0);if(clouds&&clouds.material.map)clouds.material.map.needsUpdate=true}
// repaints the clouds when the month moves on (about every 3 days) or the era crosses 10,000 BC; checked every few seconds
function cloudTick(force){if(!CLD||!CLM)return;const t=performance.now();if(!force&&t-CLD.t<4000)return;CLD.t=t;const now=new Date(),doy=(now-Date.UTC(now.getUTCFullYear(),0,1))/864e5,mf=((doy-15.2)/30.44+12)%12,zon=simY<-10000,key=(zon?'z':'m')+Math.round(mf*10);if(key===CLD.key)return;CLD.key=key;
 const m0=Math.floor(mf),m1=(m0+1)%12,t1=mf-m0,G=new Float32Array(180*90);for(let i=0;i<16200;i++)G[i]=CLM[m0*16200+i]*(1-t1)+CLM[m1*16200+i]*t1;
 if(zon)for(let y=0;y<90;y++){let s=0;for(let x=0;x<180;x++)s+=G[y*180+x];s/=180;for(let x=0;x<180;x++)G[y*180+x]=s}
 cloudPaint(G)}
// ground height samples around a site; a site is rebuilt only when these change (they rarely do: sea level, ice, seafloor toggles)
function siteHS(s){const o=[];for(const a of[-.4,0,.4])for(const c of[-.4,0,.4])o.push(hAt0(s.lat+a,s.lon+c));return o}
function siteHMoved(s){const h=siteHS(s),o=s.hs;s.hs=h;if(!o)return true;for(let i=0;i<9;i++)if(Math.abs(h[i]-o[i])>1e-5)return true;return false}
// lat/lon of every globe vertex, worked out once (the same numbers ll() gives, without making 131,841 arrays per height update)
// the same smooth normals as three.js computeVertexNormals for an indexed mesh, on the typed arrays (several times faster: no Vector3 per corner)
function fastNormals(g){const ix=g.index,pa=g.attributes.position;if(!ix){g.computeVertexNormals();return}const P=pa.array,I=ix.array;let na=g.attributes.normal;if(!na||na.count!==pa.count){na=new THREE.BufferAttribute(new Float32Array(P.length),3);g.setAttribute('normal',na)}const Nn=na.array;Nn.fill(0);
 for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,bx=P[b],by=P[b+1],bz=P[b+2],cx=P[c]-bx,cy=P[c+1]-by,cz=P[c+2]-bz,ax=P[a]-bx,ay=P[a+1]-by,az=P[a+2]-bz,nx=cy*az-cz*ay,ny=cz*ax-cx*az,nz=cx*ay-cy*ax;
  Nn[a]+=nx;Nn[a+1]+=ny;Nn[a+2]+=nz;Nn[b]+=nx;Nn[b+1]+=ny;Nn[b+2]+=nz;Nn[c]+=nx;Nn[c+1]+=ny;Nn[c+2]+=nz}
 for(let i=0;i<Nn.length;i+=3){const x=Nn[i],y=Nn[i+1],z=Nn[i+2],l=Math.sqrt(x*x+y*y+z*z);if(l>0){Nn[i]=x/l;Nn[i+1]=y/l;Nn[i+2]=z/l}}na.needsUpdate=true}
let GLL=null;function globeLL(){if(GLL)return GLL;const n=DIRS.length/3;GLL=new Float64Array(n*2);for(let i=0;i<n;i++){const q=ll(DIRS[i*3],DIRS[i*3+1],DIRS[i*3+2]);GLL[i*2]=q[0];GLL[i*2+1]=q[1]}return GLL}
function updGlobeHeights(){const p=globeGeo.attributes.position.array,L=globeLL();for(let i=0;i<p.length/3;i++){const x=DIRS[i*3],y=DIRS[i*3+1],z=DIRS[i*3+2];const la=L[i*2],lo=L[i*2+1];let r=R+hAt0(la,lo);if(SEAFLOOR&&r<R){r-=sdAt(la,lo)}p[i*3]=x*r;p[i*3+1]=y*r;p[i*3+2]=z*r}globeGeo.attributes.position.needsUpdate=true;fastNormals(globeGeo);
 for(const s of S)if(s.built&&siteHMoved(s))s.dirty=true;if(HRP){const P=HRP;HRP=null;hrBuild(P.c,P.ci,P.cj)}}

// geometry library
const BASE={};
function prismGeo(){const A0=[-.5,0,.5],B0=[-.5,0,-.5],C0=[-.5,1,0],A1=[.5,0,.5],B1=[.5,0,-.5],C1=[.5,1,0];const t=[A0,B0,C0,A1,C1,B1,A0,C0,C1,A0,C1,A1,B0,B1,C1,B0,C1,C0];const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(t.flat()),3));g.computeVertexNormals();return g}
function initGeo(){const L={box:new THREE.BoxGeometry(1,1,1).translate(0,.5,0),cyl:new THREE.CylinderGeometry(.5,.5,1,12).translate(0,.5,0),cyl6:new THREE.CylinderGeometry(.5,.5,1,6).translate(0,.5,0),cone:new THREE.ConeGeometry(.5,1,10).translate(0,.5,0),pyr:new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(Math.PI/4).translate(0,.5,0),dome:new THREE.SphereGeometry(.5,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,2,1),ball:new THREE.SphereGeometry(.5,10,8).translate(0,.5,0),prism:prismGeo(),plane:new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2)};
 for(const k in L){const g=L[k].index?L[k].toNonIndexed():L[k];if(!g.attributes.normal)g.computeVertexNormals();BASE[k]=g}}
function merge(list){let n=0;for(const p of list)n+=p.g.attributes.position.count;
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),nm=new THREE.Matrix3();let o=0;
 for(const p of list){const P=p.g.attributes.position.array,Nn=p.g.attributes.normal.array,c=p.c,e=p.m.elements;nm.getNormalMatrix(p.m);const ne=nm.elements;
  for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];pos[o]=e[0]*x+e[4]*y+e[8]*z+e[12];pos[o+1]=e[1]*x+e[5]*y+e[9]*z+e[13];pos[o+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
   const a=Nn[i],b=Nn[i+1],d=Nn[i+2];let nx=ne[0]*a+ne[3]*b+ne[6]*d,ny=ne[1]*a+ne[4]*b+ne[7]*d,nz=ne[2]*a+ne[5]*b+ne[8]*d;const l=Math.hypot(nx,ny,nz)||1;
   nor[o]=nx/l;nor[o+1]=ny/l;nor[o+2]=nz/l;col[o]=c.r;col[o+1]=c.g;col[o+2]=c.b;o+=3}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeBoundingSphere();return g}
const bMat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});

