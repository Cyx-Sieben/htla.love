'use strict';
// Frames are rendered directly onto the exported strip. Camera and files never leave the device.
routes.booth=()=>{
  let stream=null,source=null,alive=true,busy=false,shots=[],url=null,cameraRequest=0,uploadRequest=0;
  room.innerHTML='<h2>Cloud photobooth</h2><p>Three snapshots for our little cloud album. Photos stay on your device.</p><div class="booth-stage"><img id="mascot" src="art/puppy.svg" alt="White cloud puppy with floppy ears"><video id="camera" class="booth-preview" muted playsinline autoplay hidden></video><img id="uploadView" class="booth-preview" alt="Your chosen photo" hidden><strong id="count" aria-live="polite"></strong></div><div class="row"><button id="startCamera">Use camera</button><label class="btn">Choose photo<input id="file" type="file" accept="image/*" class="visually"></label></div><div class="row"><label>Frame<select id="frame"><option>Cloud post</option><option>Berry picnic</option><option>Moon mail</option></select></label><label>Filter<select id="filter"><option>Original</option><option>Soft pink</option><option>Vintage</option><option>Black & white</option></select></label><label>Sticker<select id="sticker"><option>♡</option><option>🎀</option><option>⭐</option><option>Sea lion</option><option>Cat</option></select></label></div><button class="primary" id="snap" disabled>Take shot 1 of 3</button><p class="msg" id="boothMsg" aria-live="polite"></p><canvas id="strip" class="strip" hidden></canvas><div class="row" id="export"></div>';
  const video=$('camera'),photo=$('uploadView'),mascot=$('mascot'),snap=$('snap'),msg=$('boothMsg'),canvas=$('strip');
  const filters=['none','sepia(.16) saturate(.85)','sepia(.55) contrast(.9)','grayscale(1)'];
  function stop(){
    if(stream)stream.getTracks().forEach(t=>t.stop());
    stream=null;
    video.srcObject=null
  }
  function show(s){
    source=s;
    video.hidden=s!==video;
    photo.hidden=s!==photo;
    mascot.hidden=!!s;
    snap.disabled=!s||busy||shots.length===3
  }
  $('startCamera').onclick=async()=>{
    let n=++cameraRequest;
    try{
      if(!navigator.mediaDevices?.getUserMedia)throw Error();
      let next=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
      if(!alive||n!==cameraRequest){
        next.getTracks().forEach(t=>t.stop());
        return
      }
      uploadRequest++;
      stop();
      stream=next;
      video.srcObject=next;
      await video.play();
      if(alive&&n===cameraRequest){
        show(video);
        msg.textContent='Camera ready.'
      }
    }catch{
      if(alive&&n===cameraRequest){
        stop();
        show(photo.naturalWidth?photo:null);
        msg.textContent='The camera is unavailable. Choose a photo to make your strip.'
      }
    }
  };
  $('file').onchange=async e=>{
    let file=e.target.files[0];
    if(!file)return;
    let n=++uploadRequest;
    ++cameraRequest;
    const next=URL.createObjectURL(file);
    let probe=new Image();
    probe.src=next;
    try{
      await probe.decode();
      if(!alive||n!==uploadRequest){
        URL.revokeObjectURL(next);
        return
      }
      stop();
      if(url)URL.revokeObjectURL(url);
      url=next;
      photo.src=url;
      await photo.decode();
      if(alive&&n===uploadRequest){
        show(photo);
        msg.textContent='Photo ready. Choose a new one between shots if you like.'
      }
    }catch{
      URL.revokeObjectURL(next);
      if(alive)msg.textContent='Try another photo in JPG, PNG or WebP format.'
    }
  };
  function filter(){
    let f=filters[$('filter').selectedIndex];
    video.style.filter=photo.style.filter=f
  }
  $('filter').onchange=filter;
  function take(){
    const c=document.createElement('canvas');
    c.width=480;
    c.height=340;
    const ctx=c.getContext('2d');
    let w=source.videoWidth||source.naturalWidth,h=source.videoHeight||source.naturalHeight;
    if(!w||!h)throw Error();
    let ratio=Math.max(480/w,340/h);
    ctx.drawImage(source,(480-w*ratio)/2,(340-h*ratio)/2,w*ratio,h*ratio);
// Pixel transforms also work in mobile browsers lacking canvas filter support.
    let mode=$('filter').selectedIndex;
    if(mode){
      let frame=ctx.getImageData(0,0,480,340),p=frame.data;
      for(let i=0;i<p.length;i+=4){
        let r=p[i],g=p[i+1],b=p[i+2],l=.299*r+.587*g+.114*b;
        if(mode===3)p[i]=p[i+1]=p[i+2]=l;else if(mode===2){
          p[i]=.65*r+.35*l+16;
          p[i+1]=.65*g+.35*l+5;
          p[i+2]=.65*b+.35*l-13
        }else{
          p[i]=.88*r+30;
          p[i+1]=.88*g+16;
          p[i+2]=.88*b+25
        }
      }
      ctx.putImageData(frame,0,0)
    }
    return c
  }
  const spriteFiles={Cat:'cat-girl','Sea lion':'lion-girl',Puppy:'puppy'},sprites={};
  for(const [k,f] of Object.entries(spriteFiles)){
    sprites[k]=new Image();
    sprites[k].src='art/'+f+'.svg'
  }
  function render(){
    if(shots.length!==3)return;
    const palettes=[['#d8eafa','#426284','#fffaf2'],['#f2d4df','#794556','#fff3e4'],['#333951','#f6dfac','#505772']],pal=palettes[$('frame').selectedIndex];
    canvas.width=560;
    canvas.height=1310;
    let c=canvas.getContext('2d');
    c.fillStyle=pal[0];
    c.fillRect(0,0,560,1310);
    c.fillStyle=pal[1];
    c.textAlign='center';
    c.font='italic bold 36px Georgia';
    c.fillText($('frame').value,280,55);
    c.font='18px monospace';
    c.fillText('✦  LITTLE HOME PHOTO CLUB  ✦',280,86);
    shots.forEach((pic,i)=>{
      let y=112+i*360;
      c.fillStyle=pal[2];
      c.fillRect(32,y-7,496,354);
      c.drawImage(pic,40,y);
      let sticker=$('sticker').value;
      if(sprites[sticker]?.complete&&sprites[sticker].naturalWidth)c.drawImage(sprites[sticker],455,y+275,76,64);else{
        c.font='42px sans-serif';
        c.fillStyle='#a14e75';
        c.fillText(sticker,484,y+325)
      }
    });
    if(sprites.Puppy.complete&&sprites.Puppy.naturalWidth)c.drawImage(sprites.Puppy,14,1190,100,75);
    c.font='bold 29px Georgia';
    c.fillStyle=pal[1];
    c.fillText((G.her==='[HER NAME]'?'You':G.her)+' + '+(G.me==='[MY NAME]'?'Me':G.me),305,1229,385);
    c.font='19px monospace';
    c.fillText(dateKey(today()),305,1261);
    canvas.hidden=false
  }
  $('frame').onchange=$('sticker').onchange=render;
  snap.onclick=async()=>{
    if(!source||busy||shots.length>=3)return;
    busy=true;
    snap.disabled=true;
    $('file').disabled=$('startCamera').disabled=true;
    try{
      for(let n=3;n>0;n--){
        $('count').textContent=n;
        await new Promise(r=>setTimeout(r,850));
        if(!alive)return
      }
      $('count').textContent='♡';
      shots.push(take());
      let stage=room.querySelector('.booth-stage');
      stage.classList.remove('flash');
      void stage.offsetWidth;
      stage.classList.add('flash');
      if(shots.length===3){
        render();
        stop();
        snap.textContent='Strip complete';
        $('export').innerHTML='<button class="primary" id="download">Download PNG</button><button id="retake">New strip</button>';
        $('download').onclick=()=>{
          let a=document.createElement('a');
          a.href=canvas.toDataURL('image/png');
          a.download='our-cloud-strip-'+dateKey(today())+'.png';
          a.click()
        };
        $('retake').onclick=()=>openRoom('booth');
        msg.textContent='Your strip is ready. Pick a frame, then save it.';
        $('download').focus()
      }else{
        snap.textContent='Take shot '+(shots.length+1)+' of 3';
        msg.textContent='Shot '+shots.length+' tucked away.'
      }
    }catch{
      if(alive)msg.textContent='That shot didn’t develop. Choose a photo and try again.'
    }finally{
      busy=false;
      if(alive){
        $('count').textContent='';
        snap.disabled=!source||shots.length>=3;
        $('file').disabled=$('startCamera').disabled=shots.length===3
      }
    }
  };
  dispose=()=>{
    alive=false;
    stop();
    if(url)URL.revokeObjectURL(url)
  }
};
