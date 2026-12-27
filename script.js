
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-zoom]').forEach(el=>el.addEventListener('click',()=>{document.querySelector('#lightbox img').src=el.src;document.getElementById('lightbox').classList.add('open')}));
function closeLightbox(){document.getElementById('lightbox').classList.remove('open')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
function sendEnquiry(e){e.preventDefault();const f=e.target;const get=id=>f.querySelector('[name="'+id+'"]').value||'Not specified';const msg=`Hello, I want to enquire about Dawaipani Moktan Homestay.\nName: ${get('name')}\nPhone: ${get('phone')}\nCheck-in: ${get('checkin')}\nCheck-out: ${get('checkout')}\nGuests: ${get('guests')}\nMessage: ${get('message')}`;window.open('https://wa.me/919330699413?text='+encodeURIComponent(msg),'_blank','noopener')}

// Accessible mobile navigation
document.addEventListener('DOMContentLoaded',()=>{
  const sidebar=document.querySelector('.sidebar');
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  if(!sidebar||!toggle||!nav)return;
  toggle.addEventListener('click',()=>{
    const opened=sidebar.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded',String(opened));
    toggle.querySelector('.menu-icon').textContent=opened?'✕':'☰';
    toggle.querySelector('.menu-label').textContent=opened?'Close':'Menu';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    sidebar.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded','false');
    toggle.querySelector('.menu-icon').textContent='☰';
    toggle.querySelector('.menu-label').textContent='Menu';
  }));
});
