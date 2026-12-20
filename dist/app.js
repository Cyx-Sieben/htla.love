// Shared navigation, safe device storage and the daily mailbox.
'use strict';
const $ = id => document.getElementById(id);
const G = window.GIFT;
const read = (key,fallback) => {
  try{
    return JSON.parse(localStorage.getItem('littlehome.'+key))??fallback
  }catch{
    return fallback
  }
};
const save = (key,value) => {
  try{
    localStorage.setItem('littlehome.'+key,JSON.stringify(value));
    return true
  }catch{
    return false
  }
};
const safe = value => String(value).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const love = value => String(value).replaceAll('[HER NAME]',G.her==='[HER NAME]'?'my love':G.her).replaceAll('[MY NAME]',G.me==='[MY NAME]'?'me':G.me);
const pick = items => items[Math.floor(Math.random()*items.length)];
const dateKey = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const calendarDay = d => Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
const today = () => new Date();
const dayNumber = () => calendarDay(today())%G.messages.length;
const modal=$('modal'), room=$('room'), routes={};
let dispose=()=>{},entered=false,muted=true,audioCtx,returnFocus;
function tone(){
  if(muted)return;
  try{
    audioCtx??=new (window.AudioContext||window.webkitAudioContext)();
    audioCtx.resume().catch(()=>{});
    const o=audioCtx.createOscillator(),gain=audioCtx.createGain();
    o.frequency.value=560;
    gain.gain.setValueAtTime(.032,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.15);
    o.connect(gain).connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime+.16)
  }catch{}
}
function toggleMute(){
  muted=!muted;
  $('sound').textContent=muted?'♫ Sound off':'♫ Sound on';
  $('sound').setAttribute('aria-pressed',String(!muted));
  tone();
  document.dispatchEvent(new Event('soundchange'));
  if(document.getElementById('roomSound'))document.getElementById('roomSound').textContent=muted?'♫ Off':'♫ On'
}
$('sound').onclick=toggleMute;
function cleanup(){
  dispose();
  dispose=()=>{};
  room.className='';
  room.removeAttribute('style');
  room.replaceChildren()
}
function goHome(){
  if(modal.open)modal.close();
  cleanup();
  if(!entered){
    entered=true;
    $('headline').innerHTML='Welcome<br><i>home.</i>';
    $('subtitle').textContent=love('Hi [HER NAME], what do you need today?');
    $('letterButton').textContent='✉　Read again'
  }
  returnFocus?.focus({preventScroll:true})
}
window.goHome=goHome;
function openRoom(key){
  if(!routes[key])return;
  if(!modal.open)returnFocus=document.activeElement;
  cleanup();
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  routes[key]();
  roomSound.textContent=muted?'♫ Off':'♫ On';
  $('quickcalm').hidden=key==='breathe';
  $('back').focus({preventScroll:true})
}
window.openRoom=openRoom;
const roomSound=document.createElement('button');
roomSound.id='roomSound';
roomSound.textContent='♫ Off';
roomSound.setAttribute('aria-label','Toggle sound');
roomSound.onclick=toggleMute;
$('close').before(roomSound);
const quick=document.createElement('button');
quick.id='quickcalm';
quick.className='quickcalm';
quick.textContent="♡ I'm overwhelmed";
quick.onclick=()=>openRoom('breathe');
$('close').before(quick);
modal.addEventListener('cancel',e=>{
  e.preventDefault();
  goHome()
});
modal.onclick=e=>{
  if(e.target===modal){
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)goHome()
  }
};
$('back').onclick=$('close').onclick=goHome;
document.addEventListener('click',e=>{
  let b=e.target.closest('button,[data-room]');
  if(b){
    if(b.id!=='sound')tone();
    if(b.dataset.room)openRoom(b.dataset.room)
  }
});
document.querySelector('.brand').onclick=goHome;
function refreshDate(){
  $('date').textContent=today().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}).toUpperCase();
  $('letterCount').textContent='Letter '+String(dayNumber()+1).padStart(2,'0')+' / '+G.messages.length;
  const a=new Date(G.anniversary+'T12:00:00');
  const n=calendarDay(today())-calendarDay(a);
  $('days').textContent=Number.isFinite(n)&&n>=0?'♡ '+n+' days together':'♡ Just us two'
}
refreshDate();
window.addEventListener('focus',refreshDate);
routes.letter=()=>{
  refreshDate();
  save('lastLetter',dateKey(today()));
  room.innerHTML='<h2>Your daily letter</h2><div class="letter"><small>'+safe(today().toLocaleDateString(undefined,{dateStyle:'long'}))+'</small><p>My love,</p><p>'+safe(love(G.messages[dayNumber()]))+'</p><footer>Always yours, '+safe(G.me==='[MY NAME]'?'me':G.me)+' ♡</footer></div><div class="row"><button class="primary" id="arrive">Come home</button><button id="again">Read again</button></div>';
  $('arrive').onclick=goHome;
  $('again').onclick=()=>openRoom('letter')
};
async function unseal(){
  const envelope=$('env').querySelector('img');
  if(envelope.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    $('env').disabled=$('letterButton').disabled=true;
    try { await envelope.animate([{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-12px) rotate(3deg)'},{transform:'translateY(-5px) scale(1.05)'}],{duration:330,easing:'ease-out'}).finished } catch {}
    $('env').disabled=$('letterButton').disabled=false;
  }
  if(!modal.open)openRoom('letter');
}
$('env').onclick=$('letterButton').onclick=unseal;
const img=(name,alt='')=>'<img src="art/'+name+'.svg" alt="'+safe(alt)+'">';
const doodles={
book:'<path fill="#63618c" d="M5 19h20l5 3 5-3h20v24H34l-4 3-5-3H5z"/><path fill="#efe3b9" d="M8 16h16l6 3 6-3h16v23H36l-6 3-6-3H8z"/><path fill="#fff5d9" d="M9 13h14l6 3v22l-6-3H9zm23 3 6-3h13v22H38l-6 3z"/><path stroke="#b6a891" d="M12 21h10m-10 5h12m12-5h11m-11 5h11"/><path fill="#eed087" d="m43 2 2 4 4 1-4 1-2 4-1-4-4-1 4-1z"/>',
journal:'<path fill="#625472" d="M15 6h31v39H15z"/><path fill="#ecc2ce" d="M17 7h27v34H17z"/><path fill="#fff5e0" d="M18 39h26v4H18zM22 15h17v12H22z"/><path fill="#b76e89" d="M26 17h3v2h2v-2h4v5h-2v2h-4v-2h-3z"/><path stroke="#77637d" stroke-width="2" d="M12 12h7m-7 8h7m-7 8h7m-7 8h7"/>',
camera:'<path fill="#585977" d="M8 16h9v-5h12v5h23v24H8z"/><path fill="#a9cbe2" d="M10 18h40v19H10z"/><path fill="#fff2df" d="M10 26h40v6H10zM18 13h9v4h-9z"/><path fill="#646783" d="M24 20h11v2h3v11h-3v3H24v-3h-3V23h3z"/><path fill="#d3e4f2" d="M26 23h7v2h2v6h-2v2h-7v-2h-2v-6h2z"/><path fill="#fff" d="M26 25h4v3h-4zM42 20h5v3h-5z"/>'};
function doodle(type){
  return '<svg class="gift-doodle" viewBox="0 0 60 48" shape-rendering="crispEdges" aria-hidden="true">'+doodles[type]+'</svg>'
}
const corners=[
  ['flowers','The flower stall','Pick your stems and watch them bloom.','#e3ecd3','<img src="art/flower-stall.svg" alt="">'],
  ['gallery','Gallery of Us','Step inside our little museum.','#dfebdd','<img src="gallery/frame.svg" alt="">'],
  ['birthday','Your birthday','A wish for December 22.','#f3dce2','<img src="art/wish-cake.svg" alt="">'],
['maze','Find me for a hug','A tiny maze with me at the end.','#dbe9d8','<span class="duo">'+img('girl')+img('boy')+'</span>'],
['sea','I miss him','Meet me by the waves.','#cce2ec','<span class="duo">'+img('lion-girl')+img('lion-boy')+'</span>'],
['stories','Bedtime stories','One more page before sleep.','#cfcde7',doodle('book')],
['booth','Cloud photobooth','Three little moments to keep.','#d4eaf3',doodle('camera')],
['journal','Let it out','A quiet page for your thoughts.','#eedbdc',doodle('journal')],
['music','Now playing','Two cats and your soundtrack.','#e4ddee','<span class="duo">'+img('cat-girl')+img('cat-boy')+'</span>']];
$('cards').innerHTML=corners.map(([key,title,sub,color,art])=>'<button class="card" data-room="'+key+'"><span class="picture '+key+'" style="--tint:'+color+'">'+art+'</span><span class="cardtext"><strong>'+title+'</strong><small>'+sub+'</small></span></button>').join('');
$('extraButtons').innerHTML='<button data-room="openwhen">✉ Open when…</button><button data-room="jar">♡ Reasons I love you</button><button data-room="mood">☀ Mood check-in</button>';
routes.breathe=()=>{
  room.innerHTML='<h2>Breathe with me</h2><p>'+safe(love(pick(G.reassurances)))+'</p><div class="orb" aria-hidden="true">♡</div><h3 id="phase" aria-live="polite"></h3><div id="seconds"></div>';
  let start=Date.now(),last='';
  function tick(){
    let s=Math.floor((Date.now()-start)/1000)%14,p=s<4?'Breathe in':s<8?'Hold gently':'Breathe out';
    if(last!==p){
      $('phase').textContent=p;
      let o=room.querySelector('.orb');
      o.style.transitionDuration=p==='Breathe out'?'6s':'4s';
      o.style.transform=p==='Breathe out'?'scale(.85)':'scale(1.25)';
      last=p
    }
    $('seconds').textContent=(s<4?4-s:s<8?8-s:14-s)+' seconds'
  }
  tick();
  let timer=setInterval(tick,200);
  dispose=()=>clearInterval(timer)
};
function choices(title,options,action){
  room.innerHTML='<h2>'+title+'</h2><div class="row" id="choices"></div><p class="note" id="reply" aria-live="polite" hidden></p>';
  for(const [k,v] of Object.entries(options)){
    let b=document.createElement('button');
    b.textContent=k;
    b.onclick=()=>{
      let n=$('reply');
      n.hidden=false;
      n.textContent=love(v);
      action?.(k)
    };
    $('choices').append(b)
  }
}
routes.openwhen=()=>choices('Open when…',G.openWhen);
routes.jar=()=>{
  choices('Reasons I love you',{'Pull a little note':pick(G.reasons)});
  $('choices').firstChild.onclick=()=>{
    let n=$('reply');
    n.hidden=false;
    n.textContent=love(pick(G.reasons.filter(x=>love(x)!==n.textContent)))
  }
};
routes.mood=()=>{
  choices('How is your heart today?',G.moods,k=>save('mood',{day:dateKey(today()),key:k}));
  let m=read('mood',{});
  if(m.day===dateKey(today())&&G.moods[m.key]){
    $('reply').hidden=false;
    $('reply').textContent=m.key+'　'+love(G.moods[m.key])
  }
};
routes.music=()=>{
  const panel=document.createElement('section');
  room.append(panel);
  window.Music.panel(panel);
};
window.Music?.init();
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

if(location.hash==='#home') goHome();
