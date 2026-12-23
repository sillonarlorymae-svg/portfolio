const dialog = document.getElementById('lightbox');
const full = document.getElementById('lightbox-image');
const caption = document.getElementById('lightbox-caption');
let trigger;
document.querySelectorAll('.zoom').forEach(btn => btn.addEventListener('click', () => {
  trigger=btn; full.src=btn.dataset.src; full.alt=btn.dataset.alt; caption.textContent=btn.dataset.alt;
  dialog.showModal();
}));
document.getElementById('close-lightbox').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click', event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close', ()=>{full.removeAttribute('src');trigger?.focus()});
