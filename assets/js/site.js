{
  const $ = id => document.getElementById(id);
  document.documentElement.classList.add('js');

  // Mobile menu
  const menu = document.querySelector('.menu'), nav = $('nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  if ($('enquiry')) {
    // Enquiry form: turns the answers into a ready-written WhatsApp message or email
    const PHONE = '2347014657933', EMAIL = 'hello@retreeval.com';
    const ids = ['who', 'biz', 'need', 'msg'];
    const update = () => {
      const [who, biz, need, msg] = ids.map(i => $(i).value.trim());
      const text = [
        'Hello Retreeval,' + (who ? ` my name is ${who}${biz ? ` from ${biz}` : ''}.` : biz ? ` I am writing from ${biz}.` : ''),
        `What I need: ${need}`,
        msg
      ].filter(Boolean).join('\n\n');
      $('viaWa').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
      $('viaMail').href = `mailto:${EMAIL}?subject=${encodeURIComponent(need)}&body=${encodeURIComponent(text)}`;
      // Keep an unfinished enquiry if the page reloads
      try { sessionStorage.setItem('enquiry', JSON.stringify(ids.map(i => $(i).value))); } catch {}
    };
    try { JSON.parse(sessionStorage.getItem('enquiry') || '[]').forEach((v, i) => { $(ids[i]).value = v; }); } catch {}
    $('enquiry').addEventListener('input', update);
    $('enquiry').addEventListener('submit', e => e.preventDefault());
    document.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => { $('need').value = a.dataset.need; update(); }));
    update();
  }
}
