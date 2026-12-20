'use strict';
(() => {
  routes.gallery = () => location.assign('./gallery/');
  routes.flowers = () => { location.assign('./bouquet/'); };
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

