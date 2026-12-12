/* ---------- beta extras ---------- */
const CHANGES=/*CHANGES*/[];
const BETA_V=CHANGES.length;
const IC={
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
 tool:'<path d="M14.5 6.5a4 4 0 0 0-5.6 5L3.5 17a1.8 1.8 0 0 0 2.5 2.5l5.5-5.4a4 4 0 0 0 5-5.6l-2.5 2.5-2.4-.6-.6-2.4z"/>',
 map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 wave:'<path d="M2 12c3 0 3-3 6-3s3 3 6 3 3-3 6-3 2 1 2 1"/><path d="M2 18c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/>',
 box:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="4" cy="20" r="1.5"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 fwd:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 halt:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'};
const ic=(k,st='')=>`<svg class="ic" viewBox="0 0 24 24"${st?` style="${st}"`:''} aria-hidden="true">${IC[k]}</svg>`;
const wkKey=(t=Date.now())=>dk(monday(t));
const nowH=()=>new Date().getHours();
const disc=()=>!!S.discreet;
function initX(){S.plans=S.plans||[["I'm bored at home after 9 PM","get out for a walk or call someone. Don't sit in it."],["a mate offers me a smoke","say \"nah, I'm good\" and change the subject. No speech needed."],["I can't sleep","get up, do Wind down in Tools, no scrolling."],["I'm stressed after a long day","train, shower or eat something real before deciding anything."]];
 S.reviews=S.reviews||{};S.chal=S.chal||{};S.tonight=S.tonight||{};S.toolsUsed=S.toolsUsed||[]}
initX();
const useTool=k=>{if(!S.toolsUsed.includes(k)){S.toolsUsed.push(k);save()}};

/* sheet upgrades: close button, swipe down, escape */
const _sheet=sheet;
sheet=function(html,bind){_sheet(`<button class="sx" data-close aria-label="Close">${ic('x')}</button>`+html,bind);const s=$('#sheetIn');s.scrollTop=0}
;(()=>{const s=$('#sheetIn');let y0=null,dy=0;
 s.addEventListener('touchstart',e=>{y0=s.scrollTop<=0?e.touches[0].clientY:null;dy=0},{passive:true});
 s.addEventListener('touchmove',e=>{if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy>0){s.style.transform=`translateY(${dy*.8}px)`;s.style.transition='none'}},{passive:true});
 s.addEventListener('touchend',()=>{if(y0===null)return;s.style.transition='transform .35s var(--ease)';if(dy>110){s.style.transform='translateY(100%)';setTimeout(()=>{closeSheet();s.style.transform='';s.style.transition=''},250)}else s.style.transform='';y0=null});
 addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()})})();

/* toast with undo */
function toastUndo(msg,undo){const t=$('#toast');t.innerHTML=esc(msg)+'<button id="tUndo">Undo</button>';t.classList.add('on');clearTimeout(tt);$('#tUndo').onclick=()=>{undo();t.classList.remove('on')};tt=setTimeout(()=>t.classList.remove('on'),4200)}

/* what's new */
function whatsNew(){S.seenNew=BETA_V;save();sheet(`<p class="lbl">Clearing Beta</p><h2 style="margin-top:4px">${CHANGES.length} things that are new</h2><p class="mute" style="margin-top:8px;font-size:15px">This is a test copy. It keeps its own data, so nothing here touches the Clearing app you already use.</p><ol class="newl">${CHANGES.map((c,i)=>`<li><b>${i+1}</b><span>${esc(c)}</span></li>`).join('')}</ol><button class="btn press" data-close style="margin-top:18px">Let's go</button>`)}

/* hero: chip ring, unit toggle, count-up, week strip */
function chipSet(d){const c=$('#dayChip'),dd=el()/DAY,nx=STOPS.find(s=>s[0]>dd),pv=[...STOPS].reverse().find(s=>s[0]<=dd);
 const p=nx?Math.round((dd-(pv?pv[0]:0))/(nx[0]-(pv?pv[0]:0))*100):100,k=d+'|'+p;if(c.dataset.k===k)return;c.dataset.k=k;
 c.innerHTML=`<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2.4"/><circle cx="10" cy="10" r="8" fill="none" stroke="#ffb48a" stroke-width="2.4" stroke-linecap="round" pathLength="100" stroke-dasharray="${p} 100"/></svg>Day ${d+1}`;
 c.setAttribute('aria-label',`Day ${d+1}`+(nx?`, ${p}% of the way to ${nx[1]}`:''));c.title=nx?`${p}% of the way to ${nx[1]}`:''}
$('#dayChip').addEventListener('click',()=>{const dd=el()/DAY,nx=STOPS.find(s=>s[0]>dd);if(!nx)return;const left=nx[0]-dd;toast(`${left<1?Math.ceil(left*24)+'h':Math.ceil(left)+(Math.ceil(left)===1?' day':' days')} to ${nx[1]}`)});
$('#bigN').closest('.big').addEventListener('click',()=>{if(cut())return;BU=(BU+1)%3;S.bigUnit=BU;save();$('#bigN').dataset.v='';tick();buzz()});
BU=S.bigUnit||0;
const _tick=tick;
tick=function(){_tick();const b=$('#bigN'),n=b.textContent.length;b.style.fontSize=n>5?'64px':n>4?'78px':n>3?'96px':'';if(disc())$('#bigL').textContent=$('#bigL').textContent.replace(' clean','');
 const k=today();if(BX.day!==k){BX.day=k;renderStrip();renderToday()}}
const BX={day:''};
function countUp(){if(cut()||BU||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=$('#bigN'),to=parseInt(b.textContent)||0;if(to<2)return;const t0=performance.now();
 const f=t=>{const p=Math.min(1,(t-t0)/900),e=1-Math.pow(1-p,3);b.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f);else b.textContent=b.dataset.v};requestAnimationFrame(f)}
function dayClean(k){const st=dk(startDay());if(k<st||k>today())return false;return !useSet().has(k)||k===dk(new Date(S.firstQuit||S.quit))&&!S.slips.length&&!S.uses.length}
function renderStrip(){const w=$('#wStrip');if(!w)return;if(cut()){w.style.display='none';return}w.style.display='flex';const m=monday(Date.now()),t=today();let h='';
 for(let i=0;i<7;i++){const d=new Date(m);d.setDate(m.getDate()+i);const k=dk(d),cls=[k<=t&&dayClean(k)&&k!==dk(new Date(S.quit))?'c':'',S.checkins[k]?.mood?'ck':'',k===t?'t':''].join(' ');h+=`<i class="${cls}" title="${DNL[i]}">${DN[i]}</i>`}
 w.innerHTML=h}

/* today: quick actions, focus, tonight, review, challenge */
function renderQA(){const c=S.checkins[today()]?.mood;
 $('#qa').innerHTML=[['ci',c?'check':'heart',c?'Checked in':'Check in',c],['win','star','Log a win'],['tools','tool','Tools'],['plans','map','My plans']].map(([k,i,l,d])=>`<button class="press ${d?'done':''}" data-qa="${k}">${ic(i)}<span>${l}</span></button>`).join('')}
$('#qa').addEventListener('click',e=>{const b=e.target.closest('[data-qa]');if(!b)return;buzz();const k=b.dataset.qa;
 if(k==='ci')$('#checkin').scrollIntoView({behavior:'smooth',block:'center'});
 if(k==='win')winSheet();if(k==='tools')location.hash='tools';if(k==='plans')plansSheet()});
