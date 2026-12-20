const $ = id => document.getElementById(id);
const size = 6;
let page = 0, album = [];
function show() {
  $('wall').replaceChildren();
  for (const photo of album.slice(page * size, (page + 1) * size)) {
    const frame = document.createElement('button'), img = new Image(), label = document.createElement('span');
    frame.className = 'frame';
    img.src = photo.src; img.alt = ''; label.textContent = photo.caption || 'Our photograph';
    frame.append(img, label);
    frame.onclick = () => {
      $('large').src = photo.src; $('large').alt = label.textContent; $('caption').textContent = label.textContent;
      $('viewer').showModal();
    };
    $('wall').append(frame);
  }
  const pages = Math.ceil(album.length / size);
  $('pages').hidden = pages <= 1; $('number').textContent = (page+1)+' / '+pages;
  $('prev').disabled = page === 0; $('next').disabled = page+1 >= pages;
  $('status').textContent = album.length ? 'Tap a frame to look closer.' : 'Our first frame is waiting for a memory.';
}
$('prev').onclick = () => { page--; show(); };
$('next').onclick = () => { page++; show(); };
$('close').onclick = () => $('viewer').close();
$('viewer').onclick = e => { if(e.target === $('viewer')) $('viewer').close(); };
try {
  const response = await fetch('album.json');
  if (!response.ok) throw Error();
  album = (await response.json()).filter(p => p && typeof p.src === 'string'); show();
} catch { $('status').textContent = 'The gallery could not open. Please refresh to try again.'; }
