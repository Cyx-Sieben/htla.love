/* Browser-only PKCE. Session storage keeps credentials scoped to this tab. */
window.Music = (() => {
  const key = 'little-home.spotify.';
  const client = () => window.GIFT?.spotifyClientId?.trim();
  const redirect = () => location.origin + location.pathname;
  const accounts = 'https://accounts.spotify.com';
  const scope = 'user-read-currently-playing user-read-playback-state';
  const read = name => { try { return JSON.parse(sessionStorage.getItem(key + name)); } catch { return null; } };
  const write = (name, value) => { try { sessionStorage.setItem(key + name, JSON.stringify(value)); return true; } catch { return false; } };
  const encode = bytes => btoa(String.fromCharCode(...bytes)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
  let tokens = read('tokens'), track, hiddenTrack, mini = false, busy = false, next = 0, generation = 0;
  let host, card, status = '', started = false, taps = 0;
  function button(label, action) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.onclick = action; return b;
  }
  function announce(message) { status = message; if(host?.isConnected) panel(host); }
  function disconnect() {
    generation++; tokens = null; write('tokens',null); track = null; next = 0; draw(); announce('Spotify is disconnected.');
  }
  async function connect() {
    try {
      const verifier = encode(crypto.getRandomValues(new Uint8Array(64)));
      const state = encode(crypto.getRandomValues(new Uint8Array(24)));
      const challenge = encode(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
      if(!write('pending',{state, verifier, at:Date.now()})) throw Error();
      const query = new URLSearchParams({client_id:client(),response_type:'code',redirect_uri:redirect(),scope,state,code_challenge:challenge,code_challenge_method:'S256'});
      location.assign(accounts + '/authorize?' + query);
    } catch { announce('Open this site over HTTPS with session storage enabled to connect.'); }
  }
  async function exchange(fields) {
    const current = generation;
    const response = await fetch(accounts + '/api/token',{method:'POST',body:new URLSearchParams({client_id:client(),...fields})});
    if(!response.ok) {
      if(response.status===400 || response.status===401) disconnect();
      throw Error();
    }
    const result = await response.json();
    if(current!==generation) throw Error();
    tokens = {access:result.access_token, refresh:result.refresh_token || tokens?.refresh, until:Date.now()+result.expires_in*1000};
    write('tokens',tokens);
  }
  async function callback() {
    const url = new URL(location.href);
    if(!url.searchParams.has('code') && !url.searchParams.has('error')) return;
    const pending = read('pending'), code = url.searchParams.get('code'), state = url.searchParams.get('state');
    ['code','error','state'].forEach(k=>url.searchParams.delete(k));
    history.replaceState(null,'',url); write('pending',null);
    if(!pending || state!==pending.state || Date.now()-pending.at>600000 || !code) {
      announce('Spotify sign-in was cancelled or expired. You can connect again.'); return;
    }
    try { await exchange({grant_type:'authorization_code',code,redirect_uri:redirect(),code_verifier:pending.verifier}); }
    catch { announce('Sign-in could not finish. Check the registered redirect address and try again.'); }
  }
  async function poll() {
    if(busy || document.hidden || !tokens || Date.now()<next) return;
    busy = true; const current = generation;
    try {
      if(Date.now()>tokens.until-60000) await exchange({grant_type:'refresh_token',refresh_token:tokens.refresh});
      const r = await fetch('https://api.spotify.com/v1/me/player/currently-playing',{headers:{Authorization:'Bearer '+tokens.access}});
      if(current!==generation) return;
      if(r.status===401) { tokens.until=0; throw Error(); }
      if(r.status===429) next=Date.now()+1000*(Number(r.headers.get('retry-after'))||30);
      if(r.status===403) {next=Date.now()+60000; throw Error('Check that this Spotify account is on the app’s allowed-users list.');}
      if(!r.ok) throw Error();
      const result = r.status===204 ? null : await r.json();
      if(current!==generation) return;
      const song = result?.is_playing && result.item?.type==='track' ? result.item : null;
      if(song?.uri!==track?.uri) { hiddenTrack=null; mini=false; }
      const changed = track?.uri!==song?.uri;
      track=song;
      if(changed) draw();
      announce(track?'Your listening cats are awake.':'Connected. Play a song in Spotify to wake the cats.');
    } catch(e) {
      if(current!==generation) return;
      track=null; draw(); announce(e.message.startsWith('Check that')?e.message:'Spotify is resting. Check your connection or reconnect.'); 
    } finally {busy=false;}
  }
  function draw() {
    if(!card) return;
    card.replaceChildren(); card.hidden=!track || hiddenTrack===track.uri;
    if(card.hidden) return;
    if(mini) {card.append(button('♫ Show listening cats',()=>{mini=false;draw();}));return;}
    const cats=button('',()=>{
      if(++taps%5===0) {const note=document.createElement('p');note.textContent=window.GIFT?.secret || 'I saved you the warmest spot beside me.';card.append(note);}
    });
    cats.className='listening-cats'; cats.setAttribute('aria-label','Pet the cuddling cats');
    cats.innerHTML='<img alt="" src="art/cat-boy.svg"><img alt="" src="art/cat-girl.svg"><span>♥</span>';
    const link=document.createElement('a');link.target='_blank';link.rel='noopener noreferrer';
    if(/^https:\/\/open\.spotify\.com\//.test(track.external_urls?.spotify)) link.href=track.external_urls.spotify;
    const cover=document.createElement('img');cover.alt='Album cover';cover.width=48;cover.height=48;
    if(track.album?.images?.[0]?.url) cover.src=track.album.images[0].url;
    const title=document.createElement('strong');title.textContent=track.name;
    const artists=document.createElement('small');artists.textContent=track.artists.map(a=>a.name).join(', ')+' · Spotify';
    const words=document.createElement('div');words.append(title,artists);link.append(cover,words);
    card.append(cats,link,button('Minimize',()=>{mini=true;draw();}),button('Dismiss',()=>{hiddenTrack=track.uri;draw();}));
  }
  function panel(container) {
    host=container; host.replaceChildren();
    const intro=document.createElement('p'); intro.textContent=status || (client()?'Connect Spotify to see your song with two cuddling cats.':'The listening cats are waiting for a Spotify Client ID in data.js.');
    host.append(intro);
    if(tokens) {
      if(track && hiddenTrack===track.uri)host.append(button('Show song',()=>{hiddenTrack=null;draw();panel(container);}));
      host.append(button('Disconnect Spotify',disconnect));
    } else if(client())host.append(button('Connect Spotify',connect));
  }
  async function init() {
    if(started)return;started=true;
    card=document.createElement('aside');card.className='little-music';card.hidden=true;card.setAttribute('aria-label','Now playing on Spotify');document.body.append(card);
    const style=document.createElement('style');style.textContent=`
    .little-music{position:fixed;bottom:1rem;right:1rem;z-index:8;width:min(290px,calc(100vw - 2rem));background:#fff9ef;color:#323650;border:2px solid #787b9f;padding:12px;border-radius:18px;box-shadow:3px 4px #c5bad3;animation:catSlide .35s ease-out}.little-music[hidden]{display:none}.little-music a{display:flex;align-items:center;gap:10px;color:inherit;margin:6px 0}.little-music small{display:block}.little-music button{min-height:44px}.listening-cats{position:relative;display:flex;align-items:end;background:transparent;border:0}.listening-cats img{width:64px;image-rendering:pixelated}.listening-cats img:first-child{margin-right:-18px;z-index:1;animation:catPat 2.5s infinite}.listening-cats span{color:#ba527c;animation:catHeart 2.5s infinite}@keyframes catPat{50%,65%{transform:translate(7px,2px) rotate(8deg)}}@keyframes catHeart{80%,100%{transform:translateY(-15px);opacity:0}}@keyframes catSlide{from{transform:translateY(15px);opacity:0}}@media(prefers-reduced-motion:reduce){.little-music,.little-music *{animation:none!important}}`;document.head.append(style);
    await callback(); await poll(); setInterval(poll,8000); window.addEventListener('focus',poll); document.addEventListener('visibilitychange',poll);
  }
  return {init,panel};
})();