function winSheet(){const t0=new Date().toDateString(),done=new Set(S.wins.filter(w=>new Date(w.t).toDateString()===t0).map(w=>w.x));
 sheet(`<p class="lbl">Into the jar</p><h2 style="margin-top:4px">What went right today?</h2><div class="qg" id="wsG">${QW.map(q=>`<button class="press ${done.has(q)?'done':''}" data-w="${esc(q)}"${done.has(q)?' disabled':''}>${ic(done.has(q)?'check':'plus')}${esc(q)}</button>`).join('')}</div><div class="in"><input id="wsIn" placeholder="Or type your own" aria-label="Your own win"><button class="add press" id="wsAdd" aria-label="Add win">${ic('plus')}</button></div>`,()=>{
  const add=x=>{addWinU(x);closeSheet()};
  $('#wsG').onclick=e=>{const b=e.target.closest('[data-w]');if(b&&!b.disabled)add(b.dataset.w)};
  $('#wsAdd').onclick=()=>{const x=$('#wsIn').value.trim();if(x)add(x)};$('#wsIn').onkeydown=e=>{if(e.key==='Enter')$('#wsAdd').click()}})}
function addWinU(x){S.wins.push({t:Date.now(),x});save();renderJar(true);buzz();chime(false);renderBadges();toastUndo('Into the win jar',()=>{const i=S.wins.findIndex(w=>w.x===x&&Date.now()-w.t<6e4);if(i>=0){S.wins.splice(i,1);save();renderJar(false);renderMeX()}})}
const FOCUS=['Get outside every morning','Move my body four times','In bed by 11 on school or work nights','Say no once, out loud','Do Friday night differently','Message one friend each day','Cook three real meals','Less scrolling, more doing'];
function renderFocus(){const f=S.focus&&S.focus.wk===wkKey()?S.focus.t:'';
 $('#focusW').innerHTML=f?`<button class="focus press" id="focusB">${ic('flag')}<span style="flex:1"><small>This week's focus</small><b>${esc(f)}</b></span></button>`:`<button class="focus press" id="focusB" style="border-style:dashed">${ic('flag')}<span style="flex:1"><small>One thing for this week</small><b>Pick a focus</b></span></button>`;
 $('#focusB').onclick=()=>focusSheet(wkKey())}
function focusSheet(wk,after){const cur=S.focus&&S.focus.wk===wk?S.focus.t:'';
 sheet(`<p class="lbl">Weekly focus</p><h2 style="margin-top:4px">One thing this week</h2><p class="mute" style="margin-top:8px;font-size:15px">Small and doable beats big and vague. It shows up on Today all week.</p><div class="chips" id="fcC">${FOCUS.map(f=>`<button class="${f===cur?'on':''}">${esc(f)}</button>`).join('')}</div><input class="f" id="fcIn" placeholder="Or write your own" style="margin-top:14px" value="${FOCUS.includes(cur)?'':esc(cur)}"><button class="btn press" id="fcOk" style="margin-top:16px">Set my focus</button>`,()=>{
  let pick=cur;$('#fcC').onclick=e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#fcC button').forEach(x=>x.classList.toggle('on',x===b));pick=b.textContent;$('#fcIn').value=''};
  $('#fcOk').onclick=()=>{const t=$('#fcIn').value.trim()||pick;if(!t)return toast('Pick one first');S.focus={wk,t};save();closeSheet();renderFocus();toast('Focus set');after&&after()}})}
const TONIGHT=['Gym or sport','Gaming with mates','Cook dinner','A film','Early night','Go for a walk'];
function renderTonight(){const c=$('#tonight'),h=nowH(),on=!cut()&&h>=16;c.style.display=on?'':'none';if(!on)return;const t=S.tonight[today()];
 if(!t){c.innerHTML=`<p class="lbl">Tonight</p><h3 style="font:400 22px/1.2 Sora,sans-serif;margin-top:8px">Evenings are when it pulls hardest. What's the plan?</h3><div class="chips" id="tnC">${TONIGHT.map(x=>`<button>${esc(x)}</button>`).join('')}</div>`;
  $('#tnC').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.tonight[today()]={p:b.textContent};save();buzz();renderTonight();toast('Plan set. Future you says thanks.')};return}
 c.innerHTML=`<div class="row between"><p class="lbl">Tonight's plan</p><button class="link" id="tnE" style="min-height:0">Change</button></div><h3 style="font:400 24px/1.2 Sora,sans-serif;margin-top:8px">${esc(t.p)}</h3>${t.done?`<p class="streakline" style="margin-top:12px">${ic('check','width:18px;height:18px')}Done. That's a clear evening.</p>`:`<button class="btn mint press" id="tnD" style="margin-top:16px">I did it</button>`}`;
 $('#tnE').onclick=()=>{delete S.tonight[today()];save();renderTonight()};
 if(!t.done)$('#tnD').onclick=()=>{t.done=1;S.wins.push({t:Date.now(),x:'Stuck to tonight\'s plan: '+t.p});save();celebrate($('#tonight'));renderTonight();renderJar(false);renderBadges()}}
function reviewWk(){const d=new Date().getDay();return d===0?wkKey():d===1?wkKey(Date.now()-7*DAY):null}
function weekStats(wk){const m=new Date(wk+'T00:00:00'),e=new Date(m);e.setDate(m.getDate()+7);const a=+m,b=+e,inW=t=>t>=a&&t<b;let clean=0;
 for(let i=0;i<7;i++){const d=new Date(m);d.setDate(m.getDate()+i);const k=dk(d);if(dayClean(k)&&k<today())clean++}
 const cis=Object.keys(S.checkins).filter(k=>inW(new Date(k+'T12:00:00').getTime())).map(k=>S.checkins[k]),moods=cis.filter(c=>c.mood).map(c=>c.mood);
 return{clean,crave:S.cravings.filter(c=>(c.beat||!c.tap)&&inW(c.t)).length,ci:cis.length,mood:moods.length?moods.reduce((x,y)=>x+y,0)/moods.length:0,wins:S.wins.filter(w=>inW(w.t)).length,mis:Object.keys(S.missions).filter(k=>S.missions[k]&&inW(new Date(k+'T12:00:00').getTime())).length}}
function renderReview(){const c=$('#reviewC'),wk=reviewWk(),on=wk&&!S.reviews[wk];c.style.display=on?'':'none';if(!on)return;
 c.innerHTML=`<p class="lbl">${new Date().getDay()===0?'Sunday reset':'Last week, wrapped'}</p><h3>Your week in review</h3><p class="mute">Two minutes. See what worked, pick one thing for next week.</p><button class="btn press" id="rvGo" style="margin-top:18px;background:#a6c8ff;color:#141a33">Start my review</button>`;$('#rvGo').onclick=()=>reviewSheet(wk)}
