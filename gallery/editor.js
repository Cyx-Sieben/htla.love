const $ = id => document.getElementById(id);
let album;
function draw(){
  $('rows').replaceChildren();
  album.forEach((photo,i)=>{
    const row=document.createElement('li'),img=new Image(),caption=document.createElement('input'),remove=document.createElement('button');
    img.src=photo.src; img.alt=''; caption.value=photo.caption||''; caption.setAttribute('aria-label','Caption for frame '+(i+1));
    caption.oninput=()=>photo.caption=caption.value;
    remove.textContent='Remove'; remove.onclick=()=>{album.splice(i,1);draw()};
    row.append(img,caption,remove);$('rows').append(row);
  });
}
try{
  const r=await fetch('album.json'); if(!r.ok)throw Error();
  album=await r.json();draw();$('save').disabled=$('files').disabled=false;
}catch{$('msg').textContent='Open the editor from your running site so it can read album.json.'}
$('files').onchange=async()=>{
  const files=Array.from($('files').files); $('files').disabled=$('save').disabled=true;
  let failed=0;
  for(const file of files){
    const url=URL.createObjectURL(file);
    try{
      const image=new Image();image.src=url;await image.decode();
      const scale=Math.min(1,1200/Math.max(image.width,image.height)),canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
      canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
      album.push({src:canvas.toDataURL('image/webp',.80),caption:file.name.replace(/\.[^.]+$/,'')});
    }catch{failed++}finally{URL.revokeObjectURL(url)}
  }
  draw();$('files').value='';$('files').disabled=$('save').disabled=false;
  $('msg').textContent=failed?failed+' image(s) could not be read. Try JPEG or PNG.':'Your frames are ready to export.';
};
$('save').onclick=()=>{
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(album,null,2)],{type:'application/json'}));
  link.href=url;link.download='album.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
  $('msg').textContent='Replace gallery/album.json in your published site with the downloaded file.';
};
