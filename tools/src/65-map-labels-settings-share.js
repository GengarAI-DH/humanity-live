// ---- compact screen: details and extra buttons fold away ----
(function(){const hm=LS.get('hl_mini'),rm=LS.get('hl_rmini');document.body.classList.toggle('mini',hm===null?MOBILE:hm==='1');document.body.classList.toggle('rmini',rm===null?true:rm==='1');
 const sync=()=>{$('hudT').textContent=document.body.classList.contains('mini')?'▸':'▾';$('rotT').textContent=document.body.classList.contains('rmini')?'⋯':'×'};sync();
 $('hudT').onclick=e=>{e.stopPropagation();const on=!document.body.classList.contains('mini');document.body.classList.toggle('mini',on);LS.set('hl_mini',on?'1':'0');sync()};
 $('rotT').onclick=()=>{const on=!document.body.classList.contains('rmini');document.body.classList.toggle('rmini',on);LS.set('hl_rmini',on?'1':'0');sync()}})();
// ---- continent, ocean and region names when zoomed out, as they were at the time ----
let BIGL=[],bigEl=null;(async()=>{try{const j=await (await fetch('regions.json')).json();BIGL=j.labels||[]}catch(e){}})();
const _bl=new THREE.Vector3(),_bc=new THREE.Vector3();let blT=0,blOff=false,blMs=0;
// no layout reads per frame: label sizes are measured once per label set (and every 2 s for late fonts); setting read once a second
function updBigLabels(){if(!bigEl){bigEl=document.createElement('div');bigEl.id='bigL';document.body.appendChild(bigEl)}
 const now=performance.now();if(now-blT>1000){blT=now;blOff=LS.get('hl_bigl')==='0'||document.body.classList.contains('stream')}
 const show=cam.alt>28&&BIGL.length&&!blOff;if(!show){if(bigEl.childElementCount)bigEl.innerHTML='';bigEl._k='';return}
 const op=Math.min(1,(cam.alt-28)/20),Y=simY,live=BIGL.filter(l=>Y>=l[3]&&Y<l[4]),key=live.map(l=>l[0]).join('|');
 if(bigEl._k!==key){bigEl._k=key;bigEl.innerHTML=live.map(l=>`<span class="${l[5]}" title="${esc(l[6]||'')}">${esc(l[0])}</span>`).join('');blMs=0}
 _bc.copy(camera.position).normalize();const kids=bigEl.children;if(now-blMs>2000){blMs=now;for(const el of kids){el._w=el.offsetWidth;el._h=el.offsetHeight}}const pk=Y<-5e6?Math.round(Y/2e4):0;
 for(let i=0;i<live.length;i++){const l=live[i],el=kids[i];if(!el)continue;if(l._pk!==pk||!l._v){l._pk=pk;const p=Y<-5e6?paleoPos(l[1],l[2],Y):[l[1],l[2]];l._v=v3(p[0],p[1],R+1.5)}const v=_bl.copy(l._v);const f=v.dot(_bc)/(R+1.5);
  if(f<.25){el._o='0';if(el.style.opacity!=='0')el.style.opacity=0;continue}v.project(camera);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;el._x=x;el._y=y;el.style.left=x+'px';el.style.top=y+'px';el._o=(op*Math.min(1,(f-.25)/.25)).toFixed(2);el.style.opacity=el._o}
 bigEl._live=live;const bx=[];for(const kd of 'cor')for(let i=0;i<live.length;i++){const el=kids[i];if(!el||live[i][5]!==kd||el._o==='0')continue;const hw=(el._w||0)/2,hh=(el._h||0)/2,r={left:el._x-hw,right:el._x+hw,top:el._y-hh,bottom:el._y+hh};if(bx.some(b=>r.left<b.right+6&&r.right>b.left-6&&r.top<b.bottom+2&&r.bottom>b.top-2)){el.style.opacity=0;continue}bx.push(r)}}
