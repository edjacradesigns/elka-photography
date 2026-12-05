const b=document.querySelector('.burger'),m=document.querySelector('.menu');
if(b&&m){
 b.setAttribute('aria-controls','site-menu');
 m.id='site-menu';
 b.addEventListener('click',()=>{
  const o=m.classList.toggle('open');
  b.setAttribute('aria-expanded',o);
  b.innerHTML=o?'&times;':'&#9776;';
 });
 m.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  m.classList.remove('open');
  b.setAttribute('aria-expanded','false');
  b.innerHTML='&#9776;';
 }));
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&m.classList.contains('open')){
   m.classList.remove('open');
   b.setAttribute('aria-expanded','false');
   b.innerHTML='&#9776;';
   b.focus();
  }
 });
}
// gallery filter
document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));btn.classList.add('on');
 const f=btn.dataset.f;document.querySelectorAll('.masonry figure').forEach(fig=>{fig.style.display=(f==='all'||fig.dataset.c===f)?'':'none'})}));
// lightbox
const lb=document.querySelector('.lb');
if(lb){const li=lb.querySelector('img');
 document.querySelectorAll('.masonry figure').forEach(f=>f.addEventListener('click',()=>{li.src=f.querySelector('img').src;li.alt=f.querySelector('img').alt;lb.classList.add('open')}));
 lb.addEventListener('click',()=>lb.classList.remove('open'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')})}
// contact form: show thank-you after redirect
if(location.search.includes('sent=1')){const n=document.getElementById('note');if(n)n.hidden=false}
