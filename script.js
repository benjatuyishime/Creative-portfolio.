/* Portfolio rendering and small interactions. Content is maintained in site-content.js. */
(function () {
  const data = window.PORTFOLIO || {};
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const socials = Array.isArray(data.socials) ? data.socials : [];
  const categories = Array.isArray(data.categories) ? data.categories : [];
  $$('[data-content="location"]').forEach(el => el.textContent = data.location || "");
  $$('[data-content="title"]').forEach(el => el.textContent = data.title || "");
  $$('[data-content="tagline"]').forEach(el => el.textContent = data.tagline || "");
  $$('[data-content="contactInvitation"]').forEach(el => el.textContent = data.contactInvitation || "");
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const bio = $('#bio-copy');
  if (bio) bio.innerHTML = (data.bio || []).map(p => `<p>${esc(p)}</p>`).join('');
  const email = $('#email-link');
  if (email && data.email) { email.href = `mailto:${data.email}`; email.textContent = `${data.email} ↗`; }
  const phone = $('#phone-line');
  if (phone && data.phone) phone.innerHTML = `WhatsApp / Phone: <a href="https://wa.me/${esc(data.phone.replace(/\\D/g,''))}">${esc(data.phone)}</a>`;
  const socialList = $('#social-list');
  const initials = {Instagram:'◎',Behance:'Bē',LinkedIn:'in',YouTube:'▶',TikTok:'♪',Facebook:'f','Kigali Streets':'▶'};
  if (socialList) socialList.innerHTML = socials.map(s => `<a class="social-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><span class="social-icon" aria-hidden="true">${initials[s.name] || '↗'}</span>${esc(s.name)} <span aria-hidden="true">↗</span></a>`).join('');
  const homeCats = $('#home-categories');
  if (homeCats) homeCats.innerHTML = categories.map((c,i) => `<a class="category-tile" href="work.html#${esc(c.id)}" style="background:${esc(c.color)};color:${['#DF2331','#0E7CE3'].includes(c.color)?'#fff':'#17231d'}"><span class="number">0${i+1}</span><strong>${esc(c.name)}</strong><small>${esc(c.description)}</small></a>`).join('');
  const filters = $('#category-filters');
  const grid = $('#project-grid');
  if (filters && grid) {
    const all = [{id:'all',name:'All work'}, ...categories.map(c => ({id:c.id,name:c.name}))];
    let active = location.hash.slice(1) || 'all';
    if (!all.some(c => c.id === active)) active = 'all';
    function render() {
      filters.innerHTML = all.map(c => `<button class="filter-button ${c.id===active?'active':''}" data-filter="${esc(c.id)}" type="button">${esc(c.name)}</button>`).join('');
      const shown = categories.filter(c => active === 'all' || c.id === active);
      const illustrationFiles = [
        {file:'illustration-01.jpg', name:'63'},
        {file:'illustration-02.jpg', name:'Bimaboy'},
        {file:'illustration-03.jpg', name:'Day 2'},
        {file:'illustration-04.jpg', name:'Day 19'},
        {file:'illustration-05.jpg', name:'Final Artwork'},
        {file:'illustration-06.jpg', name:'G63'},
        {file:'illustration-07.jpg', name:'MK4'},
        {file:'illustration-08.jpg', name:'Untitled Artwork 4'},
        {file:'illustration-09.jpg', name:'Untitled Artwork 5'},
        {file:'illustration-10.jpg', name:'Untitled Artwork 7'}
      ];
      const shuffledIllustrations = [...illustrationFiles];
      for (let i = shuffledIllustrations.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shuffledIllustrations[i], shuffledIllustrations[j]] = [shuffledIllustrations[j], shuffledIllustrations[i]]; }
      const gallery = (active === 'all' || active === 'illustrations') ? `<section class="illustration-gallery" aria-label="Illustrations gallery">${shuffledIllustrations.map(item => `<figure class="illustration-item"><img src="assets/illustrations/${item.file}" alt="${esc(item.name)}" loading="lazy"><figcaption class="illustration-caption">${esc(item.name)}</figcaption></figure>`).join('')}</section>` : '';
      const otherCards = shown.filter(c => c.id !== 'illustrations').map((c) => `<article class="project-card" style="--tile-color:${esc(c.color)};--tile-ink:${['#DF2331','#0E7CE3'].includes(c.color)?'#fff':'#17231d'}"><span class="project-number">COLLECTION / ${esc(c.name.toUpperCase())}</span><div><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p><p class="project-folder">${esc(c.folder)}</p></div></article>`).join('');
      grid.innerHTML = gallery + otherCards;
    }
    filters.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      active = btn.dataset.filter;
      history.replaceState(null,'', active === 'all' ? 'work.html' : `#${active}`);
      render();
    });
    render();
  }
  const toggle = $('.menu-toggle'), nav = $('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
})();