const HELPED=['Staying busy','Sport or gym','Breathing','My reasons','Mates','Sleep','Avoiding certain people','Tools tab','Music','Being outside'];
const HARD=['Boredom','Stress','Mates using','Evenings','Weekends','Sleep','Mood','Nothing much'];
function reviewSheet(wk){const s=weekStats(wk),mw=['','Rough','Low','Okay','Good','Great'];const sel={h:new Set(),d:new Set()};
 sheet(`<p class="lbl">Week of ${new Date(wk+'T00:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})}</p><h2 style="margin-top:4px">Your week</h2>
 <div class="ins-row"><div><b>${s.clean}</b><span>clean days</span></div><div><b>${s.crave}</b><span>cravings beaten</span></div><div><b>${s.ci}</b><span>check-ins</span></div></div>
 <div class="ins-row" style="margin-top:8px"><div><b>${s.wins}</b><span>wins</span></div><div><b>${s.mis}</b><span>missions</span></div><div><b>${s.mood?mw[Math.round(s.mood)]:'–'}</b><span>avg mood</span></div></div>
 <h3 style="margin-top:22px">What helped most?</h3><div class="chips mint" id="rvH">${HELPED.map(x=>`<button>${esc(x)}</button>`).join('')}</div>
 <h3 style="margin-top:22px">What was hardest?</h3><div class="chips" id="rvD">${HARD.map(x=>`<button>${esc(x)}</button>`).join('')}</div>
 <button class="btn press" id="rvOk" style="margin-top:22px">Next: pick next week's focus</button>`,()=>{
  const tg=(id,set)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;b.classList.toggle('on');set.has(b.textContent)?set.delete(b.textContent):set.add(b.textContent);buzz()};tg('#rvH',sel.h);tg('#rvD',sel.d);
  $('#rvOk').onclick=()=>{S.reviews[wk]={t:Date.now(),h:[...sel.h],d:[...sel.d],s};save();const nw=new Date().getDay()===0?wkKey(Date.now()+DAY):wkKey();
   focusSheet(nw,()=>{celebrate(null);renderReview();renderJar(false);renderBadges();renderReviews();toast('Week wrapped. Into the jar.')})}})}
const CHAL=[['Three sunrise walks','Get outside before 10 AM, three times this week.',3],['Sweat x4','Four sessions of anything that gets your heart going.',4],['Phone down by 11','Screens off by 11 PM on five nights.',5],['Cook it yourself','Make three proper meals from scratch.',3],['Real catch-ups','See someone in person three times, nothing to smoke involved.',3],['One new thing','Do one thing you have never done before. Once is enough.',1],['Water first','A full glass of water before anything else, five mornings.',5],['Skill up','Twenty minutes on a skill, four times: guitar, code, drawing, anything.',4]];
function chal(){const n=Math.floor(monday(Date.now()).getTime()/(7*DAY));return CHAL[((n%CHAL.length)+CHAL.length)%CHAL.length]}
function renderChal(){const c=chal(),wk=wkKey(),n=S.chal[wk]||0,done=n>=c[2];
 $('#chal').innerHTML=`<div class="row between"><p class="lbl">This week's challenge</p><span class="lbl">${Math.min(n,c[2])}/${c[2]}</span></div><h3 style="font:400 22px/1.2 Sora,sans-serif;margin-top:8px">${esc(c[0])}</h3><p class="mute" style="margin-top:6px;font-size:15px">${esc(c[1])}</p><div class="pips">${Array.from({length:c[2]},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>${done?`<p class="streakline" style="margin-top:14px">${ic('check','width:18px;height:18px')}Challenge done. New one on Monday.</p>`:`<div class="row" style="margin-top:16px">${n?'<button class="btn soft press" id="chU" style="width:auto;flex:none">Undo</button>':''}<button class="btn soft press" id="chP">${ic('plus','width:18px;height:18px;vertical-align:-4px;margin-right:6px')}Did one</button></div>`}`;
 if(done)return;$('#chP').onclick=()=>{S.chal[wk]=n+1;save();buzz();if(n+1>=c[2]){S.wins.push({t:Date.now(),x:'Finished the challenge: '+c[0]});save();celebrate($('#chal'));renderJar(false);renderBadges()}else chime(false);renderChal()};
 if(n)$('#chU').onclick=()=>{S.chal[wk]=n-1;save();renderChal()}}
function renderToday(){renderQA();renderFocus();renderTonight();renderReview();renderChal()}

/* craving overlay upgrades */
function rideLines(){const w=S.why2.filter(x=>x[0]),out=[];LINES.forEach((l,i)=>{out.push(l);if(w.length&&i%2===1){const r=w[(i>>1)%w.length];out.push(`Remember why: ${r[0]}.${r[1]?' '+r[1]:''}`)}});return out}
const _openRide=openRide;
openRide=function(){_openRide();const beat=S.cravings.filter(x=>x.beat||!x.tap).length;$('#rideBeat').textContent=beat?`You've beaten ${beat} before this one.`:'First one. You can do this.';
 $('#rpreS').innerHTML=Array.from({length:10},(_,i)=>`<button data-v="${i+1}">${i+1}</button>`).join('');$('#rpre').style.display=''}
$('#rpreS').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const c=S.cravings[S.cravings.length-1];if(c){c.pre=+b.dataset.v;save()}document.querySelectorAll('#rpreS button').forEach(x=>x.classList.toggle('on',x===b));buzz();setTimeout(()=>$('#rpre').style.display='none',700)};
const _closeRide=closeRide;
closeRide=function(done){const secs=(Date.now()-rideStart)/1e3;_closeRide(done);if(done||secs>45){useTool('ride');setTimeout(afterRide,1300)}}
$('#sos').onclick=()=>openRide();$('#rideX').onclick=()=>closeRide(false);
$('#rbPlans').onclick=()=>plansSheet();$('#rbTools').onclick=()=>toolsSheet();$('#rbText').onclick=()=>textMate();
const TRIG=['Bored','Stressed','Tired','Mates','Habit time','Lonely','Hungry','Angry','Saw or smelled it','Can\'t sleep'];
const HELP2=['Breathing','Waiting it out','My reasons','Moving','Talking to someone','Food or water'];
function afterRide(){const c=S.cravings[S.cravings.length-1];if(!c)return;const tr=new Set(c.trig||[]),hp=new Set(c.help||[]);let post=0;
 sheet(`<p class="lbl">You rode it out</p><h2 style="margin-top:4px">Quick debrief</h2><p class="mute" style="margin-top:6px;font-size:15px">Ten seconds. It teaches the app (and you) what sets it off.</p>
 <h3 style="margin-top:20px">How strong is it now?</h3><div class="scale10" id="arS">${Array.from({length:10},(_,i)=>`<button data-v="${i+1}">${i+1}</button>`).join('')}</div>
 <h3 style="margin-top:20px">What set it off?</h3><div class="chips" id="arT">${TRIG.map(x=>`<button>${esc(x)}</button>`).join('')}</div>
 <h3 style="margin-top:20px">What helped?</h3><div class="chips mint" id="arH">${HELP2.map(x=>`<button>${esc(x)}</button>`).join('')}</div>
 <button class="btn press" id="arOk" style="margin-top:22px">Save</button><button class="btn soft press" data-close style="margin-top:10px">Skip</button>`,()=>{
  $('#arS').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;post=+b.dataset.v;document.querySelectorAll('#arS button').forEach(x=>x.classList.toggle('on',x===b));buzz()};
  const tg=(id,set)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;b.classList.toggle('on');set.has(b.textContent)?set.delete(b.textContent):set.add(b.textContent);buzz()};tg('#arT',tr);tg('#arH',hp);
  $('#arOk').onclick=()=>{if(post)c.post=post;c.trig=[...tr];c.help=[...hp];save();closeSheet();renderJourney();toast(c.pre&&post&&post<c.pre?`Down from ${c.pre} to ${post}. That's the wave.`:'Saved. Nice work.')}})}

