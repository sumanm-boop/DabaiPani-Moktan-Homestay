
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-zoom]').forEach(el=>el.addEventListener('click',()=>{document.querySelector('#lightbox img').src=el.src;document.getElementById('lightbox').classList.add('open')}));
function closeLightbox(){document.getElementById('lightbox').classList.remove('open')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
function sendEnquiry(e){e.preventDefault();const f=e.target;const get=id=>f.querySelector('[name="'+id+'"]').value||'Not specified';const msg=`Hello, I want to enquire about Dawaipani Moktan Homestay.\nName: ${get('name')}\nPhone: ${get('phone')}\nCheck-in: ${get('checkin')}\nCheck-out: ${get('checkout')}\nGuests: ${get('guests')}\nMessage: ${get('message')}`;window.open('https://wa.me/919330699413?text='+encodeURIComponent(msg),'_blank','noopener')}

// Accessible mobile navigation: bind immediately (script is loaded at end of body).
(function () {
  function initMobileNavigation() {
    const sidebar = document.querySelector('.sidebar');
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    if (!sidebar || !toggle || !nav || toggle.dataset.menuBound === 'true') return;
    toggle.dataset.menuBound = 'true';

    toggle.addEventListener('click', function (event) {
      event.preventDefault();
      const opened = !sidebar.classList.contains('menu-open');
      sidebar.classList.toggle('menu-open', opened);
      toggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
      const icon = toggle.querySelector('.menu-icon');
      const label = toggle.querySelector('.menu-label');
      if (icon) icon.textContent = opened ? '✕' : '☰';
      if (label) label.textContent = opened ? 'Close' : 'Menu';
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        sidebar.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        const icon = toggle.querySelector('.menu-icon');
        const label = toggle.querySelector('.menu-label');
        if (icon) icon.textContent = '☰';
        if (label) label.textContent = 'Menu';
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNavigation, { once: true });
  } else {
    initMobileNavigation();
  }
})();
