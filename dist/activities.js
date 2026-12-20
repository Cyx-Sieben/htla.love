'use strict';
// Shuffle without repeating the last maze at the boundary between two bags.
let bag=[],lastMaze=read('lastMaze',-1);
function nextMaze(){
  if(!bag.length){
    bag=G.mazes.map((_,i)=>i);
    for(let i=bag.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [bag[i],bag[j]]=[bag[j],bag[i]]
    }
    if(bag.at(-1)===lastMaze)[bag[0],bag[bag.length-1]]=[bag.at(-1),bag[0]]
  }
  lastMaze=bag.pop();
  save('lastMaze',lastMaze);
  return G.mazes[lastMaze]
}
routes.maze=()=>{
  const map=nextMaze();
  let x=1,y=1,won=false,start=null;
  room.innerHTML='<h2>Find me for a hug</h2><p>Meet me in the middle. Take all the time you need.</p><div class="grid" id="garden" role="img" aria-label="Garden maze"></div><div class="pad" id="pad"></div><p class="hint">Use the arrows, WASD, or swipe the garden.</p><div id="win" aria-live="polite"></div>';
  const garden=$('garden'),dirs={Up:[0,-1],Left:[-1,0],Down:[0,1],Right:[1,0]};
  function draw(){
    garden.innerHTML=map.flatMap((row,j)=>[...row].map((tile,i)=>'<span class="'+(tile==='#'?'wall':'')+'">'+(i===4&&j===4?img('boy','Your hug is here'):'')+(i===x&&j===y?img('girl','You'):'')+'</span>')).join('');
    garden.querySelector('[alt="You"]').className='step';
    garden.setAttribute('aria-label','Garden maze, row '+(y+1)+', column '+(x+1)+'. Goal row 5, column 5. Available: '+Object.keys(dirs).filter(k=>map[y+dirs[k][1]]?.[x+dirs[k][0]]==='.').join(', '))
  }
  function move(k){
    if(won)return;
    let [dx,dy]=dirs[k];
    if(map[y+dy]?.[x+dx]!=='.')return;
    x+=dx;
    y+=dy;
    draw();
    if(x===4&&y===4){
      won=true;
      let n=Number(read('hugNumber',0))%G.hugs.length;
      save('hugNumber',n+1);
      $('win').innerHTML='<div class="note hug"><div>'+img('girl')+img('boy')+'<b>♡ ✦</b></div><h3>There you are.</h3><p>'+safe(love(G.hugs[n]))+'</p><button class="primary" id="replay">Play again</button></div>';
      $('replay').onclick=()=>openRoom('maze');
      $('replay').focus();
      $('pad').hidden=true
    }
  }
  for(const [i,k] of Object.keys(dirs).entries()){
    let b=document.createElement('button');
    b.textContent=['▲','◀','▼','▶'][i];
    b.setAttribute('aria-label','Move '+k.toLowerCase());
    b.onclick=()=>move(k);
    $('pad').append(b)
  }
  function keyboard(e){
    let k=({w:'Up',a:'Left',s:'Down',d:'Right'})[e.key.toLowerCase()]||e.key.replace('Arrow','');
    if(dirs[k]){
      e.preventDefault();
      move(k)
    }
  }
  document.addEventListener('keydown',keyboard);
  garden.onpointerdown=e=>{
    start=[e.clientX,e.clientY];
    garden.setPointerCapture(e.pointerId)
  };
  garden.onpointerup=e=>{
    if(!start)return;
    let a=e.clientX-start[0],b=e.clientY-start[1];
    start=null;
    if(Math.max(Math.abs(a),Math.abs(b))>12)move(Math.abs(a)>Math.abs(b)?a>0?'Right':'Left':b>0?'Down':'Up')
  };
  draw();
  dispose=()=>document.removeEventListener('keydown',keyboard)
};
routes.sea=()=>{
  let count=0;
  room.innerHTML='<h2>I miss him</h2><button class="cove" id="beach" aria-label="Cuddle the shark and sea lion"><canvas aria-label="A smiling shark in square glasses holds a blue sea lion in round glasses as they watch the ocean." role="img"></canvas></button><p class="hint">Tap them for a little squeeze.</p><button class="primary" id="miss">I miss you</button><p class="msg" id="seaLine" aria-live="polite"></p>';
  const cove=mountCove($('beach').querySelector('canvas'));
  const timers=new Set();
  function pop(){
    const h=document.createElement('span');
    h.className='heart';
    h.style.left=(35+Math.random()*30)+'%';
    h.style.top='44%';
    h.textContent='♥';
    $('beach').append(h);
    let t=setTimeout(()=>{
      h.remove();
      timers.delete(t)
    },1400);
    timers.add(t)
  }
  $('beach').onclick=()=>{
    cove.hug();
    pop();
    if(++count===5)$('seaLine').textContent=love(G.secret)
  };
  $('miss').onclick=()=>{
    pop();
    pop();
    $('seaLine').textContent=love('I miss you too, [HER NAME]. See you soon.');
    cove.hug();
  };// A low-pass noise loop gives the beach a quiet swell when sound is enabled.
  let wave=null, swell=null, volume=null;
  function stopWaves(){
    if(wave){
      wave.stop();
      swell.stop();
      wave.disconnect();
      swell.disconnect();
      volume.disconnect();
      wave=swell=volume=null
    }
  }
  function waves(){
    stopWaves();
    if(muted||!audioCtx)return;
    const buffer=audioCtx.createBuffer(1,audioCtx.sampleRate*3,audioCtx.sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    wave=audioCtx.createBufferSource();
    wave.buffer=buffer;
    wave.loop=true;
    const filter=audioCtx.createBiquadFilter();
    filter.type='lowpass';
    filter.frequency.value=650;
    volume=audioCtx.createGain();
    volume.gain.value=.055;
    swell=audioCtx.createOscillator();
    swell.frequency.value=.15;
    const depth=audioCtx.createGain();
    depth.gain.value=.03;
    swell.connect(depth).connect(volume.gain);
    wave.connect(filter).connect(volume).connect(audioCtx.destination);
    swell.start();
    wave.start();
  }
  waves();
  document.addEventListener('soundchange',waves);
  let loop=setInterval(pop,2600);
  dispose=()=>{
    clearInterval(loop);
    cove.close();
    timers.forEach(clearTimeout);
    document.removeEventListener('soundchange',waves);
    stopWaves()
  }
};
routes.stories=()=>{
  let timer,dim=read('readerDim',true),size=Number(read('readerSize',20));
  function theme(){
    room.classList.toggle('nightroom',dim)
  }
  function shelf(){
    room.innerHTML='<h2>Bedtime stories</h2><p>☾　Choose a story to tuck into.</p><div class="shelf" id="shelf"></div>';
    G.stories.forEach((s,i)=>{
      let b=document.createElement('button');
      b.textContent='✧　'+s.title;
      b.onclick=()=>book(i);
      $('shelf').append(b)
    });
    theme()
  }
  function book(i){
    let s=G.stories[i];
    room.innerHTML='<div class="smallcap">☾　BEDTIME LIBRARY</div><h2>'+safe(s.title)+'</h2><div class="row"><button id="minus" aria-label="Smaller text">A−</button><button id="plus" aria-label="Larger text">A+</button><button id="dim">Night mode</button><label>Sleep timer<select id="timer"><option value="0">Off</option><option value="5">5 minutes</option><option value="10">10 minutes</option><option value="20">20 minutes</option></select></label></div><div class="book" id="text"></div><button class="primary" id="night">Goodnight ♡</button>';
    $('text').textContent=love(s.text);
    function resize(){
      size=Math.max(16,Math.min(32,size));
      $('text').style.fontSize=size+'px';
      save('readerSize',size)
    }
    resize();
    $('minus').onclick=()=>{
      size-=2;
      resize()
    };
    $('plus').onclick=()=>{
      size+=2;
      resize()
    };
    $('dim').setAttribute('aria-pressed',String(dim));
    $('dim').onclick=()=>{
      dim=!dim;
      theme();
      save('readerDim',dim);
      $('dim').setAttribute('aria-pressed',String(dim))
    };
    $('timer').onchange=e=>{
      clearTimeout(timer);
      let m=Number(e.target.value);
      if(m)timer=setTimeout(()=>end(true),m*60000)
    };
    $('night').onclick=()=>end(false);
    modal.scrollTop=0
  }
  function end(asleep){
    clearTimeout(timer);
    room.innerHTML='<h2>Goodnight, my love.</h2><p class="book">'+safe(love(G.goodnight))+'</p><button id="wake">Return to the library</button>';
    room.classList.toggle('sleeping',asleep);
    $('wake').onclick=()=>{
      room.classList.remove('sleeping');
      shelf()
    };
    modal.scrollTop=0
  }
  dispose=()=>clearTimeout(timer);
  shelf()
};
routes.journal=()=>{
  let id=null;
  const backgrounds=['repeating-linear-gradient(#fff4df 0 30px,#e4d3c1 31px)','#303752','radial-gradient(circle at 10px 10px,#f5c3d2 2px,transparent 3px) 0 0/32px 32px,#fff0f4','repeating-linear-gradient(90deg,#f2dfc8 0 18px,#efe0d0 18px 36px)','#d7ebee','#f8e5d2','linear-gradient(#ccdeef,#faf9ed)','repeating-conic-gradient(#e5ddf2 0 25%,#f6f0fa 0 50%) 0 0/26px 26px'];
  let prefs=read('paper',{theme:0,font:'Georgia',ink:'#3e3d56'});
  room.innerHTML='<h2>Let it out</h2><p>This page is yours. Your entries stay in this browser.</p><div class="row"><label>Paper<select id="paper"></select></label><label>Writing style<select id="font"><option>Georgia</option><option>Segoe Print</option><option>monospace</option><option>system-ui</option></select></label><label>Ink<input type="color" id="ink"></label></div><textarea id="entry" aria-label="Journal entry" placeholder="Today, I feel…" maxlength="50000"></textarea><div class="row"><button class="primary" id="keep">Save entry</button><button id="release">Let it go</button><button id="fresh">New page</button></div><p class="msg" id="journalMsg" aria-live="polite"></p><h3>Past entries</h3><div class="entries" id="entries"></div>';
  G.papers.forEach((v,i)=>$('paper').add(new Option(v,i)));
  const entries=()=>read('journal',[]);
  function apply(){
    $('paper').value=prefs.theme;
    $('font').value=prefs.font;
    $('ink').value=prefs.ink;
    let t=$('entry');
    t.style.background=backgrounds[prefs.theme];
    t.style.fontFamily=prefs.font;
    t.style.color=prefs.ink;
    save('paper',prefs)
  }
  apply();
  $('paper').onchange=()=>{
    prefs.theme=+$('paper').value;
    prefs.ink=prefs.theme===1?'#fff4df':'#3e3d56';
    apply()
  };
  $('font').onchange=()=>{
    prefs.font=$('font').value;
    apply()
  };
  $('ink').oninput=()=>{
    prefs.ink=$('ink').value;
    apply()
  };
  function clear(){
    id=null;
    $('entry').value='';
    $('keep').textContent='Save entry'
  }
  function list(){
    $('entries').replaceChildren();
    if(!entries().length)$('entries').textContent='Your saved pages will appear here.';
    for(const item of entries()){
      const row=document.createElement('div'),edit=document.createElement('button'),del=document.createElement('button');
      row.className='row';
      edit.textContent=item.date+' · '+item.text.slice(0,35);
      edit.onclick=()=>{
        id=item.id;
        prefs={...item.prefs};
        apply();
        $('entry').value=item.text;
        $('keep').textContent='Save changes';
        $('entry').focus()
      };
      del.textContent='Delete';
      del.onclick=()=>{
        if(!confirm('Delete this saved page?'))return;
        let ok=save('journal',entries().filter(e=>e.id!==item.id));
        if(ok&&id===item.id)clear();
        $('journalMsg').textContent=ok?'Page deleted.':'This browser could not delete the page.';
        list()
      };
      row.append(edit,del);
      $('entries').append(row)
    }
  }
  $('keep').onclick=()=>{
    let value=$('entry').value.trim();
    if(!value){
      $('entry').focus();
      return
    }
    let key=id||crypto.randomUUID?.()||String(Date.now());
    const item={id:key,date:dateKey(today()),text:value,prefs:{...prefs}};
    let ok=save('journal',[item,...entries().filter(e=>e.id!==key)]);
    if(ok)id=key;
    $('journalMsg').textContent=ok?'Your page is saved here.':'Storage is full or unavailable. Please copy your words before closing.';
    list()
  };
  let t;
  $('release').onclick=()=>{
    if(!$('entry').value.trim())return;
    $('entry').classList.add('release');
    t=setTimeout(()=>{
      clear();
      $('entry').classList.remove('release');
      $('journalMsg').textContent='You can set that down for a while. I’m here.'
    },650)
  };
  $('fresh').onclick=()=>{
    clear();
    $('entry').focus()
  };
  dispose=()=>clearTimeout(t);
  list()
};