/* tools tab */
const TOOLS=[
 ['ride','Ride the wave','10 minutes, guided','linear-gradient(150deg,#ffb48a,#e07a8f)','wave',()=>openRide()],
 ['box','Box breathing','In 4, hold 4, out 4, hold 4','linear-gradient(150deg,#b7a6ff,#7f6be0)','box',()=>boxBreath()],
 ['ground','5-4-3-2-1','Out of your head, fast','linear-gradient(150deg,#8ff0c8,#4fbf9a)','eye',()=>grounding()],
 ['tape','Play it forward','Where does tonight go?','linear-gradient(150deg,#ffcf9e,#e09a62)','fwd',()=>tapeForward()],
 ['halt','HALT check','Hungry, angry, lonely, tired?','linear-gradient(150deg,#a6c8ff,#6a86e0)','halt',()=>haltCheck()],
 ['bored','Boredom kit','Something to do, right now','linear-gradient(150deg,#ff9fb0,#c86a9a)','dice',()=>openKit()],
 ['cold','Cold reset','30 seconds to calm your body','linear-gradient(150deg,#bfe9ff,#7cc0e8)','drop',()=>coldReset()],
 ['text','Text a mate','Don\'t sit in it alone','linear-gradient(150deg,#ffe08a,#e8b44a)','chat',()=>textMate()],
 ['sleep','Wind down','4-7-8 breathing for sleep','linear-gradient(150deg,#9c8cf0,#4f4596)','moon',()=>windDown()]];
function toolOrder(){const h=nowH();const t=[...TOOLS];if(h>=22||h<5){const i=t.findIndex(x=>x[0]==='sleep');t.unshift(t.splice(i,1)[0])}return t}
function renderTools(){const T=toolOrder();
 $('#tgrid').innerHTML=T.map((t,i)=>`<button class="tool press${i?'':' wide'}" data-t="${t[0]}" style="background:${t[3]}">${ic(t[4])}<div><b>${t[1]}</b><span>${t[2]}</span></div></button>`).join('');
 if(!cut()){const n=nowInfo();$('#nowTip').innerHTML=`<div class="card now"><p class="lbl">Right now · ${esc(n[2])}</p><p style="margin-top:8px;font-size:15px">${esc(n[5])}</p></div>`}else $('#nowTip').innerHTML='';
 renderPlans();renderSay();renderHelp()}
$('#tgrid').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;buzz();const t=TOOLS.find(x=>x[0]===b.dataset.t);useTool(t[0]);t[5]()});
function toolsSheet(){sheet(`<p class="lbl">Try something else</p><h2 style="margin-top:4px">Tools</h2><div class="tgrid" id="tsG" style="margin-top:16px">${TOOLS.filter(t=>t[0]!=='ride').map(t=>`<button class="tool press" data-t="${t[0]}" style="background:${t[3]};min-height:110px">${ic(t[4])}<div><b style="font-size:17px">${t[1]}</b></div></button>`).join('')}</div>`,()=>{
 $('#tsG').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=TOOLS.find(x=>x[0]===b.dataset.t);useTool(t[0]);t[5]()}})}
function toolDone(x){S.wins.push({t:Date.now(),x});save();renderJar(false);renderBadges();celebrate(null)}
function boxBreath(){let ph=0,round=0;const lab=['Breathe in','Hold','Breathe out','Hold'],pos=[[0,0],[100,0],[100,100],[0,100]];
 sheet(`<p class="lbl">Box breathing</p><h2 style="margin-top:4px">Follow the dot</h2><p class="mute" style="margin-top:6px;font-size:15px">Used by athletes and the military to calm down under pressure. Four rounds, about a minute.</p><div class="box"><i id="bxD"></i></div><div class="gstep" style="padding:4px 0"><h3 id="bxL">Get ready</h3><p id="bxR">Round 1 of 4</p></div>`,()=>{
  const d=$('#bxD');d.style.transition='none';d.style.left='0%';d.style.top='100%';
  const step=()=>{const D=$('#bxD');if(!D||D!==d)return;if(round>=4){$('#bxL').textContent='Done. Notice how you feel.';$('#bxR').innerHTML='<button class="btn mint press" id="bxOk" style="margin-top:12px">Feeling calmer</button>';$('#bxOk').onclick=()=>{closeSheet();toolDone('Calmed down with box breathing')};return}
   const [x,y]=pos[ph];d.style.transition='left 4s linear,top 4s linear';d.style.left=x+'%';d.style.top=y+'%';$('#bxL').textContent=lab[ph];$('#bxR').textContent=`Round ${round+1} of 4`;ph=(ph+1)%4;if(!ph)round++;setTimeout(step,4000)};
  setTimeout(step,900)})}
const G5=[[5,'things you can see','Look around slowly. Name each one in your head.'],[4,'things you can touch','Your phone, your sleeve, the floor under your feet. Feel each one.'],[3,'things you can hear','Close by, then far away. Traffic, birds, your own breathing.'],[2,'things you can smell','Or two smells you like, if nothing is around.'],[1,'thing you can taste','Or take a sip of water and notice it.']];
function grounding(){let i=0;const draw=()=>{const g=G5[i];$('#gIn').innerHTML=`<div class="gprog"><i style="width:${(i+1)/5*100}%"></i></div><div class="gstep"><div class="gn">${g[0]}</div><h3>${g[1]}</h3><p>${g[2]}</p></div><button class="btn press" id="gNx">${i<4?'Next':'I\'m back'}</button>`;
  $('#gNx').onclick=()=>{buzz();if(i<4){i++;draw()}else{closeSheet();toolDone('Grounded myself with 5-4-3-2-1')}}};
 sheet(`<p class="lbl">5-4-3-2-1 grounding</p><div id="gIn" style="margin-top:12px"></div>`,draw)}
function tapeForward(){const d=Math.floor(el()/DAY)+1;
 sheet(`<p class="lbl">Play it forward</p><h2 style="margin-top:4px">Two versions of tomorrow</h2>
 <div class="card" style="margin-top:16px;background:rgba(255,143,158,.08);border-color:rgba(255,143,158,.3)"><h3 style="color:var(--rose)">If I smoke tonight</h3><div class="stack" style="gap:10px;margin-top:12px;font-size:15px"><p>An hour or two of feeling fine.</p><p>Wake up foggy and flat. Probably annoyed at myself.</p><p>Counter back to zero. The "what's the point" voice gets louder.</p><p>Next craving comes back stronger, because it worked.</p></div></div>
 <div class="card" style="margin-top:12px;background:rgba(143,240,200,.08);border-color:rgba(143,240,200,.3)"><h3 style="color:var(--mint)">If I ride it out</h3><div class="stack" style="gap:10px;margin-top:12px;font-size:15px"><p>Restless for maybe 20 minutes. Then it fades.</p><p>Wake up clear, and a bit proud.</p><p>Day ${d+1} on the counter, and my world keeps growing.</p><p>The next craving is a little weaker.</p></div></div>
 <button class="btn mint press" id="tpOk" style="margin-top:18px">I'm choosing the clear version</button>`,()=>{$('#tpOk').onclick=()=>{closeSheet();toolDone('Played it forward and chose clear')}})}
const HALT=[['Hungry','Eat something real. Low blood sugar feels a lot like a craving.'],['Angry','Get it out of your body first: walk fast, push-ups, loud music. Then talk it out or write it down.'],['Lonely','Message someone, even just a meme. Or go be around people for a bit.'],['Tired','Rest is the move. Lie down, no scrolling. Tired brains bargain badly.']];
function haltCheck(){const on=new Set();sheet(`<p class="lbl">HALT check</p><h2 style="margin-top:4px">Am I actually…</h2><p class="mute" style="margin-top:6px;font-size:15px">A lot of cravings are one of these in disguise. Tap any that fit.</p><div class="tog" id="hT">${HALT.map(h=>`<button data-h="${h[0]}">${h[0]}</button>`).join('')}</div><div id="hOut" class="stack" style="gap:10px;margin-top:16px"></div><button class="btn press" data-close style="margin-top:18px">Got it</button>`,()=>{
 $('#hT').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const k=b.dataset.h;on.has(k)?on.delete(k):on.add(k);b.classList.toggle('on');buzz();
  $('#hOut').innerHTML=HALT.filter(h=>on.has(h[0])).map(h=>`<div class="nextph"><b>${h[0]}</b><span style="font-size:15px;color:var(--ink)">${h[1]}</span></div>`).join('')||''}})}
