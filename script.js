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
  {file:'63.jpg', name:'63'},
  {file:'African taxi.jpg', name:'African Taxi'},
  {file:'BMW M5.jpg', name:'BMW M5'},
  {file:'Bimaboy.jpg', name:'Bimaboy'},
  {file:'FIA.jpg', name:'FIA'},
  {file:'G63 in the garage.jpg', name:'G63 in the Garage'},
  {file:'Jessy.jpg', name:'Jessy'},
  {file:'Last Friday.jpg', name:'Last Friday'},
  {file:'MK4.jpg', name:'MK4'},
  {file:'Skol Ad.jpg', name:'Skol Ad'},
  {file:'WRX.jpg', name:'WRX'},
  {file:'Yellow Land Rover.jpg', name:'Yellow Land Rover'}
];
const childrenBookFiles = [
  {file: 'ADMA background.jpg', name: 'ADMA Background'},
  {file: 'African.jpg', name: 'African'},
  {file: 'Festhi Kids at the beach 2.jpg', name: 'Festhi Kids at the Beach'},
  {file: 'Festhi Kids at the beach.jpg', name: 'Festhi Kids at the Beach'},
  {file: 'Festhi market.jpg', name: 'Festhi Market'},
  {file: 'Little haiti 5.jpg', name: 'Little Haiti'},
  {file: 'Students playing football.jpg', name: 'Students Playing Football'},
  {file: 'The adventures of Feza 12.jpg', name: 'The Adventures of Feza'},
  {file: 'The adventures of Feza 2.jpg', name: 'The Adventures of Feza'},
  {file: 'The adventures of Feza 3.jpg', name: 'The Adventures of Feza'},
  {file: 'The adventures of Feza 5.jpg', name: 'The Adventures of Feza'},
  {file: 'The adventures of Feza Cover.jpg', name: 'The Adventures of Feza — Cover'},
  {file: 'iWPS citizen.jpg', name: 'iWPS Citizen'},
  {file: 'iWPS community.jpg', name: 'iWPS Community'},
  {file: 'iWPS female power.jpg', name: 'iWPS Female Power'},
  {file: 'iWPS lecturing.jpg', name: 'iWPS Lecturing'}
];

function makeGallery(files, folder, label) {
  return `<section class="illustration-gallery" aria-label="${label} gallery">
    ${files.map(item => `
      <figure class="project-card">
        <img src="${folder}${item.file}" alt="${item.name}" loading="lazy">
        <figcaption>${item.name}</figcaption>
      </figure>
    `).join('')}
  </section>`;
}

const shuffledIllustrations = [...illustrationFiles];
for (let i = shuffledIllustrations.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [shuffledIllustrations[i], shuffledIllustrations[j]] =
    [shuffledIllustrations[j], shuffledIllustrations[i]];
}

let gallery = '';
if (active === 'all' || active === 'illustrations') {
  gallery = makeGallery(shuffledIllustrations, 'assets/illustrations/', 'Illustrations');
}
if (active === 'children-books') {
  gallery = makeGallery(childrenBookFiles, 'assets/children-Books/', 'Children’s Books');
}

const otherCards = shown
  .filter(c => c.id === 'concept-art')
  .map(c => `<article class="project-card" style="--tile-color:${esc(c.color)}">
    <h2>${esc(c.name)}</h2>
    <p>${esc(c.description)}</p>
  </article>`).join('');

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
