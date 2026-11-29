// ================== play as an animal: steer a real wild animal of this era and place, and live its day ==================
// It stays the same simulated animal: other animals still hunt, flee from or ignore it by the same sourced interaction rules.
let PLAY=null,PLAYC=null,PIN={x:0,y:0,run:false},PHUN=1,PT0=0,pKeys={};
function playable(a){return !!(a&&a.zo&&a.sp&&a.sp.hab==='l'&&!a.sp.hom&&!a.dom&&!a.dead&&WA.includes(a))}
function playAs(){const a=PLAYC;if(!playable(a))return toast('That animal has wandered off. Tap another one.');closeTip();closeSheets();PLAY=a;followAni=a;followId=null;cam.fly=null;cam.tour=false;
 const L=lenOf(a.type)||2;cam.alt=clamp(.18+L*.05,.22,1.6);PHUN=a.fed>simT()?1:.7;PT0=performance.now();a.prey=null;a.flee=null;a.sleep=false;
 document.body.classList.add('playing');playUI();track&&track('play_animal')}
function simT(){return performance.now()/1000}
function playStop(msg){if(!PLAY)return;const a=PLAY;PLAY=null;if(followAni===a)followAni=null;a.run=0;document.body.classList.remove('playing');const u=$('playUI');if(u)u.remove();if(msg)toast(msg,6000)}
function playUI(){let u=$('playUI');if(u)u.remove();u=document.createElement('div');u.id='playUI';const sp=PLAY.sp,pred=!!sp.pred;
 u.innerHTML=`<div class="pTop"><b>${esc(sp.n)}</b><span class="sm">${esc([dietOf(PLAY.type),sizeTxt(PLAY.type)].filter(Boolean).join(' · '))}</span>${eatsOf(PLAY.type)?`<span class="sm">${esc(eatsOf(PLAY.type).t)}</span>`:''}<div class="pBar"><i id="pHun"></i></div><span class="sm" id="pMsg">Hunger</span></div>
 <div id="pStick"><i></i></div><div class="pBtns"><button id="pEat">${pred?'🦷 Attack':'🌿 Graze'}</button><button id="pRun">🏃 Run</button><button id="pExit">✕ Stop</button></div>`;document.body.appendChild(u);
 const st=$('pStick'),kn=st.firstChild;let tid=null;const mv=(cx,cy)=>{const r=st.getBoundingClientRect(),dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2),m=Math.hypot(dx,dy),R0=r.width/2-14,k=m>R0?R0/m:1;kn.style.transform=`translate(${dx*k}px,${dy*k}px)`;PIN.x=dx*k/R0;PIN.y=-dy*k/R0};
 const end=()=>{tid=null;PIN.x=PIN.y=0;kn.style.transform=''};
 st.addEventListener('pointerdown',e=>{tid=e.pointerId;st.setPointerCapture(e.pointerId);mv(e.clientX,e.clientY);e.preventDefault();e.stopPropagation()});
 st.addEventListener('pointermove',e=>{if(e.pointerId===tid){mv(e.clientX,e.clientY);e.preventDefault()}});st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 $('pRun').onclick=()=>{PIN.run=!PIN.run;$('pRun').classList.toggle('on',PIN.run)};$('pExit').onclick=()=>playStop();$('pEat').onclick=playEat}