const LBLK={c:'Landmass',o:'Ocean or sea',r:'Region'};
function showRegion(l){const rows=[['What it is',LBLK[l[5]]||'Place'],['When',`${fmtY(Math.max(l[3],-71.25e6))} to ${l[4]>=2100?'today and beyond':fmtY(l[4])}`]];if(l[6])rows.push(['About',l[6]]);if(simY<-5e6)rows.push(['Today',placeName(v3(l[1],l[2],1))||'—']);showWikiThing(l[0],rows,l[7]||l[0]);
 const b=document.createElement('button');b.textContent='Fly closer';b.onclick=()=>{stopAuto();const p=simY<-5e6?paleoPos(l[1],l[2],simY):[l[1],l[2]];flyTo(v3(p[0],p[1],1),Math.max(8,cam.alt/3));closeSheets()};$('wiki').querySelector('.btns').prepend(b)}
function labelAt(x,y){const hit=el=>{const r=el.getBoundingClientRect();if(!r.width)return 1e9;const dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom);return dx*dx+dy*dy};
 if(bigEl&&bigEl._live&&cam.alt>28){let bl=null,bd=20*20;const k=bigEl.children;for(let i=0;i<k.length;i++){if(+k[i].style.opacity<.3)continue;const d=hit(k[i]);if(d<bd){bd=d;bl=bigEl._live[i]}}if(bl){showRegion(bl);return true}}
 for(const c in KLBL){const d=KLBL[c].d;if(d.style.display==='none')continue;if(hit(d)<16*16){const o=CC[c];showWikiThing(countryName(c,simY),[['What it is','A country'],['Continent',{AF:'Africa',AS:'Asia',EU:'Europe',NA:'North America',SA:'South America',OC:'Oceania',AN:'Antarctica'}[o.ct]||'—'],['Year',fmtY(Math.round(simY))]],countryName(c,simY));return true}}
 if(moon&&cam.alt>28){_v.copy(moon.position).project(camera);if(_v.z<1){const sx=(_v.x+1)/2*innerWidth,sy=(1-_v.y)/2*innerHeight,rr=Math.max(26,6.8/moon.position.distanceTo(camera.position)*innerHeight*1.1);if((sx-x)**2+(sy-y)**2<rr*rr){showWikiThing('The Moon',[['Distance','about 384,400 km (shown closer here so it fits on screen)'],['Size','3,474 km across, about a quarter of Earth'],['Orbit','once around Earth every 27.3 days; it sits where the real Moon is right now'],['Fact',simY<-5e6?'The Moon was a little closer back then: it drifts away about 3.8 cm a year':'The same side always faces Earth']],'Moon');return true}}
  const hitP=(v,rr)=>{if(!v||hidByEarth(v))return false;_v.copy(v).project(camera);if(_v.z>1)return false;return(((_v.x+1)/2*innerWidth)-x)**2+(((1-_v.y)/2*innerHeight)-y)**2<rr*rr};
  if(sunSpr&&hitP(sunSpr.position,40)){showWikiThing('The Sun',[['Distance','about 150 million km (light takes 8 minutes 20 seconds to reach Earth)'],['Size','109 times as wide as Earth'],['Where','Shown where the real Sun is right now; it lights the globe the same way'],['Fact',simY<-5e6?'The Sun was about 0.5% dimmer back then; stars slowly brighten as they age':'It holds 99.8% of all the mass in the solar system']],'Sun');return true}
  for(const k in PLAN){const P=PLAN[k];if(hitP(P.m.position,26)){showWikiThing(k,[['What it is','A planet, shown where it really is in the sky right now'],['Distance from Earth now',`about ${Math.round(P.au*149.6).toLocaleString('en-US')} million km`],['Fact',PLE[k][13]],['Note','Planets are drawn much brighter and closer than real so you can find them']],k==='Mercury'?'Mercury (planet)':k==='Venus'?'Venus':k==='Mars'?'Mars':k==='Jupiter'?'Jupiter':'Saturn');return true}}}
 return false}

