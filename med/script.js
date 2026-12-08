/* MediGo - shared + page scripts. Needs data.js loaded first. */
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  medkit: '<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M8 6V4h8v2M12 10v7M8.5 13.5h7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  flask: '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 17-9 17z"/><path d="M4 21c3-6 6-9 11-12"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  upload: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3-3 3 3"/>'
};
const icon = n => `<svg viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;
document.querySelectorAll('[data-i]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.i)));

const $ = s => document.querySelector(s);
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || '';
const egp = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const isRx = m => RX_CATEGORIES.includes(m.cat);
const isLow = m => m.qty < LOW_STOCK_BELOW;
const expText = m => { const [y, mo] = m.exp.split('-'); return `Exp: ${mo}/${y}`; };
const byName = n => MEDICINES.find(m => m.name === n);

/* cart badge (starts at the number shown in the design) */
let cartCount = Number(document.body.dataset.cart || 0);
const badge = $('#cartBadge');
function addToCart() { cartCount++; badge.textContent = cartCount; }
function bindCart(root) { root.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', addToCart)); }

/* ================= HOME ================= */
function initHome() {
  const catIcons = ['medkit', 'sun', 'flask', 'smile', 'leaf', 'heart'];
  $('#cats').innerHTML = CATEGORIES.slice(0, 6).map((c, i) =>
    `<a class="cat${i === 0 ? ' on' : ''}" href="products.html?cat=${c.id}">${icon(catIcons[i])}${c.name}</a>`).join('');

  const offers = [['Calcium D3', 20], ['Nivea Soft Cream', 15], ['Digital Thermometer', 25], ['Centrum Adults', 10]];
  $('#offers').innerHTML = offers.map(([n, d]) => {
    const m = byName(n);
    return `<div class="o"><div class="im"><span class="off">${d}% OFF</span><div class="ph">${m.name}</div></div>
      <h3>${m.name}</h3><div class="sub">${m.form} • ${m.maker}</div>
      <div class="pr"><div><span class="old">EGP ${egp(m.price)}</span><span class="new">EGP ${egp(m.price * (100 - d) / 100)}</span></div>
      <button class="plus" data-add aria-label="Add ${m.name} to cart">+</button></div></div>`;
  }).join('');

  const popular = ['Panadol 500mg', 'Vitamin C 1000mg', 'Mucosolvan Syrup', 'Augmentin 1g'];
  $('#popular').innerHTML = popular.map(byName).map(m =>
    `<div class="p"><div class="t"><span class="tag${isRx(m) ? ' rx' : ''}">${isRx(m) ? 'Prescription required' : 'OTC'}</span><span class="stock in">In Stock</span></div>
      <div class="ph">${m.name}</div><h3>${m.name}</h3><div class="exp">${expText(m)}</div>
      <div class="pp">EGP ${egp(m.price)}</div><button class="btn" data-add>Add to Cart</button></div>`).join('');
  bindCart(document);
}

/* ================= PRODUCTS ================= */
function initProducts() {
  const PER = 8;
  const qs = new URLSearchParams(location.search);
  const S = { cats: new Set([Number(qs.get('cat')) || 1]), brands: new Set(), rx: false, inStock: true, max: 500, q: '', sort: 'pop', page: 1, view: 'grid' };
  const brands = ['GSK', 'Sanofi', 'Pfizer', 'Novartis', 'Eva Pharma'];
  const wish = new Set();
  /* the 8 products shown first (same slots as the design); every value comes from data.js, photos are the design's */
  const FEATURED = ['Panadol 500mg', 'Vitamin C 1000mg', 'Mucosolvan Syrup', 'Augmentin 1g', 'Brufen 400mg', 'Centrum Adults', 'Flurest N', 'Cataflam 50mg'];
  const PHOTO = { 'Panadol 500mg': 1, 'Vitamin C 1000mg': 2, 'Mucosolvan Syrup': 3, 'Augmentin 1g': 4, 'Brufen 400mg': 5, 'Centrum Adults': 6, 'Cataflam 50mg': 8 };
  S.featured = !qs.get('cat');
  if (qs.get('cat')) { S.inStock = false; S.max = 1000; $('#price').value = 1000; $('#stockOnly').checked = false; }

  $('#catList').innerHTML = CATEGORIES.slice(0, 6).map(c =>
    `<label class="ck"><input type="checkbox" data-cat="${c.id}"${S.cats.has(c.id) ? ' checked' : ''}>${c.name}</label>`).join('');
  $('#brandList').innerHTML = brands.map(b => `<label class="ck"><input type="checkbox" data-brand="${b}">${b}</label>`).join('');

  const sorts = { pop: (a, b) => b.sold - a.sold, lo: (a, b) => a.price - b.price, hi: (a, b) => b.price - a.price, az: (a, b) => a.name.localeCompare(b.name) };

  function filtered() {
    return MEDICINES.filter(m =>
      (!S.cats.size || S.cats.has(m.cat)) && (!S.brands.size || S.brands.has(m.maker)) &&
      (!S.rx || isRx(m)) && (!S.inStock || m.qty > 0) && m.price >= 20 && m.price <= S.max &&
      (!S.q || (m.name + ' ' + m.maker + ' ' + m.form).toLowerCase().includes(S.q))
    ).sort(sorts[S.sort]);
  }

  function render() {
    const list = S.featured ? FEATURED.map(byName).sort(S.sort === 'pop' ? () => 0 : sorts[S.sort]) : filtered();
    const total = S.featured ? MEDICINES.length : list.length, pages = Math.max(1, Math.ceil(total / PER));
    S.page = Math.min(S.page, pages);
    const shown = S.featured ? list : list.slice((S.page - 1) * PER, S.page * PER);
    $('#count').innerHTML = `Showing <b>${shown.length}</b> of <b>${total}</b> products`;
    $('#maxLabel').textContent = `Up to EGP ${S.max}`;

    const chips = [...S.cats].map(id => ['cat', id, catName(id)]);
    if (S.inStock) chips.push(['stock', 0, 'In Stock']);
    if (S.max < 1000) chips.push(['price', 0, `EGP 20–${S.max}`]);
    $('#chips').innerHTML = chips.map(([t, v, l]) => `<span class="chip">${l}<button data-chip="${t}" data-v="${v}" aria-label="Remove ${l}">${icon('x')}</button></span>`).join('');

    const grid = $('#grid');
    grid.className = 'grid' + (S.view === 'list' ? ' list' : '');
    grid.innerHTML = shown.length ? shown.map(m => `
      <article class="card">
        <div class="ctop"><span class="tag${isRx(m) ? ' rx' : ''}">${isRx(m) ? 'Prescription<br>required' : 'OTC'}</span>
          <button class="heart${wish.has(m.id) ? ' on' : ''}" data-heart="${m.id}" aria-label="Add to wishlist">${icon('heart')}</button></div>
        <div class="ph">${PHOTO[m.name] ? `<img src="images/p${PHOTO[m.name]}.jpg" alt="${m.name}">` : m.name}</div>
        <div class="body"><div class="stock ${isLow(m) ? 'low' : 'in'}">${isLow(m) ? 'Low Stock' : 'In Stock'}</div>
          <h3>${m.name}</h3><div class="sub">${m.form}</div></div>
        <div class="cbot"><div class="price">EGP<br>${egp(m.price)}</div><button class="btn" data-add>Add to<br>Cart</button></div>
      </article>`).join('') : '<p class="empty">No products match these filters.</p>';
    bindCart(grid);
    grid.querySelectorAll('[data-heart]').forEach(b => b.addEventListener('click', () => {
      const id = Number(b.dataset.heart); wish.has(id) ? wish.delete(id) : wish.add(id); b.classList.toggle('on');
    }));

    const nums = [];
    for (let p = 1; p <= pages; p++) if (p <= 3 || p === pages) nums.push(p); else if (nums[nums.length - 1] !== '…') nums.push('…');
    $('#pager').innerHTML = pages < 2 ? '' : `<div><button data-p="${S.page - 1}"${S.page === 1 ? ' disabled' : ''}>Previous</button>` +
      nums.map(n => n === '…' ? '<span>...</span>' : `<button class="${n === S.page ? 'on' : ''}" data-p="${n}">${n}</button>`).join('') +
      `<button data-p="${S.page + 1}"${S.page === pages ? ' disabled' : ''}>Next</button></div>`;
  }
  const update = () => { S.featured = false; S.page = 1; render(); };

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.cat) { t.checked ? S.cats.add(+t.dataset.cat) : S.cats.delete(+t.dataset.cat); update(); }
    else if (t.dataset.brand) { t.checked ? S.brands.add(t.dataset.brand) : S.brands.delete(t.dataset.brand); update(); }
    else if (t.id === 'rx') { S.rx = t.checked; update(); }
    else if (t.id === 'stockOnly') { S.inStock = t.checked; update(); }
    else if (t.id === 'sort') { S.sort = t.value; S.page = 1; render(); }
  });
  $('#price').addEventListener('input', e => { S.max = +e.target.value; update(); });
  document.querySelectorAll('.js-search').forEach(i => i.addEventListener('input', e => {
    S.q = e.target.value.trim().toLowerCase(); document.querySelectorAll('.js-search').forEach(o => o.value = e.target.value); update();
  }));
  $('#viewGrid').addEventListener('click', () => { S.view = 'grid'; $('#viewGrid').classList.add('on'); $('#viewList').classList.remove('on'); render(); });
  $('#viewList').addEventListener('click', () => { S.view = 'list'; $('#viewList').classList.add('on'); $('#viewGrid').classList.remove('on'); render(); });
  $('#pager').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b && !b.disabled) { const p = +b.dataset.p; if (S.featured) $('#clear').click(); S.page = p; render(); } });
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('[data-chip]'); if (!b) return;
    if (b.dataset.chip === 'cat') { S.cats.delete(+b.dataset.v); $(`[data-cat="${b.dataset.v}"]`).checked = false; }
    if (b.dataset.chip === 'stock') { S.inStock = false; $('#stockOnly').checked = false; }
    if (b.dataset.chip === 'price') { S.max = 1000; $('#price').value = 1000; }
    update();
  });
  $('#clear').addEventListener('click', () => {
    S.cats.clear(); S.brands.clear(); S.rx = false; S.inStock = false; S.max = 1000; $('#price').value = 1000; $('#rx').checked = false; $('#stockOnly').checked = false;
    document.querySelectorAll('[data-cat],[data-brand]').forEach(c => c.checked = false); update();
  });
  render();
}

document.body.dataset.page === 'home' ? initHome() : initProducts();
