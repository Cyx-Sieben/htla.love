'use strict';
// The illustration is assembled from the stems she picks, in their picking order.
(() => {
  const flowers = G.flowers;
  const stemPlaces = [[82,70],[126,54],[170,72],[61,99],[190,101],[104,93],[148,100]];
  const heads = {
    tulip: '<path d="M-15-14l9 6L0-18l6 10 9-6v16Q10 18 0 17Q-11 16-15 2Z"/><path d="M-10-5q1 13 8 16" fill="none" stroke="#fff" opacity=".45" stroke-width="3"/>',
    daisy: '<g fill="#fff8dc">'+Array.from({length:8},(_,i)=>'<ellipse rx="5" ry="10" cy="-10" transform="rotate('+i*45+')"/>').join('')+'</g><circle r="6" fill="#dda73e"/>',
    lavender: '<g>'+[-12,-3,6].map(y=>'<ellipse cx="-4" cy="'+y+'" rx="4" ry="7" transform="rotate(-18 -4 '+y+')"/><ellipse cx="4" cy="'+(y-4)+'" rx="4" ry="7" transform="rotate(18 4 '+(y-4)+')"/>').join('')+'</g>',
    poppy: '<g>'+[0,72,144,216,288].map(a=>'<ellipse cy="-8" rx="8" ry="11" transform="rotate('+a+')"/>').join('')+'</g><circle r="5" fill="#554358"/>'
  };
  function bouquet(stems, paper) {
    let drawn=stems.map((key,i)=>{
      const [x,y]=stemPlaces[i];
      return '<path d="M126 176 Q'+x+' 120 '+x+' '+y+'" stroke="#66845f" stroke-width="3" fill="none"/><path d="M'+((x+126)/2)+' 125q-17-2-21-15 18 1 21 15" fill="#8ba67c"/><g transform="translate('+x+' '+y+')" fill="'+flowers.types[key].color+'">'+heads[key]+'</g>';
    }).join('');
    const wrap=paper?'<path d="m73 119 50 13 54-17-38 77-17 6z" fill="'+flowers.wraps[paper]+'" stroke="#9b808b" stroke-width="2"/><path d="m76 121 52 18-6 50z" fill="#fff" opacity=".25"/><path d="M129 157q-29-22-19-5 5 7 19 5 23-19 18-4-5 8-18 4l-13 20m13-20 13 17" fill="none" stroke="#96617b" stroke-width="4"/>':'';
    return '<svg viewBox="0 0 250 210" role="img" aria-label="'+safe((paper?'Wrapped bouquet':'Arrangement')+' with '+stems.length+' flowers')+'"><ellipse cx="126" cy="194" rx="50" ry="5" fill="#998e9b" opacity=".15"/>'+drawn+wrap+'</svg>';
  }
  routes.flowers=()=>{
    const saved=read('bouquet',null);
    let stems=Array.isArray(saved?.stems)?saved.stems.filter(k=>Object.hasOwn(flowers.types,k)).slice(0,7):[];
    let paper=Object.hasOwn(flowers.wraps,saved?.paper)?saved.paper:Object.keys(flowers.wraps)[0];
    let wrapped=Boolean(stems.length && saved?.wrapped);
    room.innerHTML='<h2>The flower stall</h2><div class="flower-bench" id="arrangement"></div><p id="flowerStatus" aria-live="polite"></p><div id="florist"></div>';
    function render(){
      $('arrangement').innerHTML=stems.length?bouquet(stems,wrapped?paper:null):'<img src="art/flower-stall.svg" alt="A sample bouquet in paper">';
      $('flowerStatus').textContent=wrapped?love(flowers.note):stems.length?'Your stems · '+stems.map(k=>flowers.types[k].name).join(', '):'Choose up to seven stems. Tap a flower again to add another.';
      const controls=$('florist');
      controls.replaceChildren();
      function button(label,action,disabled=false){
        const btn=document.createElement('button');btn.textContent=label;btn.disabled=disabled;
        btn.onclick=()=>{action();const ok=save('bouquet',{stems,paper,wrapped});render();if(!ok)$('flowerStatus').textContent+=' This browser could not save your bouquet.';};
        controls.append(btn);return btn;
      }
      if(wrapped){
        button('Untie the ribbon',()=>{wrapped=false});
        return;
      }
      for(const [key,type] of Object.entries(flowers.types)){
        button(type.name,()=>stems.push(key),stems.length>=7).style.borderBottom='4px solid '+type.color;
      }
      const label=document.createElement('label');label.textContent='Wrapping paper';
      const select=document.createElement('select');
      for(const name of Object.keys(flowers.wraps))select.add(new Option(name,name,false,name===paper));
      select.onchange=()=>{paper=select.value;save('bouquet',{stems,paper,wrapped})};
      label.append(select);controls.append(label);
      button('Remove last stem',()=>stems.pop(),!stems.length);
      button('Wrap my bouquet',()=>{wrapped=true},!stems.length).className='primary';
    }
    render();
  };
  routes.birthday=()=>{
    const b=G.birthday;
    const now=today();
    const month=b.month-1;
    const isBirthday=now.getMonth()===month && now.getDate()===b.day;
    let next=new Date(now.getFullYear(),month,b.day);
    if(calendarDay(next)<calendarDay(now))next.setFullYear(next.getFullYear()+1);
    const remaining=calendarDay(next)-calendarDay(now);
    const dateLabel=next.toLocaleDateString('en-GB',{day:'numeric',month:'long'});
    room.innerHTML='<div class="smallcap">'+safe(dateLabel.toUpperCase())+'</div><h2>'+safe(isBirthday?love(b.greeting):'Your birthday corner')+'</h2><p>'+(isBirthday?'Today is yours, my love.':remaining+' '+(remaining===1?'day':'days')+' until your birthday. Your card is here whenever you want it.')+'</p><div class="cake-table"><img src="art/wish-cake.svg" alt="A pink birthday cake with three lit candles"></div><button class="primary" id="wish">Make a wish &amp; blow out the candles</button><div id="birthdayLetter" aria-live="polite"></div>';
    $('wish').onclick=()=>{
      $('wish').hidden=true;
      const picture=room.querySelector('.cake-table');
      picture.classList.add('wished');
      picture.innerHTML='<img src="art/wish-cake-unlit.svg" alt="Birthday cake with candles blown out"><span aria-hidden="true">✦　♡　✧</span>';
      $('birthdayLetter').innerHTML='<div class="letter"><small>'+safe(dateLabel)+'</small><h3>'+safe(love(b.greeting))+'</h3><p>'+safe(love(b.letter))+'</p></div><button data-room="flowers">Pick your birthday bouquet</button>';
    };
  };
})();