// ---- settings ----
function openSettings(){const B=document.body.classList,rows=[
 ['Name tags','Labels on people, animals and places',()=>$('tags').classList.contains('on'),()=>$('tags').click()],
 ['Map names','Continent, ocean and region names when zoomed out',()=>LS.get('hl_bigl')!=='0',()=>LS.set('hl_bigl',LS.get('hl_bigl')==='0'?'1':'0')],
 ['Wildlife moments','A short note when an animal near you hunts or fights (at most every 90 s)',()=>LS.get('hl_wpop')!=='0',()=>LS.set('hl_wpop',LS.get('hl_wpop')==='0'?'1':'0')],
 ['Spin the globe','Earth slowly turns when zoomed out and nobody is touching it',()=>LS.get('hl_spin')!=='0',()=>LS.set('hl_spin',LS.get('hl_spin')==='0'?'1':'0')],
 ['Clouds','',()=>$('cld').classList.contains('on'),()=>$('cld').click()],
 ['Sound','Wind, sea, city sounds and music',()=>$('snd').textContent!=='🔇',()=>$('snd').click()],
 ['Battery saver','Simpler graphics so phones stay cool',()=>LITE,()=>{LITE=!LITE;LS.set('hl_lite',LITE?'1':'0');applyLite()}],
 ['Card pop-ups','Show a note when you find a new card',()=>LS.get('hl_cpop')!=='0',()=>LS.set('hl_cpop',LS.get('hl_cpop')==='0'?'1':'0')],
 ['Compact date panel','Hide the extra lines under the date',()=>B.contains('mini'),()=>$('hudT').click()],
 ['All side buttons','Show rotate, favorite, clouds and sound buttons',()=>!B.contains('rmini'),()=>$('rotT').click()],
 ['Temperature in °F','Off shows °C',()=>UNIT()==='F',()=>LS.set('hl_unit',UNIT()==='F'?'C':'F')]];
 $('setBody').innerHTML=rows.map((r,i)=>`<div class="setrow"><div>${esc(r[0])}${r[1]?`<span class="sm">${esc(r[1])}</span>`:''}</div><button data-i="${i}" class="${r[2]()?'on':''}">${r[2]()?'On':'Off'}</button></div>`).join('')+`<div class="btns" style="margin-top:12px"><button id="setTour">Show me around again</button>${LS.get('hl_admin')?'<button id="setTM">⏳ Time machine</button>':''}<button id="setPriv">Privacy</button></div><div class="sm" style="margin-top:10px"><a class="p" href="/privacy" target="_blank" rel="noopener">Privacy policy</a> · <a class="p" href="/terms" target="_blank" rel="noopener">Terms of use</a></div>`;
 $('setBody').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{rows[+b.dataset.i][3]();setTimeout(openSettings,60)});$('setTour').onclick=()=>{closeSheets();runTour(0)};$('setPriv').onclick=showPrivacy;if($('setTM'))$('setTM').onclick=openTimeMachine;openSheet('shSet')}

// ---- share the exact view: a link that opens at this spot and height ----
function shareView(){const p=ll(cam.t.x,cam.t.y,cam.t.z),pl=placeName(cam.t)||'',url=`${SITE}/?v=${p[0].toFixed(3)},${p[1].toFixed(3)},${cam.alt.toFixed(2)}`,text=`${$('year').textContent}${pl?' · '+pl:''}, live in Humanity, Live`;
 track('share_view');if(navigator.share)navigator.share({title:'Humanity, Live',text,url}).catch(()=>{});else{try{navigator.clipboard.writeText(text+' '+url);toast('Link copied')}catch(e){toast(esc(url),8000)}}}
(function(){const m=/[?&]v=(-?[\d.]+),(-?[\d.]+),([\d.]+)/.exec(location.search);if(!m)return;const go=()=>{try{cam.t.copy(v3(+m[1],+m[2],1));cam.alt=Math.min(420,Math.max(.12,+m[3]));cam.fly=null}catch(e){}};setTimeout(go,1500);setTimeout(go,6000)})();
function updLive(dt){govern(dt);updRealWx(dt);fxCheck(dt);try{updWonders(dt)}catch(e){}updWxPill(dt);if(HEAT)HEAT.visible=cam.alt>15;updMusic(dt);director(dt);if(Math.random()<dt)checkBadges()}