function coldReset(){sheet(`<p class="lbl">Cold reset</p><h2 style="margin-top:4px">Cold water, 30 seconds</h2><p class="mute" style="margin-top:6px;font-size:15px">Splash cold water on your face, or hold something icy. Cold on your face slows your heart rate and takes the edge off fast.</p><div class="gstep"><div class="gn" id="crN">30</div><p id="crP">Tap start when you're at the tap</p></div><button class="btn press" id="crGo">Start</button>`,()=>{
 $('#crGo').onclick=()=>{const b=$('#crGo');b.disabled=true;b.textContent='Keep going…';let n=30;const iv=setInterval(()=>{const N=$('#crN');if(!N){clearInterval(iv);return}n--;N.textContent=n;if(n===15)$('#crP').textContent='Halfway. Slow breaths.';if(n<=0){clearInterval(iv);$('#crP').textContent='Done. Check in with your body.';b.disabled=false;b.className='btn mint press';b.textContent='Done';b.onclick=()=>{closeSheet();toolDone('Did a cold reset')}}},1000)}})}
const TXT=["Hey, having a rough one. You free to chat for a bit?","Keen to get out of the house? Walk, food, anything.","Still off the smoke. Remind me why I'm doing this 😅","Wanna jump on a game later?"];
function textMate(){sheet(`<p class="lbl">Text a mate</p><h2 style="margin-top:4px">Don't sit in it alone</h2><p class="mute" style="margin-top:6px;font-size:15px">Pick one, it opens in your messages. You choose who it goes to.</p><div class="stack" id="txL" style="gap:10px;margin-top:16px">${TXT.map((t,i)=>`<button class="btn soft press" data-i="${i}" style="text-align:left;font-weight:500">${esc(t)}</button>`).join('')}</div>`,()=>{
 $('#txL').onclick=async e=>{const b=e.target.closest('[data-i]');if(!b)return;const t=TXT[+b.dataset.i];useTool('text');
  try{if(navigator.share){await navigator.share({text:t});return}}catch(err){if(err&&err.name==='AbortError')return}location.href='sms:&body='+encodeURIComponent(t)}})}
function windDown(){let i=0,r=0;const P=[['Breathe in','through your nose',4],['Hold','',7],['Breathe out','slowly, through your mouth',8]];
 sheet(`<p class="lbl">Wind down</p><h2 style="margin-top:4px">4-7-8 breathing</h2><p class="mute" style="margin-top:6px;font-size:15px">Bad sleep is the most common part of quitting, and it comes back last. This slows everything down. Four rounds.</p><div style="display:grid;place-items:center;height:220px"><div id="wdO" style="width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#e8e2ff,#9c8cf0 55%,#4f4596);box-shadow:0 0 60px rgba(156,140,240,.45);transform:scale(.6);transition:transform 4s ease-in-out"></div></div><div class="gstep" style="padding:0"><h3 id="wdL">Get comfy</h3><p id="wdS">Phone face down after this</p></div>
 <div class="sec" style="margin-top:20px"><h4>Tonight</h4><p style="font-size:15px">Same bedtime as last night. Room cool and dark. No screens in bed if you can manage it. If you're awake 20 minutes, get up and do something boring until you're sleepy.</p></div>`,()=>{
  const o=$('#wdO');const step=()=>{if($('#wdO')!==o)return;if(r>=4){$('#wdL').textContent='Done. Lights off.';$('#wdS').textContent='';useTool('sleep');return}const p=P[i];o.style.transitionDuration=p[2]+'s';o.style.transform=`scale(${i===0?1:i===1?1:.6})`;$('#wdL').textContent=`${p[0]} · ${p[2]}`;$('#wdS').textContent=p[1]||`Round ${r+1} of 4`;i=(i+1)%3;if(!i)r++;setTimeout(step,p[2]*1000)};setTimeout(step,1200)})}
function renderPlans(){const c=$('#plansC');if(!c)return;
 c.innerHTML=`<div class="row between"><h3>My if-then plans</h3><button class="link" id="plA" style="min-height:0">Add</button></div><p class="lbl" style="margin-top:4px">Deciding ahead makes the moment way easier. Pick your plan while you're calm.</p><div style="margin-top:8px">${S.plans.map((p,i)=>`<div class="plan-i"><p><em>If</em> ${esc(p[0])}, <em>then</em> ${esc(p[1])}</p><button data-del="${i}" aria-label="Delete plan">${ic('x','width:18px;height:18px')}</button></div>`).join('')||'<p class="empty">No plans yet. Add your first.</p>'}</div>`;
 $('#plA').onclick=addPlan;c.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const i=+b.dataset.del,old=S.plans[i];S.plans.splice(i,1);save();renderPlans();toastUndo('Plan removed',()=>{S.plans.splice(i,0,old);save();renderPlans()})})}
function addPlan(){sheet(`<p class="lbl">New plan</p><h2 style="margin-top:4px">If… then…</h2><label class="field" for="pIf">If (the situation)</label><input class="f" id="pIf" placeholder="e.g. I'm at Jay's and they light up"><label class="field" for="pTh">Then I'll…</label><input class="f" id="pTh" placeholder="e.g. step outside and text someone"><button class="btn press" id="pOk" style="margin-top:20px">Save plan</button>`,()=>{
 $('#pOk').onclick=()=>{const a=$('#pIf').value.trim().replace(/^if\s+/i,''),b=$('#pTh').value.trim().replace(/^then\s+/i,'');if(!a||!b)return toast('Fill in both parts');S.plans.push([a,b]);S.planOwn=1;save();closeSheet();renderPlans();renderBadges();toast('Plan saved')}})}
function plansSheet(){sheet(`<p class="lbl">Decided while calm</p><h2 style="margin-top:4px">My plans</h2><div style="margin-top:10px">${S.plans.map(p=>`<div class="plan-i"><p><em>If</em> ${esc(p[0])}, <em>then</em> ${esc(p[1])}</p></div>`).join('')||'<p class="empty">No plans yet.</p>'}</div><button class="btn soft press" id="psA" style="margin-top:14px">Add a plan</button>`,()=>{$('#psA').onclick=addPlan})}
const SAY=[["Nah, I'm good.","Short is best. No need to explain."],["I'm off it for a bit. Sleeping heaps better.","A reason people can't really argue with."],["Got training in the morning.","Sport, work, anything early works."],["I'm saving for something.","True, if you've set a goal on Me."],["Not tonight. Pass it on.","Keep it light, then change the subject."],["It was messing with my head, so I'm having a break.","Honest. Good mates respect it."],["I'm driving.","Done. Nobody pushes back on this one."]];
let sayI=Math.floor(Math.random()*SAY.length);
function renderSay(){const c=$('#sayC');if(!c)return;const s=SAY[sayI%SAY.length];c.innerHTML=`<h3>Saying no</h3><p class="lbl" style="margin-top:4px">Lines for when someone offers. Have one ready before you go out.</p><div class="say" id="sayD"><b>"${esc(s[0])}"</b><span>${esc(s[1])}</span></div><button class="btn soft press" id="sayN">Another one</button>`;
 $('#sayN').onclick=()=>{$('#sayD').classList.add('out');buzz();setTimeout(()=>{sayI++;renderSay()},260)}}
