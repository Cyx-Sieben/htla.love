// One clock drives the tide, the flock and the pair's shared breathing motion.
// The artwork can be replaced independently in dist/art/cove-*.webp.
function mountCove(canvas) {
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const art = Object.fromEntries(['shore', 'moon', 'pair'].map(key => {
    const img = new Image();
    img.src = 'art/cove-' + key + '.webp';
    return [key, img];
  }));
  let frame, stopped = false, hugged = -10000, lastPaint = -1000;
  const width = canvas.width = 720, height = canvas.height = 480;
  function cloud(x, y, size, night) {
    ctx.save(); ctx.translate(Math.round(x), y); ctx.scale(size, size);
    ctx.fillStyle = night ? '#454274' : '#e6a6aa';
    const tiers = [[0,10,70,4],[8,6,52,5],[19,2,28,5],[24,0,14,3]];
    for (const rect of tiers) ctx.fillRect(...rect);
    ctx.fillStyle = night ? '#67618e' : '#ffd0b3';
    ctx.fillRect(24,0,14,2); ctx.fillRect(9,6,11,2);ctx.fillRect(46,6,11,2);
    ctx.restore();
  }
  function paint(now) {
    if(stopped) return;
    const night = new Date().getHours() < 7 || new Date().getHours() >= 19;
    const bg = night ? art.moon : art.shore;
    const t = motion.matches ? 0 : now / 1000;
    if (bg.naturalWidth && art.pair.naturalWidth && (now-lastPaint>40 || motion.matches)) {
      lastPaint = now;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(bg,0,0,width,height);
      // Shift narrow bands of the painted water. The shore and horizon stay anchored.
      for(let y=246;y<326;y+=3){
        const dx=Math.round(1.6*Math.sin(t*0.83+y*.19));
        const right=Math.round(655-(y-246)*.8);
        ctx.drawImage(bg,2*bg.width/width,y*bg.height/height,right*bg.width/width,3*bg.height/height,2+dx,y,right,3);
      }
      for(const [x,y,s,v] of [[35,62,1.5,1.3],[292,32,.86,.9],[485,89,1.1,1.8]]){
        cloud((x+150+t*v)%900-150,y,s,night);
      }
      ctx.fillStyle=night?'#9184af':'#795672';
      for(let i=0;i<4;i++){
        const x=Math.floor((230+i*20+t*5)%820-30), y=Math.round(113+Math.abs(i-2)*5+2*Math.sin(t*.5+i));
        const flap=Math.sin(t*2+i)>.1?-2:1;
        ctx.fillRect(x,y,3,2);ctx.fillRect(x-3,y+flap,3,2);ctx.fillRect(x+3,y+flap,3,2);
      }
      ctx.fillStyle=night?'#24234088':'#71485c77';ctx.beginPath();ctx.ellipse(220,434,120,12,0,0,2*Math.PI);ctx.fill();
      const breath = (1+Math.sin(t*1.15))/2;
      const squeeze = motion.matches ? 0 : Math.sin(Math.PI*Math.min(1,Math.max(0,(now-hugged)/1000)));
      ctx.save();ctx.translate(214,452);ctx.rotate((breath*.005+squeeze*.029));
      ctx.scale(1+breath*.008+squeeze*.014,1-breath*.014-squeeze*.035);
      if(night)ctx.filter='brightness(.81) saturate(.82) hue-rotate(8deg)';
      ctx.drawImage(art.pair,-166,-220,332,221);ctx.restore();
    }
    if(!motion.matches)frame=requestAnimationFrame(paint);
  }
  function refresh(){cancelAnimationFrame(frame);lastPaint=-1000;paint(performance.now())}
  for(const image of Object.values(art)) image.onload=refresh;
  motion.addEventListener('change',refresh); const clock=setInterval(refresh,60000);refresh();
  return { hug(){hugged=performance.now()}, close(){stopped=true;cancelAnimationFrame(frame);clearInterval(clock);motion.removeEventListener('change',refresh)} };
}