addEventListener('keydown',e=>{if(!PLAY||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;pKeys[e.key.toLowerCase()]=1;if(e.key===' '){playEat();e.preventDefault()}if(e.key==='Escape')playStop()});
addEventListener('keyup',e=>{pKeys[e.key.toLowerCase()]=0});
// turn the joystick (relative to the camera) into a target point in the animal's local ground frame
const _plF=new THREE.Vector3(),_plR=new THREE.Vector3(),_plU=new THREE.Vector3();
function playSteer(a,z,T){a.sleep=false;a.flee=null;a.prey=null;a.ixB=null;a.eat=a.eat>T&&a.pGraze?a.eat:0;
 let jx=PIN.x+(pKeys.d||pKeys.arrowright?1:0)-(pKeys.a||pKeys.arrowleft?1:0),jy=PIN.y+(pKeys.w||pKeys.arrowup?1:0)-(pKeys.s||pKeys.arrowdown?1:0);const m=Math.hypot(jx,jy);
 if(m<.15||a.eat>T){a.tx=a.x;a.tz=a.zz;a.w=.15;a.run=0;return}if(m>1){jx/=m;jy/=m}
 _plU.set(a.wx||z.o[0],a.wy||z.o[1],a.wz||z.o[2]).normalize();_plF.copy(cam.t).multiplyScalar(R).sub(camera.position);_plF.addScaledVector(_plU,-_plF.dot(_plU));if(_plF.lengthSq()<1e-9)_plF.set(z.so[0],z.so[1],z.so[2]);_plF.normalize();_plR.crossVectors(_plF,_plU);
 const wx=_plF.x*jy+_plR.x*jx,wy=_plF.y*jy+_plR.y*jx,wz=_plF.z*jy+_plR.z*jx,ex=wx*z.e[0]+wy*z.e[1]+wz*z.e[2],sz=wx*z.so[0]+wy*z.so[1]+wz*z.so[2],l=Math.hypot(ex,sz)||1;
 let tx=a.x+ex/l*.05,tz=a.zz+sz/l*.05;if(Math.hypot(tx,tz)>1.9){tx=a.x;tz=a.zz}
 const g=gY(z,tx,tz);if(g===null||gH(z,tx,tz)<0){a.tx=a.x;a.tz=a.zz;a.w=.15;$('pMsg')&&($('pMsg').textContent='Water ahead: this animal stays on land');return}
 a.tx=tx;a.tz=tz;a.ty=g;a.w=0;a.run=(PIN.run||pKeys.shift)&&PHUN>.08?1:0}
function playEat(){const a=PLAY;if(!a)return;const z=a.zo,T=performance.now()/1000;
 if(!a.sp.pred){a.eat=T+6;a.pGraze=1;PHUN=Math.min(1,PHUN+.25);return playMsg('Grazing…')}
 const L=lenOf(a.type)||2;let best=null,bd=.035;for(const b of WA){if(b===a||b.zo!==z||b.dead||b.sp.hab!=='l')continue;const d=Math.hypot(b.x-a.x,b.zz-a.zz);if(d<bd&&(lenOf(b.type)||1)<L*1.1){bd=d;best=b}}
 if(!best)return playMsg('Nothing close enough. Get right next to an animal smaller than you.');
 const df=typeof DEFEND==='function'&&DEFEND(best);if(df&&Math.random()<.6){a.hurt=T+8;best.fight=T+5;return playMsg(`The ${best.sp.n.toLowerCase()} fights back!`)}
 if(Math.random()<.45){best.dead=1;best.deadAt=T;best.respawn=T+90;a.eat=T+8;a.pGraze=1;a.fed=T+120;PHUN=1;return playMsg(`You caught ${art(best.sp.n)} ${best.sp.n.toLowerCase()}!`)}
 best.flee=a;best.w=0;playMsg(`The ${best.sp.n.toLowerCase()} got away. Chase it!`)}
function playMsg(t){const m=$('pMsg');if(m){m.textContent=t;clearTimeout(playMsg.t);playMsg.t=setTimeout(()=>{if($('pMsg'))$('pMsg').textContent='Hunger'},3500)}}
function updPlay(dt){if(!PLAY)return;const a=PLAY;if(a.dead){const k=WA.find(b=>b.eat>performance.now()/1000&&b.sp.pred&&b.zo===a.zo&&Math.hypot(b.x-a.x,b.zz-a.zz)<.05);return playStop(k?`Your ${a.sp.n.toLowerCase()} was caught by ${art(k.sp.n)} ${k.sp.n.toLowerCase()}. Nature is hard.`:`Your ${a.sp.n.toLowerCase()} didn't make it.`)}
 if(a.wx===undefined&&performance.now()-PT0>3000)return playStop('You wandered out of the area. Tap another animal to play again.');
 PHUN=Math.max(0,PHUN-dt/(a.run?150:300));const h=$('pHun');if(h){h.style.width=(PHUN*100).toFixed(1)+'%';h.style.background=PHUN<.25?'#ef5350':PHUN<.5?'#f5c542':'#4caf50'}
 if(PHUN<=0&&!playMsg.starve){playMsg.starve=1;playMsg(a.sp.pred?'Starving: you are too weak to run. Hunt!':'Starving: find a quiet spot and graze.')}if(PHUN>.1)playMsg.starve=0}
// earning: spotting animals, and being there when an event happens
let cSpotT=0;async function cardSpot(type){try{if(CARDS&&CME){const id='an-'+cslug(type)+'-'+cSeasonNow()[0];if(CARDS.by[id])cardFound(id)}}catch(e){}if(!LIVE||!CARDS||!CME||!CME.spotsLeft||performance.now()-cSpotT<4000)return;const se=cSeasonNow()[0],cid='an-'+cslug(type)+'-'+se;if(!CARDS.by[cid]||CME.cards[cid])return;cSpotT=performance.now();
 const r=await cApi('spot',{cid});if(r.ok){CME=r;if(r.got&&r.got.length)cNote(r.got[0],'You spotted a card')}}
function cNote(cid,what){$('cDot').classList.add('on');if(LS.get('hl_cpop')==='0')return;const c=CARDS.by[cid];if(!c)return;toast(`🃏 ${what}: <b>${esc(c[3])}</b> · ${C_RN[c[4]]} #${cSer(cid).toLocaleString('en-US')}<br><span class="sm">Tap to see it</span>`,4000,()=>cBig(cid))}
async function cardWitness(title){if(!LIVE)return;if(!CARDS)await cLoad();if(!CARDS)return;const cid='ev-'+cslug(title);if(!CARDS.by[cid]||(CME&&CME.cards[cid]))return;
 setTimeout(async()=>{const r=await cApi('witness',{cid});if(r.ok){CME=r;CFOUND[cid]=1;cSaveFound();cNote(cid,'You were there')}},8000)}