const HELPL=[['Kids Helpline','Free, 24/7, ages 5 to 25','1800 55 1800'],['Lifeline','Free, 24/7 crisis support','13 11 14'],['National Alcohol and Other Drug Hotline','Free, 24/7, confidential','1800 250 015'],['DirectLine (Victoria)','Free, 24/7 drug and alcohol counselling','1800 888 236']];
function renderHelp(){const c=$('#helpC');if(!c)return;c.innerHTML=`<h3>Talk to someone</h3><p class="lbl" style="margin-top:4px">Free and confidential. Nobody finds out unless you tell them. In an emergency, call 000.</p><div style="margin-top:8px">${HELPL.map(h=>`<a class="tel" href="tel:${h[2].replace(/\s/g,'')}"><div><b>${h[0]}</b><span>${h[1]}</span></div><em>${h[2]}</em></a>`).join('')}</div>`}

/* journey: insights, calendar, notes, reviews */
function spark(vals,col){const n=vals.length,W=300,H=60;let d='',dots='';vals.forEach((v,i)=>{if(!v)return;const x=n>1?i/(n-1)*W:W/2,y=H-(v-1)/4*(H-10)-5;d+=(d?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);dots+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${col}"/>`});return d?`<path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>${dots}`:''}
function renderInsights(){const c=$('#insC');if(!c)return;const now=new Date(),ks=[];for(let i=13;i>=0;i--)ks.push(dk(new Date(now.getFullYear(),now.getMonth(),now.getDate()-i)));
 const f0=Math.max(0,Math.min(ks.findIndex(k=>S.checkins[k]?.mood),ks.length-4)),ks2=ks.slice(f0<0?0:f0),mo=ks2.map(k=>S.checkins[k]?.mood||0),sl=ks2.map(k=>S.checkins[k]?.sleep||0),has=mo.filter(Boolean).length;
 const cr=S.cravings.filter(x=>x.pre&&x.post),drop=cr.length?(cr.reduce((a,x)=>a+(x.pre-x.post),0)/cr.length):null;
 const tc={};S.cravings.forEach(x=>(x.trig||[]).forEach(t=>tc[t]=(tc[t]||0)+1));const top=Object.entries(tc).sort((a,b)=>b[1]-a[1]).slice(0,4),mx=top.length?top[0][1]:1;
 const avg=a=>{const v=a.filter(Boolean);return v.length?(v.reduce((x,y)=>x+y,0)/v.length):0},W=['–','Rough','Low','Okay','Good','Great'];
 c.innerHTML=`<div class="row between"><h3>Insights</h3><span class="lbl">Last 14 days</span></div>
 ${has>=2?`<svg class="spark" viewBox="0 0 300 60" preserveAspectRatio="none">${spark(sl,'#b7a6ff')}${spark(mo,'#ffb48a')}</svg><div class="jleg" style="justify-content:flex-start;margin-top:8px"><span><i style="background:#ffb48a"></i>Mood</span><span><i style="background:#b7a6ff"></i>Sleep</span></div>`:'<p class="empty">Check in a couple of days and your mood and sleep lines show up here.</p>'}
 <div class="ins-row"><div><b>${W[Math.round(avg(mo))]}</b><span>avg mood</span></div><div><b>${W[Math.round(avg(sl))].replace('Rough','Awful').replace('Great','Solid')}</b><span>avg sleep</span></div><div><b>${drop===null?'–':(drop>=0?'↓':'↑')+Math.abs(drop).toFixed(drop%1?1:0)}</b><span>avg craving drop</span></div></div>
 <h3 style="margin-top:22px;font-size:16px">What sets it off</h3>${top.length?`<div class="bars">${top.map(([k,v])=>`<div><span>${esc(k)}</span><i style="width:${v/mx*100}%"></i><em>${v}</em></div>`).join('')}</div>`:'<p class="empty">After you ride out a craving, tag what set it off. Your top triggers show up here.</p>'}`}
function renderCal(){const cal=$('#cal');if(!cal)return;const st=startDay(),m0=monday(st),t=dayStart(Date.now()),us=useSet(),slipD=new Set(S.slips.map(s=>dk(new Date(s.t)))),qd=dk(new Date(S.quit));
 const tot=Math.max(28,Math.ceil(((+t-+m0)/DAY+1)/7)*7);let h='';
 for(let i=0;i<tot;i++){const d=new Date(m0.getFullYear(),m0.getMonth(),m0.getDate()+i),k=dk(d);let c='';if(d<st)c='pre';else if(+d===+t)c='t';else if(d<t)c=(slipD.has(k)||(cut()&&us.has(k)))?'s':'c';if(S.checkins[k]?.mood&&c!=='pre')c+=' ck';h+=`<i class="${c}" data-k="${k}"></i>`}
 cal.innerHTML=h}
$('#cal').addEventListener('click',e=>{const i=e.target.closest('[data-k]');if(!i||i.classList.contains('pre'))return;daySheet(i.dataset.k)});
function daySheet(k){const d=new Date(k+'T12:00:00'),c=S.checkins[k],inD=t=>dk(new Date(t))===k,ws=S.wins.filter(w=>inD(w.t)),cr=S.cravings.filter(x=>inD(x.t)),sl=S.slips.some(s=>inD(s.t))||S.uses.some(u=>inD(u.t)),fut=k>today();
 const W=[['Rough','Low','Okay','Good','Great'],['Awful','Broken','Alright','Decent','Solid'],['None','Light','Noticeable','Strong','Intense']];
 sheet(`<p class="lbl">${d.toLocaleDateString(undefined,{weekday:'long'})}</p><h2 style="margin-top:4px">${d.toLocaleDateString(undefined,{day:'numeric',month:'long'})}</h2><p class="mute" style="margin-top:6px">${fut?'Still to come.':sl?'A reset day. It happened, and you kept going.':'A clear day.'}</p>
 ${c?`<div class="sum">${['Mood','Sleep','Cravings'].map((l,i)=>`<div><b style="font-size:15px">${W[i][(c[['mood','sleep','crave'][i]]||1)-1]}</b><span>${l}</span></div>`).join('')}</div>${c.note?`<div class="nextph"><span>Note to self</span><b style="font-weight:400">${esc(c.note)}</b></div>`:''}`:fut?'':'<p class="empty">No check-in this day.</p>'}
 ${cr.length?`<div class="sec"><h4>Cravings</h4><p>${cr.length} moment${cr.length===1?'':'s'}, ${cr.filter(x=>x.beat).length} ridden out.</p></div>`:''}
 ${ws.length?`<div class="sec"><h4>Wins</h4>${ws.map(w=>`<p>· ${esc(w.x)}</p>`).join('')}</div>`:''}<button class="btn soft press" data-close style="margin-top:20px">Close</button>`)}
function renderNotes(){const c=$('#notesC');if(!c)return;const ks=Object.keys(S.checkins).filter(k=>S.checkins[k].note).sort().reverse().slice(0,8);
 c.innerHTML=`<h3>Notes to self</h3><p class="lbl" style="margin-top:4px">From your check-ins. Future you will want to read these.</p><div style="margin-top:8px">${ks.map(k=>`<div class="jr"><span>${new Date(k+'T12:00:00').toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}</span><p>${esc(S.checkins[k].note)}</p></div>`).join('')||'<p class="empty">After you check in, add a line about how it\'s going.</p>'}</div>`}
function renderReviews(){const c=$('#revC');if(!c)return;const ks=Object.keys(S.reviews).sort().reverse().slice(0,6);const wk=reviewWk()||wkKey(),done=!!S.reviews[wk];
 c.innerHTML=`<div class="row between"><h3>Weekly reviews</h3>${done?'':`<button class="link" id="rvNow" style="min-height:0">Do one now</button>`}</div><p class="lbl" style="margin-top:4px">A Sunday reset: what worked, what was hard, one focus for next week.</p><div style="margin-top:8px">${ks.map(k=>{const r=S.reviews[k];return `<div class="jr"><span>Week of ${new Date(k+'T00:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})} · ${r.s.clean} clean days · ${r.s.crave} cravings beaten</span><p>${r.h.length?'Helped: '+esc(r.h.join(', ')):'—'}${r.d.length?'<br><span style="font-size:14px;color:var(--mute)">Hard: '+esc(r.d.join(', '))+'</span>':''}</p></div>`}).join('')||'<p class="empty">Your first review unlocks on Sunday.</p>'}</div>`;
 if(!done)$('#rvNow').onclick=()=>reviewSheet(wk)}
$('#shareP').onclick=async()=>{const d=Math.floor(el()/DAY),t=cut()?`${weekInfo().clear} clear days this week. Keeping at it.`:`Day ${d+1}. ${d} days clear and counting.`;try{if(navigator.share){await navigator.share({text:t});return}}catch(e){return}try{await navigator.clipboard.writeText(t);toast('Copied')}catch(e){toast(t)}};
const _rj=renderJourney;
renderJourney=function(){_rj();renderCal();renderInsights();renderNotes();renderReviews()}

/* check-in: forgiving streak + note */
ciStreak=function(){let n=0,skips=[];const d=new Date();if(!S.checkins[dk(d)]?.mood)d.setDate(d.getDate()-1);
 for(let i=0;i<400;i++){if(S.checkins[dk(d)]?.mood)n++;else{if(skips.some(s=>s-i<7)||!n)break;skips.push(i)}d.setDate(d.getDate()-1)}return n}
const _rc=renderCheckin;
renderCheckin=function(){_rc();const c=S.checkins[today()];if(!c||!c.mood||ci.edit)return;
 $('#checkin').insertAdjacentHTML('beforeend',c.note?`<div class="nextph" style="margin-top:14px"><span>Note to self</span><b style="font-weight:400">${esc(c.note)}</b></div><button class="link" id="ciN">Edit note</button>`:`<button class="btn soft press" id="ciN" style="margin-top:14px">Add a note about today</button>`);
 $('#ciN').onclick=()=>sheet(`<p class="lbl">Note to self</p><h2 style="margin-top:4px">How's it going, really?</h2><textarea class="f" id="ciT" rows="5" maxlength="400" placeholder="One line is plenty" style="margin-top:14px;resize:none;font:16px/1.5 Inter,sans-serif">${esc(c.note||'')}</textarea><button class="btn press" id="ciS" style="margin-top:14px">Save</button>`,()=>{$('#ciS').onclick=()=>{c.note=$('#ciT').value.trim();save();closeSheet();renderCheckin();renderNotes();toast('Saved')}});
 renderQA();renderStrip();renderBadges()}

/* note: name + mood aware */
const _nt=noteText;
noteText=function(){let t=_nt();const nm=(S.name||'').trim();if(nm)t=t.replace('Morning. ',`Morning, ${nm}. `).replace("Evening's here. ",`Evening's here, ${nm}. `);
 const c=S.checkins[today()];if(c&&c.mood&&c.mood<=2)t+=' Today feels heavy. Go easy on yourself, and lean on the Tools tab if it gets loud.';
 if(S.focus&&S.focus.wk===wkKey()&&new Date().getDay()>=4&&!cut())t+=` Still on it: ${S.focus.t.toLowerCase()}.`;return t}

/* jar: weekly lights */
LT.week=['#a6c8ff','Weekly wins','weekly win'];
const _lights=lights;
lights=function(){const L=_lights();Object.keys(S.reviews).forEach(k=>L.push({k:'week',t:S.reviews[k].t,x:'Wrapped up the week'}));return L.sort((a,b)=>a.t-b.t)}
QW.push('Said no when offered','Bed on time');

/* me: goal, badges, settings extras */
function money(){return S.spend?Math.floor(totalClean()/DAY/7*S.spend):0}
function renderGoal(){const c=$('#goalC');if(!c)return;const m=money(),g=S.goal,hrs=S.hrs?Math.round(totalClean()/DAY/7*S.hrs):0;
 if(!S.spend&&!g){c.innerHTML=`<h3>Saving up</h3><p class="lbl" style="margin-top:6px">Add what you used to spend each week in Settings, plus something to save for. Watch it fill up.</p><button class="btn soft press" id="gSet" style="margin-top:14px">Set it up</button>`;$('#gSet').onclick=()=>$('#spend').scrollIntoView({behavior:'smooth',block:'center'});return}
 const p=g&&g.a?Math.min(1,m/g.a):0;
 c.innerHTML=`<div class="row between"><h3>${g&&g.n?'Saving for '+esc(g.n):'Kept in your pocket'}</h3><span class="lbl">$${m}${g&&g.a?' of $'+g.a:''}</span></div>${g&&g.a?`<div class="goalbar"><i style="width:${(p*100).toFixed(1)}%"></i></div><p class="lbl" style="margin-top:10px">${p>=1?'You could get it now. Treat yourself, you earned it.':S.spend?`About ${Math.ceil((g.a-m)/S.spend)} more week${Math.ceil((g.a-m)/S.spend)===1?'':'s'} to go.`:'Add your weekly spend in Settings to track this.'}</p>`:`<p class="lbl" style="margin-top:8px">Add something to save for in Settings.</p>`}${hrs?`<p class="streakline" style="margin-top:12px">About ${hrs} hours of your life back so far.</p>`:''}`}
const BADGES=[
 ['d1','🌱','First day',()=>bestD()>=1],['d7','🌿','One week',()=>bestD()>=7],['d14','🌳','Two weeks',()=>bestD()>=14],['d30','🏔️','One month',()=>bestD()>=30],
 ['c1','🌊','First wave',()=>beaten()>=1],['c10','🏄','Ten waves',()=>beaten()>=10],['k3','🪞','3-day check-ins',()=>ciStreak()>=3],['k7','📓','7-day check-ins',()=>ciStreak()>=7],
 ['m5','🎯','Five missions',()=>Object.values(S.missions).filter(Boolean).length>=5],['rv','🔭','First review',()=>Object.keys(S.reviews).length>=1],['ch','🏅','Challenge done',()=>Object.keys(S.chal).some(k=>S.chal[k]>=1&&false)||S.wins.some(w=>/^Finished the challenge/.test(w.x))],['pl','🧭','Own if-then plan',()=>!!S.planOwn],
 ['tl','🧰','Tried 3 tools',()=>S.toolsUsed.length>=3],['sl','🌙','Slept solid',()=>Object.values(S.checkins).some(c=>c.sleep>=5)],['$','💸','$100 kept',()=>money()>=100],['j25','✨','25 lights',()=>lights().length>=25]];
const bestD=()=>Math.max(S.best||0,el())/DAY,beaten=()=>S.cravings.filter(x=>x.beat||!x.tap).length;
function renderBadges(){const c=$('#bdgC');if(!c)return;const on=BADGES.filter(b=>{try{return b[3]()}catch(e){return false}}).map(b=>b[0]);
 if(!S.badgeSeen){S.badgeSeen=on;save()}else{const fresh=on.filter(k=>!S.badgeSeen.includes(k));if(fresh.length){S.badgeSeen=[...S.badgeSeen,...fresh];save();const b=BADGES.find(x=>x[0]===fresh[0]);setTimeout(()=>{const bc=$('#bloomCard');bc.innerHTML=`<p class="lbl">Badge unlocked</p><b>${b[1]} ${b[2]}</b><span>It's on your Me tab.</span>`;bc.classList.add('on');chime(true);clearTimeout(bc._t);bc._t=setTimeout(()=>bc.classList.remove('on'),4200)},900)}}
 c.innerHTML=`<div class="row between"><h3>Badges</h3><span class="lbl">${on.length} of ${BADGES.length}</span></div><div class="bdg">${BADGES.map(b=>`<button class="${on.includes(b[0])?'on':''}" data-b="${b[0]}" aria-label="${b[2]}${on.includes(b[0])?', unlocked':', locked'}"><i>${b[1]}</i>${b[2]}</button>`).join('')}</div>`}
function renderMeX(){renderGoal();renderBadges()}
function renderSetX(){$('#nmIn').value=S.name||'';$('#gN').value=S.goal?.n||'';$('#gA').value=S.goal?.a||'';$('#hrsIn').value=S.hrs||'';$('#dSw').setAttribute('aria-checked',!!S.discreet);$('#imLive').style.display=localStorage.getItem(LIVEKEY)?'':'none'}
$('#saveSet').addEventListener('click',()=>{S.name=$('#nmIn').value.trim().slice(0,24);const gn=$('#gN').value.trim(),ga=Math.max(0,Math.round(+$('#gA').value||0));S.goal=gn||ga?{n:gn,a:ga}:null;S.hrs=Math.max(0,+$('#hrsIn').value||0);save();renderMeX();typeNote()});
function applyDisc(){document.body.classList.toggle('discreet',disc());$('#sosL').textContent=disc()?'Breathe':'Craving';$('#spendL').textContent=disc()?'What you used to spend each week ($), to count money saved':'Weekly spend on weed ($), to count money saved';document.title=disc()?'Clearing':'Clearing Beta'}
$('#dSw').onclick=()=>{S.discreet=!S.discreet;save();applyDisc();renderSetX();tick();buzz();toast(S.discreet?'Discreet mode on':'Discreet mode off')};
function ics(name,rule,start,desc){const p=n=>String(n).padStart(2,'0'),f=d=>`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`,now=new Date();
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Clearing//Beta//EN','BEGIN:VEVENT',`UID:${Date.now()}-${Math.random().toString(36).slice(2)}@clearing`,`DTSTAMP:${f(now)}`,`DTSTART:${f(start)}`,`DURATION:PT5M`,`RRULE:${rule}`,`SUMMARY:${name}`,`DESCRIPTION:${desc}`,`URL:${location.href.split('#')[0]}`,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY',`DESCRIPTION:${name}`,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
function openIcs(txt,fn){const a=document.createElement('a');a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(txt);a.download=fn;document.body.appendChild(a);a.click();a.remove()}
$('#remD').onclick=()=>{const [h,m]=($('#remT').value||'20:00').split(':').map(Number),s=new Date();s.setHours(h,m,0,0);if(s<new Date())s.setDate(s.getDate()+1);openIcs(ics(disc()?'Quick check-in':'Clearing check-in','FREQ=DAILY',s,'Thirty seconds. How are you going today?'),'clearing-checkin.ics');toast('Opening your calendar')};
$('#remW').onclick=()=>{const s=new Date();s.setHours(18,0,0,0);s.setDate(s.getDate()+((7-s.getDay())%7||(new Date().getHours()>=18?7:0)));openIcs(ics(disc()?'Sunday reset':'Clearing: weekly review','FREQ=WEEKLY;BYDAY=SU',s,'Two minutes: what worked this week, and one focus for next week.'),'clearing-review.ics');toast('Opening your calendar')};
$('#bkE').onclick=async()=>{const txt=JSON.stringify(S),fn=`clearing-backup-${today()}.json`;try{const f=new File([txt],fn,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('Backup saved')};
$('#bkI').onclick=()=>$('#bkF').click();
$('#bkF').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||!d.quit)throw 0;confirmReplace('Restore this backup?',`It replaces everything in the beta with the backup from ${new Date(d.updated||Date.now()).toLocaleDateString()}.`,d)}catch(err){toast('That file is not a Clearing backup')}};r.readAsText(f);e.target.value=''};
$('#imLive').onclick=()=>{try{const d=JSON.parse(localStorage.getItem(LIVEKEY));if(!d)throw 0;confirmReplace('Bring over your main app data?','Copies your data from the main Clearing app into this beta. The main app is only read, never changed.',d)}catch(e){toast('No main app data found here')}};
function confirmReplace(t,m,d){sheet(`<h2>${esc(t)}</h2><p class="mute" style="margin-top:8px">${esc(m)}</p><button class="btn press" id="crOk" style="margin-top:20px">Yes, replace</button><button class="btn soft press" data-close style="margin-top:10px">Cancel</button>`,()=>{$('#crOk').onclick=()=>{S=Object.assign({},DEF,d);initX();S.badgeSeen=null;save();closeSheet();renderAll();toast('Done')}})}

/* slip: learn from it */
const slipX=()=>{slipSheet();const b=$('#slOk'),o=b.onclick;b.onclick=()=>{const n=S.slips.length;o();if(S.slips.length>n)setTimeout(slipLearn,700)}};
$('#slip').onclick=slipX;$('#slip2').onclick=slipX;
function slipLearn(){const tr=new Set();sheet(`<p class="lbl">Learn from it</p><h2 style="margin-top:4px">What was going on?</h2><p class="mute" style="margin-top:6px;font-size:15px">Not to beat yourself up. A slip shows you exactly where you need a plan.</p><div class="chips" id="slT2">${TRIG.map(x=>`<button>${esc(x)}</button>`).join('')}</div><label class="field" for="slTh">Next time that happens, I'll…</label><input class="f" id="slTh" placeholder="e.g. leave early and walk home"><button class="btn press" id="slS" style="margin-top:18px">Save as a plan</button><button class="btn soft press" data-close style="margin-top:10px">Skip</button>`,()=>{
 $('#slT2').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.classList.toggle('on');tr.has(b.textContent)?tr.delete(b.textContent):tr.add(b.textContent)};
 $('#slS').onclick=()=>{const th=$('#slTh').value.trim();const s=S.slips[S.slips.length-1];if(s)s.trig=[...tr];if(th){S.plans.push([tr.size?[...tr].join(' or ').toLowerCase().replace(/^/, 'I\'m feeling ').replace("I'm feeling mates","I'm with mates who use"):'the same thing happens',th]);S.planOwn=1}save();closeSheet();renderPlans();renderBadges();toast(th?'Plan saved. That\'s how you get stronger.':'Saved')}})}

/* render hooks */
const _ra=renderAll;
renderAll=function(){_ra();renderStrip();renderToday();renderTools();renderMeX();renderSetX();applyDisc();renderCal()}
const _route=route;
route=function(){_route();const v=location.hash.slice(1);if(v==='tools')renderTools();if(v==='me')renderMeX();if(v==='today')renderToday()}
$('#betaB').onclick=e=>{e.stopPropagation();whatsNew()};
setTimeout(()=>{countUp();if(window.__imported)toast('Brought over your data from Clearing');if((S.seenNew||0)<BETA_V)setTimeout(whatsNew,window.__imported?2600:900)},400);
