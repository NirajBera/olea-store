/* olea — demo store. Products, cart, checkout (test-mode payment), orders and a small admin. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const M = (n, w = 600) => `https://img.magnific.com/free-photo/${n}.jpg?w=${w}`;
const U = (id, w = 1600) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

const IMG = {
  amberMirror: 'healthy-jojoba-oil-arrangement_23-2149047718',
  amberDrape: 'assortment-natural-argan-oil-dropper_23-2149016625',
  amberStones: 'cosmetic-bottles-stones-light-background_185193-162140',
  amberBox: 'brown-glass-dropper-bottle-with-white-box-product-mockup_53876-143026',
  duoLinen: 'close-up-skin-regeneration-products_23-2151242157',
  duoLinen2: 'close-up-skin-regeneration-products_23-2151242158',
  amberFlowers: 'front-view-argan-oil-arrangement_23-2148955760',
  amberWarm: 'make-up-concept-with-serum-bottles_23-2149030375',
  pumpAqua: 'beautiful-eucalyptus-with-beauty-products_23-2149440678',
  pumpPeach: 'beautiful-eucalyptus-with-beauty-products_23-2149440672',
  greenWater: 'top-view-skin-care-bottle-green-textured-surface_181624-43739',
  greenWood: 'close-up-elegant-beauty-selfcare-treatment_23-2149238285',
  greenDuo: 'selfcare-products-arrangement_23-2149249587',
  frostSpray: 'arrangement-skin-beauty-product-bottle_23-2148761499',
  limeSet: 'high-angle-skincare-products-arrangement_23-2149249526',
  sandJar: 'skin-care-product-arrangement-sand_23-2148761480',
  whiteJar: 'skincare-container-jar-beauty-product-packaging_53876-110828',
  floatJar: 'levitating-cosmetic-cream-display_23-2149817639',
  goldJar: 'arrangement-skin-care-cream_23-2148761493',
  stoneJar: 'skin-care-moisture-recipient-arrangement-with-stones_23-2148761393',
  refill: 'still-life-refillable-reusable-container_23-2150936109',
  stoneGlass: 'still-life-beauty-products-based-regenerative-agriculture_23-2150721471',
  plantJar: 'high-angle-cream-container-plants_23-2149339775',
  grassJar: 'transparent-skin-care-moisture-recipient-arrangement_23-2148761461',
  dropper: 'liquid-facial-skin-care-product-white-background-isolated_169016-26901'
};
const HERO = 'photo-1588892838749-6e03aed62918';

const CATS = { serum: 'Serums', cream: 'Creams', oil: 'Face oils', cleanse: 'Cleanse & tone' };
const CONCERNS = { dry: 'Dryness', oily: 'Oily skin', dull: 'Dullness', sensitive: 'Sensitive', ageing: 'Fine lines' };

const BASE = [
  { id: 'kumkumadi-glow-serum', name: 'Kumkumadi Glow Serum', sub: 'Saffron, liquorice, vitamin C', cat: 'serum', concern: ['dull'], price: 1190, mrp: 1390, sizes: ['15 ml', '30 ml'], img: ['amberMirror', 'amberFlowers'], rating: 4.8, reviews: 412, flag: 'Best seller', stock: 64 },
  { id: 'rosehip-night-oil', name: 'Rosehip Night Oil', sub: 'Cold-pressed rosehip + jojoba', cat: 'oil', concern: ['dry', 'ageing'], price: 1450, sizes: ['30 ml'], img: ['amberDrape', 'amberStones'], rating: 4.7, reviews: 238, stock: 31 },
  { id: 'barrier-repair-cream', name: 'Barrier Repair Cream', sub: 'Ceramides, shea, oat', cat: 'cream', concern: ['dry', 'sensitive'], price: 990, sizes: ['50 g'], img: ['floatJar', 'whiteJar'], rating: 4.9, reviews: 655, flag: 'Best seller', stock: 120 },
  { id: 'ceramide-day-moisturiser', name: 'Ceramide Day Moisturiser', sub: 'Light gel-cream, SPF-ready', cat: 'cream', concern: ['dry'], price: 890, sizes: ['50 g', '100 g'], img: ['stoneJar', 'goldJar'], rating: 4.6, reviews: 189, stock: 74 },
  { id: 'neem-tulsi-cleanser', name: 'Neem & Tulsi Gel Cleanser', sub: 'Low-foam, pH 5.5', cat: 'cleanse', concern: ['oily'], price: 590, sizes: ['100 ml', '200 ml'], img: ['pumpAqua', 'pumpPeach'], rating: 4.7, reviews: 501, stock: 140 },
  { id: 'rice-water-toner', name: 'Rice Water Toner', sub: 'Fermented rice, niacinamide', cat: 'cleanse', concern: ['dull'], price: 690, sizes: ['150 ml'], img: ['pumpPeach', 'pumpAqua'], rating: 4.5, reviews: 97, stock: 58 },
  { id: 'niacinamide-10-serum', name: 'Niacinamide 10% Serum', sub: 'With zinc PCA', cat: 'serum', concern: ['oily'], price: 790, sizes: ['30 ml'], img: ['limeSet', 'greenDuo'], rating: 4.6, reviews: 344, stock: 0 },
  { id: 'bakuchiol-night-serum', name: 'Bakuchiol Night Serum', sub: 'Plant retinol alternative', cat: 'serum', concern: ['ageing'], price: 1290, sizes: ['30 ml'], img: ['greenWood', 'greenDuo'], rating: 4.8, reviews: 126, flag: 'New', stock: 40 },
  { id: 'cica-calm-balm', name: 'Cica Calm Balm', sub: 'Centella, panthenol', cat: 'cream', concern: ['sensitive'], price: 750, sizes: ['30 g'], img: ['sandJar', 'plantJar'], rating: 4.7, reviews: 88, stock: 37 },
  { id: 'hydra-rose-mist', name: 'Hydra Rose Mist', sub: 'Kannauj rose water, glycerin', cat: 'cleanse', concern: ['dry'], price: 550, sizes: ['100 ml'], img: ['frostSpray', 'dropper'], rating: 4.4, reviews: 152, stock: 90 },
  { id: 'squalane-face-oil', name: 'Squalane Face Oil', sub: 'Olive-derived squalane', cat: 'oil', concern: ['dry', 'ageing'], price: 1150, sizes: ['30 ml'], img: ['duoLinen', 'duoLinen2'], rating: 4.7, reviews: 203, stock: 22 },
  { id: 'vitamin-c-day-serum', name: 'Vitamin C Day Serum', sub: '15% ethyl ascorbic acid', cat: 'serum', concern: ['dull'], price: 990, mrp: 1150, sizes: ['30 ml'], img: ['amberBox', 'amberWarm'], rating: 4.6, reviews: 277, stock: 53 },
  { id: 'overnight-skin-complex', name: 'Overnight Skin Complex', sub: 'Peptides, ceramides, squalane', cat: 'cream', concern: ['dry', 'ageing'], price: 1690, sizes: ['50 g'], img: ['grassJar', 'goldJar'], rating: 4.9, reviews: 64, flag: 'New', stock: 48 }
];

/* ---------- state (localStorage) ---------- */
const KEY = 'olea-demo-v1';
const SEED_ORDERS = [
  { id: 'OL-24117', name: 'Priya Nair', city: 'Kochi', items: [['barrier-repair-cream', 2], ['hydra-rose-mist', 1]], total: 2530, pay: 'UPI', status: 'Shipped', at: Date.now() - 864e5 * 2 },
  { id: 'OL-24118', name: 'Aarav Mehta', city: 'Pune', items: [['kumkumadi-glow-serum', 1]], total: 1269, pay: 'COD', status: 'Packed', at: Date.now() - 864e5 * 1.4 },
  { id: 'OL-24119', name: 'Sneha Kulkarni', city: 'Mumbai', items: [['neem-tulsi-cleanser', 1], ['niacinamide-10-serum', 1]], total: 1380, pay: 'Card', status: 'Delivered', at: Date.now() - 864e5 * 4 },
  { id: 'OL-24120', name: 'Ritika Sharma', city: 'Jaipur', items: [['overnight-skin-complex', 1], ['squalane-face-oil', 1]], total: 2840, pay: 'UPI', status: 'New', at: Date.now() - 36e5 * 5 },
  { id: 'OL-24121', name: 'Farhan Qureshi', city: 'Hyderabad', items: [['rosehip-night-oil', 1]], total: 1450, pay: 'UPI', status: 'New', at: Date.now() - 36e5 * 2 }
];
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S || !S.prod) S = { cart: [], orders: SEED_ORDERS, prod: {} };
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const P = () => BASE.map(p => Object.assign({}, p, S.prod[p.id] || {}));
const byId = id => P().find(p => p.id === id);

/* ---------- utils ---------- */
let toastT;
function toast(msg) {
  const t = $('#toast');
  t.innerHTML = `<svg><use href="#i-check"/></svg>${msg}`;
  t.classList.add('on'); clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.toggle('on', false), 2400);
}
function stars(r) { return `<span class="rate"><i style="--r:${(r / 5) * 100}%"></i>${r} · ${arguments[1] || ''}</span>`; }

/* ---------- cart ---------- */
const cartQty = () => S.cart.reduce((a, c) => a + c.q, 0);
const cartSub = () => S.cart.reduce((a, c) => { const p = byId(c.id); return a + (p ? p.price * c.q : 0); }, 0);
function addToCart(id, q = 1, size, fromImg) {
  const p = byId(id);
  if (!p || p.stock <= 0) { toast('Sorry, this one is sold out'); return; }
  size = size || p.sizes[0];
  const ex = S.cart.find(c => c.id === id && c.size === size);
  ex ? ex.q += q : S.cart.push({ id, size, q });
  save(); renderCart();
  if (fromImg) fly(fromImg); else bumpBadge();
  toast(`${p.name} added to bag`);
}
function bumpBadge() { const b = $('#cartCount'); b.classList.toggle('bump', false); void b.offsetWidth; b.classList.add('bump'); }
function fly(img) {
  const r = img.getBoundingClientRect(), t = $('#cartBtn').getBoundingClientRect(), f = $('#flyer');
  f.src = img.src;
  const sx = r.left + r.width / 2 - 35, sy = r.top + r.height / 2 - 42, ex = t.left + t.width / 2 - 35, ey = t.top + t.height / 2 - 42;
  f.animate([
    { opacity: 1, transform: `translate(${sx}px,${sy}px) scale(1.4)` },
    { opacity: 1, transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 120}px) scale(.8)`, offset: .55 },
    { opacity: 0, transform: `translate(${ex}px,${ey}px) scale(.2)` }
  ], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = bumpBadge;
  f.style.left = '0'; f.style.top = '0';
}
function renderCart() {
  $('#cartCount').textContent = cartQty(); $('#cartCount').dataset.z = cartQty() ? '' : '1';
  const sub = cartSub(), left = Math.max(0, 999 - sub);
  $('#shipTxt').innerHTML = sub === 0 ? 'Free shipping on orders above ₹999' : left > 0 ? `Add <b>${inr(left)}</b> more for free shipping` : 'You have <b>free shipping</b>';
  $('#shipFill').style.width = Math.min(100, sub / 999 * 100) + '%';
  $('#drSub').textContent = inr(sub);
  $('#toCheckout').style.display = S.cart.length ? '' : 'none';
  $('#drItems').innerHTML = S.cart.length ? S.cart.map((c, i) => {
    const p = byId(c.id); if (!p) return '';
    return `<div class="ci"><img src="${M(IMG[p.img[0]], 200)}" alt=""><div><b>${p.name}</b><small>${c.size}</small>
      <div class="qty"><button data-dq="${i}" aria-label="Less"><svg><use href="#i-minus"/></svg></button><span>${c.q}</span><button data-iq="${i}" aria-label="More"><svg><use href="#i-plus"/></svg></button></div></div>
      <div><div class="p">${inr(p.price * c.q)}</div><button class="rm" data-rm="${i}">Remove</button></div></div>`;
  }).join('') : `<div class="dr-empty"><p>Your bag is empty.</p><a class="btn" href="#/shop">Shop bestsellers</a></div>`;
}
$('#drItems').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.iq) S.cart[b.dataset.iq].q++;
  if (b.dataset.dq) { const c = S.cart[b.dataset.dq]; c.q--; if (c.q < 1) S.cart.splice(b.dataset.dq, 1); }
  if (b.dataset.rm) S.cart.splice(b.dataset.rm, 1);
  save(); renderCart(); if (location.hash.startsWith('#/checkout')) route();
});
const openCart = on => { $('#drawer').classList.toggle('on', on); $('#scrim').classList.toggle('on', on); };
$('#cartBtn').onclick = () => openCart(true);
$('#closeCart').onclick = () => openCart(false);
$('#scrim').onclick = () => openCart(false);
$('#toCheckout').onclick = () => openCart(false);

/* ---------- search ---------- */
const sBox = $('#search');
$('#searchBtn').onclick = () => { sBox.classList.add('on'); setTimeout(() => $('#sInput').focus(), 300); drawSearch(''); };
$('#sClose').onclick = () => sBox.classList.toggle('on', false);
$('#sInput').oninput = e => drawSearch(e.target.value);
function drawSearch(q) {
  q = q.trim().toLowerCase();
  const r = P().filter(p => !q || (p.name + p.sub + p.cat).toLowerCase().includes(q)).slice(0, 4);
  $('#sRes').innerHTML = r.map(p => `<a href="#/p/${p.id}"><img src="${M(IMG[p.img[0]], 300)}" alt="">${p.name}<br><b>${inr(p.price)}</b></a>`).join('') || '<p class="muted">Nothing found.</p>';
}
$('#sRes').onclick = e => { if (e.target.closest('a')) sBox.classList.toggle('on', false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { sBox.classList.toggle('on', false); openCart(false); } });

/* ---------- card ---------- */
function card(p, i = 0) {
  const out = p.stock <= 0;
  return `<article class="card" data-id="${p.id}" style="animation-delay:${i * 70}ms">
    <div class="ph"><img src="${M(IMG[p.img[0]], 600)}" alt="${p.name}" loading="lazy"><img class="alt" src="${M(IMG[p.img[1]], 600)}" alt="" loading="lazy">
      ${out ? '<span class="flag out">Sold out</span>' : p.flag ? `<span class="flag">${p.flag}</span>` : ''}
      <button class="add" data-add="${p.id}">${out ? 'Notify me' : `<svg><use href="#i-bag"/></svg>Add to bag`}</button></div>
    <div class="meta"><div><h3>${p.name}</h3><div class="sub">${p.sub}</div>${stars(p.rating, p.reviews + ' reviews')}</div>
    <div class="pr">${p.mrp ? `<s>${inr(p.mrp)}</s>` : ''}${inr(p.price)}</div></div></article>`;
}
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) {
    e.preventDefault(); e.stopPropagation();
    const p = byId(add.dataset.add);
    if (p.stock <= 0) { toast("We'll WhatsApp you when it's back"); return; }
    addToCart(p.id, 1, null, add.closest('.card').querySelector('.ph img'));
    return;
  }
  const c = e.target.closest('.card[data-id]');
  if (c) location.hash = '#/p/' + c.dataset.id;
  const sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); const go = () => { const el = document.getElementById(sc.dataset.scroll); el && el.scrollIntoView({ behavior: 'smooth' }); }; if (location.hash !== '#/' && location.hash !== '') { location.hash = '#/'; setTimeout(go, 500); } else go(); }
});

/* ---------- pages ---------- */
function home() {
  const ps = P();
  return `
  <section class="hero">
    <img class="hero-img" src="${U(HERO, 2000)}" alt="Close-up of glowing skin">
    <div class="hero-left"><b>Clean skincare,</b>made in small batches<br>in Pune, India.</div>
    <div class="hero-side"><p>Plant actives, clinical doses, nothing you can't pronounce. Built for Indian weather — humid summers, dry winters.</p><a href="#/shop">Shop the range <svg><use href="#i-arrow"/></svg></a></div>
    <h1 class="hero-word" aria-label="olea"><span>o</span><span>l</span><span>e</span><span>a</span></h1>
  </section>

  <section class="philo" id="story"><div class="wrap">
    <div>
      <h2 class="h2 rv">New philosophy<br>of selfcare: <em>healthy</em><br>skin &amp; hair</h2>
      <p class="rv d1">olea is a small Indian skincare label. Every formula starts with one plant ingredient that works — saffron, neem, rice water, rosehip — and adds only what helps it. Dermatologist tested, fragrance-free options, and fully recyclable glass.</p>
      <a href="#/shop" class="btn rv d2">Shop the ritual <svg><use href="#i-arrow"/></svg></a>
      <div class="stats rv d3"><div><b data-count="42000">0</b><span>orders shipped</span></div><div><b data-count="4.8" data-dec="1">0</b><span>average rating</span></div><div><b data-count="13">0</b><span>formulas</span></div></div>
    </div>
    <div class="philo-jar rv d1"><div class="disc"></div><img id="jar" src="${M(IMG.floatJar, 600)}" alt="Barrier Repair Cream jar"><div class="tag"><b>Barrier Repair Cream</b>${inr(byId('barrier-repair-cream').price)} · 50 g</div></div>
  </div></section>

  <section class="pure"><div class="wrap">
    <div class="mask tall rv"><img src="${M(IMG.duoLinen, 600)}" alt="Amber serum bottles on linen"></div>
    <div class="mask rv d1"><img src="${M(IMG.greenDuo, 600)}" alt="Green glass serum and jar"></div>
    <div class="pure-txt rv d2">
      <h2 class="h2">Pure care<br>by <em>nature</em></h2>
      <p>Thoughtfully made with cold-pressed oils and fermented botanicals. No parabens, sulphates or mineral oil — just short ingredient lists that your skin actually uses.</p>
      <a href="#/shop?c=oil" class="btn line small">Explore face oils</a>
      <div class="mini" data-go="#/p/bakuchiol-night-serum"><img src="${M(IMG.greenWood, 200)}" alt=""><div><b>Bakuchiol Night Serum</b><span>New · ${inr(1290)}</span></div></div>
    </div>
  </div></section>

  <section class="best"><div class="wrap">
    <div class="sec-head"><h2 class="h2 rv">Bestsellers</h2>
      <div class="tabs" id="homeTabs"><button class="on" data-t="all">All</button>${Object.entries(CATS).map(([k, v]) => `<button data-t="${k}">${v}</button>`).join('')}</div></div>
    <div class="grid" id="homeGrid">${ps.filter(p => p.reviews > 180).slice(0, 8).map(card).join('')}</div>
  </div></section>

  <section class="newsec"><div class="big" id="bigNew" aria-hidden="true">new</div><div class="wrap">
    <div class="copy rv"><h2 class="h2">All-in-one<br>skin <em>complex</em></h2><p>Our first overnight treatment. Peptides and ceramides repair while you sleep; squalane keeps it light enough for humid nights.</p></div>
    <div class="center rv d1"><img src="${M(IMG.grassJar, 600)}" alt="Overnight Skin Complex"></div>
    <div class="buy rv d2"><h3>Overnight Skin Complex</h3><div class="pr">${inr(byId('overnight-skin-complex').price)}</div>
      <ul><li><svg><use href="#i-check"/></svg>Wake up to plumper skin in 2 weeks</li><li><svg><use href="#i-check"/></svg>Safe for sensitive skin</li><li><svg><use href="#i-check"/></svg>50 g lasts about 2 months</li></ul>
      <button class="btn full" data-addn="overnight-skin-complex"><svg><use href="#i-bag"/></svg>Add to bag</button></div>
  </div></section>

  <section class="promise"><div class="wrap">
    <h2 class="h2 rv">What goes in,<br>and what <em>never</em> does</h2>
    <div class="plist">
      <div class="it rv"><svg><use href="#i-leaf"/></svg><b>Plant-first formulas</b><span>One hero botanical per product, at a dose that does something.</span></div>
      <div class="it rv d1"><svg><use href="#i-drop"/></svg><b>Fragrance-free options</b><span>Every bestseller has an unscented version for reactive skin.</span></div>
      <div class="it rv d2"><svg><use href="#i-rabbit"/></svg><b>Never tested on animals</b><span>Vegan formulas, recyclable amber glass and refill pouches.</span></div>
      <div class="it rv d3"><svg><use href="#i-truck"/></svg><b>2–4 day delivery</b><span>Free above ₹999. UPI, cards and cash on delivery across India.</span></div>
    </div>
  </div></section>

  <section class="routine"><div class="wrap">
    <div class="sec-head"><h2 class="h2 rv">Shop by <em>routine</em></h2><a href="#/shop" class="btn line small rv">View all products</a></div>
    <div class="rt">
      <a href="#/shop?c=cleanse" class="rv"><img src="${M(IMG.greenWater, 600)}" alt="" loading="lazy"><div class="lab"><b>Morning</b><span>Cleanse · tone · protect</span></div></a>
      <a href="#/shop?c=oil" class="rv d1"><img src="${M(IMG.duoLinen2, 600)}" alt="" loading="lazy"><div class="lab"><b>Night</b><span>Repair · nourish</span></div></a>
      <a href="#/shop?k=sensitive" class="rv d2"><img src="${M(IMG.plantJar, 600)}" alt="" loading="lazy"><div class="lab"><b>Calm</b><span>For sensitive skin</span></div></a>
    </div>
  </div></section>`;
}
function homeAfter() {
  $('#homeTabs').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#homeTabs button').forEach(x => x.classList.toggle('on', x === b));
    const t = b.dataset.t, list = P().filter(p => t === 'all' ? p.reviews > 180 : p.cat === t).slice(0, 8);
    $('#homeGrid').innerHTML = list.map(card).join('');
  };
  const n = $('[data-addn]'); n.onclick = () => addToCart(n.dataset.addn, 1, null, $('.newsec .center img'));
  const mini = $('[data-go]'); mini.onclick = () => location.hash = mini.dataset.go;
}

function shop(params) {
  const c = params.get('c') || 'all', k = params.get('k') || '', sort = params.get('s') || 'pop';
  let list = P().filter(p => (c === 'all' || p.cat === c) && (!k || p.concern.includes(k)));
  if (sort === 'lo') list.sort((a, b) => a.price - b.price);
  if (sort === 'hi') list.sort((a, b) => b.price - a.price);
  if (sort === 'pop') list.sort((a, b) => b.reviews - a.reviews);
  const q = (o) => { const u = new URLSearchParams(params); Object.entries(o).forEach(([a, b]) => b ? u.set(a, b) : u.delete(a)); return '#/shop?' + u; };
  return `<section class="page"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / Shop</div>
    <div class="shop-top"><h1>${c === 'all' ? 'All skincare' : CATS[c]}<small>${list.length} products</small></h1>
      <div class="tabs"><a class="${c === 'all' ? 'on' : ''}" href="${q({ c: '' })}">All</a>${Object.entries(CATS).map(([a, b]) => `<a class="${c === a ? 'on' : ''}" href="${q({ c: a })}">${b}</a>`).join('')}</div></div>
    <div class="filters"><div class="concern"><span class="muted" style="align-self:center;margin-right:6px">Skin concern</span>
      ${Object.entries(CONCERNS).map(([a, b]) => `<button class="${k === a ? 'on' : ''}" data-href="${q({ k: k === a ? '' : a })}">${b}</button>`).join('')}</div>
      <select id="sortSel"><option value="pop">Most popular</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div>
    <div class="grid">${list.map(card).join('') || ''}</div>${list.length ? '' : '<p class="empty">No products match. Try another filter.</p>'}
  </div></section>`;
}
function shopAfter(params) {
  const s = $('#sortSel'); s.value = params.get('s') || 'pop';
  s.onchange = () => { const u = new URLSearchParams(params); u.set('s', s.value); location.hash = '#/shop?' + u; };
  $$('.concern button').forEach(b => b.onclick = () => location.hash = b.dataset.href);
  $$('.shop-top .tabs a').forEach(a => a.style.cssText = 'position:relative;padding:6px 0;' + (a.classList.contains('on') ? 'color:var(--ink);border-bottom:1px solid var(--ink)' : ''));
}

const DETAILS = {
  serum: ['Apply 3–4 drops on clean, damp skin, morning or night. Follow with moisturiser. Use sunscreen in the day.', 'Glass bottle with dropper. Shelf life 12 months after opening.'],
  cream: ['Warm a pea-sized amount between fingertips and press onto face and neck as the last step of your routine.', 'Recyclable glass jar with aluminium lid. Refill pouches available.'],
  oil: ['Press 2–3 drops onto skin at night, over serum or mixed into moisturiser.', 'Cold-pressed, unrefined. Store away from direct sun.'],
  cleanse: ['Use morning and night on damp skin. Rinse well with lukewarm water.', 'Suitable for daily use. Soap-free.']
};
function pdp(id) {
  const p = byId(id); if (!p) return `<section class="page"><div class="wrap empty">Product not found. <a href="#/shop">Back to shop</a></div></section>`;
  const imgs = [p.img[0], p.img[1], p.img[0]];
  const rel = P().filter(x => x.id !== p.id && (x.cat === p.cat || x.concern.some(c => p.concern.includes(c)))).slice(0, 4);
  const out = p.stock <= 0;
  return `<section class="page"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / <a href="#/shop?c=${p.cat}">${CATS[p.cat]}</a> / ${p.name}</div>
    <div class="pdp">
      <div class="gal"><div class="thumbs">${imgs.slice(0, 2).map((m, i) => `<button class="${i ? '' : 'on'}" data-src="${M(IMG[m], 600)}"><img src="${M(IMG[m], 200)}" alt=""></button>`).join('')}</div>
        <div class="main-img" id="mainImg"><img src="${M(IMG[p.img[0]], 600)}" alt="${p.name}"></div></div>
      <div class="info">
        ${p.flag ? `<span class="muted">${p.flag}</span>` : ''}
        <h1>${p.name}</h1><div class="sub">${p.sub}</div>${stars(p.rating, p.reviews + ' reviews')}
        <div class="pr">${p.mrp ? `<s>${inr(p.mrp)}</s>` : ''}<span id="pPrice">${inr(p.price)}</span></div><span class="muted">Inclusive of all taxes</span>
        <div class="opt"><label>Size</label><div class="sizes">${p.sizes.map((s, i) => `<button class="${i ? '' : 'on'}" data-size="${s}">${s}</button>`).join('')}</div></div>
        <div class="buyrow"><div class="qty"><button id="qm"><svg><use href="#i-minus"/></svg></button><span id="qv">1</span><button id="qp"><svg><use href="#i-plus"/></svg></button></div>
          <button class="btn" id="pAdd" ${out ? 'disabled style="opacity:.5"' : ''}>${out ? 'Sold out' : `<svg><use href="#i-bag"/></svg>Add to bag`}</button></div>
        <button class="btn line full" id="pBuy" ${out ? 'disabled style="opacity:.4"' : ''}>Buy now</button>
        <a class="wa" href="#" id="pWa"><svg><use href="#i-wa"/></svg>Ask about this product on WhatsApp</a>
        <div class="perks"><div><svg><use href="#i-truck"/></svg>Free shipping above ₹999</div><div><svg><use href="#i-drop"/></svg>Patch-tested, fragrance-free</div><div><svg><use href="#i-leaf"/></svg>Vegan &amp; cruelty-free</div></div>
        <div class="acc">
          <details open><summary>What it does</summary><p>${p.sub}. Made for ${p.concern.map(c => CONCERNS[c].toLowerCase()).join(' and ')}. Visible results in 3–4 weeks of daily use.</p></details>
          <details><summary>How to use</summary><p>${DETAILS[p.cat][0]}</p></details>
          <details><summary>Ingredients</summary><p>Aqua, ${p.sub.toLowerCase()}, glycerin, sodium hyaluronate, panthenol, tocopherol, xanthan gum, phenoxyethanol.</p></details>
          <details><summary>Shipping &amp; returns</summary><p>Ships in 24 hours. Delivery in 2–4 days across India. Unopened products can be returned within 7 days. ${DETAILS[p.cat][1]}</p></details>
        </div>
      </div>
    </div>
    <div class="related"><h2 class="h2">You may also <em>like</em></h2><div class="grid">${rel.map(card).join('')}</div></div>
  </div></section>`;
}
function pdpAfter(id) {
  const p = byId(id); if (!p) return;
  let q = 1, size = p.sizes[0];
  const mult = s => (p.sizes.indexOf(s) > 0 ? 1.7 : 1);
  $$('.thumbs button').forEach(b => b.onclick = () => {
    $$('.thumbs button').forEach(x => x.classList.toggle('on', x === b));
    const im = $('#mainImg img'); im.style.opacity = 0; setTimeout(() => { im.src = b.dataset.src; im.style.opacity = 1; }, 250);
  });
  const mi = $('#mainImg');
  mi.onmousemove = e => { const r = mi.getBoundingClientRect(); mi.firstElementChild.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; mi.firstElementChild.style.transform = 'scale(1.6)'; };
  mi.onmouseleave = () => mi.firstElementChild.style.transform = '';
  $$('.sizes button').forEach(b => b.onclick = () => { $$('.sizes button').forEach(x => x.classList.toggle('on', x === b)); size = b.dataset.size; $('#pPrice').textContent = inr(p.price * mult(size)); });
  $('#qm').onclick = () => { q = Math.max(1, q - 1); $('#qv').textContent = q; };
  $('#qp').onclick = () => { q = Math.min(9, q + 1); $('#qv').textContent = q; };
  $('#pAdd').onclick = () => addToCart(p.id, q, size, $('#mainImg img'));
  $('#pBuy').onclick = () => { addToCart(p.id, q, size); location.hash = '#/checkout'; };
  $('#pWa').onclick = e => { e.preventDefault(); toast('Opens WhatsApp chat with the store (demo)'); };
}

function totals(pay, coupon) {
  const sub = cartSub(), disc = coupon === 'OLEA10' ? Math.round(sub * .1) : 0;
  const ship = sub - disc >= 999 || sub === 0 ? 0 : 79, cod = pay === 'cod' ? 49 : 0;
  return { sub, disc, ship, cod, total: sub - disc + ship + cod };
}
let CO = { pay: 'upi', coupon: '' };
function checkout() {
  if (!S.cart.length) return `<section class="page"><div class="wrap done"><h1>Your bag is empty</h1><p>Add something you love first.</p><a href="#/shop" class="btn">Go to shop</a></div></section>`;
  return `<section class="page"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / Checkout</div>
    <div class="co">
      <form id="coForm" novalidate>
        <h1>Checkout</h1>
        <div class="fs"><h4>Contact</h4><div class="fg">
          <label class="fld"><span>Full name</span><input name="name" required value="Ananya Rao"></label>
          <label class="fld"><span>Mobile (for delivery updates)</span><input name="phone" required inputmode="numeric" maxlength="10" value="9876500000"></label>
          <label class="fld w2"><span>Email</span><input name="email" type="email" value="ananya@example.com"></label></div></div>
        <div class="fs"><h4>Delivery address</h4><div class="fg">
          <label class="fld w2"><span>House, street, area</span><input name="addr" required value="12, Lake View Road, Koregaon Park"></label>
          <label class="fld"><span>PIN code</span><input name="pin" required inputmode="numeric" maxlength="6" value="411001"></label>
          <label class="fld"><span>City</span><input name="city" required value="Pune"></label>
          <label class="fld w2"><span>State</span><select name="state">${['Maharashtra', 'Karnataka', 'Delhi', 'Gujarat', 'Tamil Nadu', 'Telangana', 'West Bengal', 'Kerala', 'Rajasthan', 'Uttar Pradesh'].map(s => `<option>${s}</option>`).join('')}</select></label></div></div>
        <div class="fs"><h4>Payment</h4><div class="pm">
          <label><input type="radio" name="pay" value="upi" ${CO.pay === 'upi' ? 'checked' : ''}>UPI (GPay, PhonePe, Paytm)<small>Instant</small></label>
          <label><input type="radio" name="pay" value="card" ${CO.pay === 'card' ? 'checked' : ''}>Credit / debit card<small>Visa, Mastercard, RuPay</small></label>
          <label><input type="radio" name="pay" value="cod" ${CO.pay === 'cod' ? 'checked' : ''}>Cash on delivery<small>+ ₹49</small></label></div></div>
        <button class="btn full" id="payBtn">Pay</button>
        <p class="muted" style="text-align:center;margin-top:10px">Demo store: payments run in test mode, no money is charged.</p>
      </form>
      <aside class="sum" id="sum"></aside>
    </div></div></section>`;
}
function drawSum() {
  const t = totals(CO.pay, CO.coupon);
  $('#sum').innerHTML = `<h4 style="font-weight:600;margin-bottom:6px">Order summary</h4>
    ${S.cart.map(c => { const p = byId(c.id); return `<div class="ci"><img src="${M(IMG[p.img[0]], 200)}" alt=""><div><b>${p.name}</b><small>${c.size} · Qty ${c.q}</small></div><div class="p">${inr(p.price * c.q)}</div></div>`; }).join('')}
    <div class="coupon"><input id="cpIn" placeholder="Coupon code" value="${CO.coupon}"><button type="button" id="cpBtn">Apply</button></div>
    <p class="hint">${CO.coupon === 'OLEA10' ? 'OLEA10 applied: 10% off' : 'Try OLEA10 for 10% off'}</p>
    <div class="row"><span>Subtotal</span><span>${inr(t.sub)}</span></div>
    ${t.disc ? `<div class="row"><span>Discount</span><span>− ${inr(t.disc)}</span></div>` : ''}
    <div class="row"><span>Shipping</span><span>${t.ship ? inr(t.ship) : 'Free'}</span></div>
    ${t.cod ? `<div class="row"><span>COD fee</span><span>${inr(t.cod)}</span></div>` : ''}
    <div class="row tot"><span>Total</span><span>${inr(t.total)}</span></div>`;
  $('#payBtn').textContent = CO.pay === 'cod' ? `Place order · ${inr(t.total)}` : `Pay ${inr(t.total)}`;
  $('#cpBtn').onclick = () => { const v = $('#cpIn').value.trim().toUpperCase(); CO.coupon = v === 'OLEA10' ? v : ''; if (!CO.coupon) toast('That code is not valid'); drawSum(); };
}
function checkoutAfter() {
  if (!S.cart.length) return;
  drawSum();
  $$('[name=pay]').forEach(r => r.onchange = () => { CO.pay = r.value; drawSum(); });
  $('#coForm').onsubmit = e => {
    e.preventDefault();
    const f = e.target; let ok = true;
    $$('input[required]', f).forEach(i => { const bad = !i.value.trim() || (i.name === 'phone' && !/^\d{10}$/.test(i.value)) || (i.name === 'pin' && !/^\d{6}$/.test(i.value)); i.parentNode.classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) { toast('Please check the highlighted fields'); return; }
    openPay(Object.fromEntries(new FormData(f)));
  };
}
function openPay(data) {
  const t = totals(CO.pay, CO.coupon), pay = $('#pay'), body = $('#payBody');
  $('#payAmt').textContent = inr(t.total);
  pay.classList.add('on');
  const finish = () => { body.innerHTML = `<div class="spin"></div><p>Confirming payment…</p>`; setTimeout(() => placeOrder(data, t), 1400); };
  if (CO.pay === 'upi') {
    let cells = ''; for (let i = 0; i < 289; i++) { const x = i % 17, y = (i / 17) | 0, corner = (x < 5 && y < 5) || (x > 11 && y < 5) || (x < 5 && y > 11); const on = corner ? (x % 4 === 0 || y % 4 === 0 || (x % 4 === 2 && y % 4 === 2) || x === 16 || y === 16) : ((x * 7 + y * 13 + x * y) % 3 === 0); cells += `<i class="${on ? '' : 'o'}"></i>`; }
    body.innerHTML = `<div class="qr">${cells}</div><p>Scan with any UPI app<br><b>olea@okaxis</b></p><button class="btn full" id="paid">Simulate successful payment</button><button class="btn line full" style="margin-top:8px" id="pCancel">Cancel</button><span class="tm">Test mode · no money is charged</span>`;
  } else if (CO.pay === 'card') {
    body.innerHTML = `<p>Card payment page from the payment gateway opens here (Razorpay / Stripe / Cashfree).</p><button class="btn full" id="paid">Simulate successful payment</button><button class="btn line full" style="margin-top:8px" id="pCancel">Cancel</button><span class="tm">Test mode · no card details collected</span>`;
  } else { finish(); return; }
  $('#paid').onclick = finish;
  $('#pCancel').onclick = () => pay.classList.toggle('on', false);
}
function placeOrder(d, t) {
  const id = 'OL-' + (24122 + S.orders.length - SEED_ORDERS.length);
  S.orders.push({ id, name: d.name, city: d.city, items: S.cart.map(c => [c.id, c.q]), total: t.total, pay: CO.pay === 'cod' ? 'COD' : CO.pay === 'upi' ? 'UPI' : 'Card', status: 'New', at: Date.now(), fresh: true });
  S.cart.forEach(c => { const p = byId(c.id); S.prod[c.id] = Object.assign({}, S.prod[c.id], { stock: Math.max(0, p.stock - c.q) }); });
  S.cart = []; CO.coupon = ''; save(); renderCart();
  $('#pay').classList.toggle('on', false);
  location.hash = '#/order/' + id;
}
function orderPage(id) {
  const o = S.orders.find(x => x.id === id);
  if (!o) return `<section class="page"><div class="wrap empty">Order not found.</div></section>`;
  return `<section class="page"><div class="wrap done">
    <div class="tick"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="2"/></svg></div>
    <h1>Thank you, ${o.name.split(' ')[0]}</h1>
    <p>Order <b>${o.id}</b> is confirmed. We've sent the details on WhatsApp and SMS.</p>
    <div class="steps"><div class="on"><i></i>Confirmed</div><div><i></i>Packed</div><div><i></i>Shipped</div><div><i></i>Delivered</div></div>
    <div class="recap">${o.items.map(([pid, q]) => { const p = byId(pid); return `<div class="row" style="display:flex;justify-content:space-between;padding:6px 0"><span>${p.name} × ${q}</span><span>${inr(p.price * q)}</span></div>`; }).join('')}
      <div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);margin-top:10px;padding-top:12px;font-weight:600"><span>Paid via ${o.pay}</span><span>${inr(o.total)}</span></div></div>
    <a href="#/shop" class="btn">Continue shopping</a> &nbsp; <a href="#/admin" class="btn line">See it in store admin</a>
  </div></section>`;
}

let ADM = 'orders';
function admin() {
  const os = S.orders, ps = P();
  const rev = os.reduce((a, o) => a + o.total, 0), newO = os.filter(o => o.status === 'New').length, low = ps.filter(p => p.stock < 25).length;
  return `<section class="page"><div class="wrap">
    <div class="adm-top"><div><div class="crumb">Store admin · demo</div><h1>Dashboard</h1></div><div style="display:flex;gap:10px"><button class="btn line small" id="resetDemo">Reset demo data</button><a class="btn small" href="#/shop">View store</a></div></div>
    <div class="kpis">
      <div class="kpi"><span>Revenue (all orders)</span><b data-count="${rev}" data-inr="1">₹0</b><small>+18% vs last week</small></div>
      <div class="kpi"><span>Orders</span><b data-count="${os.length}">0</b><small>${newO} new to pack</small></div>
      <div class="kpi"><span>Average order</span><b data-count="${Math.round(rev / os.length)}" data-inr="1">₹0</b><small>Target ₹1,500</small></div>
      <div class="kpi"><span>Low stock</span><b data-count="${low}">0</b><small>under 25 units</small></div>
    </div>
    <div class="adm-tabs"><button class="${ADM === 'orders' ? 'on' : ''}" data-adm="orders">Orders</button><button class="${ADM === 'products' ? 'on' : ''}" data-adm="products">Products &amp; stock</button></div>
    <div class="tbl-wrap">${ADM === 'orders' ? `<table class="tbl"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead><tbody>
      ${os.slice().reverse().map(o => `<tr class="${o.fresh ? 'newrow' : ''}"><td><b>${o.id}</b><br><span class="muted">${new Date(o.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span></td><td>${o.name}<br><span class="muted">${o.city}</span></td>
      <td>${o.items.map(([pid, q]) => (byId(pid) || {}).name + ' × ' + q).join('<br>')}</td><td>${inr(o.total)}</td><td><span class="st ${o.pay === 'COD' ? 'cod' : 'paid'}">${o.pay === 'COD' ? 'COD' : 'Paid · ' + o.pay}</span></td>
      <td><select data-os="${o.id}">${['New', 'Packed', 'Shipped', 'Delivered'].map(s => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table>`
      : `<table class="tbl"><thead><tr><th></th><th>Product</th><th>Category</th><th>Price (₹)</th><th>Stock</th><th>Live</th></tr></thead><tbody>
      ${ps.map(p => `<tr><td><img src="${M(IMG[p.img[0]], 120)}" alt=""></td><td><b>${p.name}</b><br><span class="muted">${p.sub}</span></td><td>${CATS[p.cat]}</td>
      <td><input class="pin" type="number" value="${p.price}" data-pp="${p.id}"></td><td><input class="pin" type="number" value="${p.stock}" data-ps="${p.id}"> ${p.stock < 25 ? '<span class="st cod">Low</span>' : ''}</td>
      <td><button class="sw ${p.stock > 0 ? 'on' : ''}" data-live="${p.id}" aria-label="Toggle in stock"></button></td></tr>`).join('')}</tbody></table>`}</div>
    <p class="muted" style="margin-top:14px">Changes here update the live store instantly (saved in this browser for the demo). In the real build this runs on a database with login.</p>
  </div></section>`;
}
function adminAfter() {
  S.orders.forEach(o => delete o.fresh); save();
  $$('[data-adm]').forEach(b => b.onclick = () => { ADM = b.dataset.adm; route(); });
  $$('[data-os]').forEach(s => s.onchange = () => { S.orders.find(o => o.id === s.dataset.os).status = s.value; save(); toast(`${s.dataset.os} marked ${s.value}`); });
  const setP = (id, o) => { S.prod[id] = Object.assign({}, S.prod[id], o); save(); };
  $$('[data-pp]').forEach(i => i.onchange = () => { setP(i.dataset.pp, { price: +i.value || 0 }); toast('Price updated on the store'); renderCart(); });
  $$('[data-ps]').forEach(i => i.onchange = () => { setP(i.dataset.ps, { stock: Math.max(0, +i.value || 0) }); route(); toast('Stock updated'); });
  $$('[data-live]').forEach(b => b.onclick = () => { const p = byId(b.dataset.live); setP(p.id, { stock: p.stock > 0 ? 0 : 50 }); route(); toast(p.stock > 0 ? 'Marked sold out' : 'Back in stock'); });
  $('#resetDemo').onclick = () => { localStorage.removeItem(KEY); location.hash = '#/'; location.reload(); };
}

/* ---------- router ---------- */
let first = true;
function route() {
  const h = location.hash.slice(1) || '/';
  const [path, qs] = h.split('?'); const params = new URLSearchParams(qs || '');
  const seg = path.split('/').filter(Boolean);
  const app = $('#app');
  let html, after = () => {};
  if (!seg.length) { html = home(); after = homeAfter; }
  else if (seg[0] === 'shop') { html = shop(params); after = () => shopAfter(params); }
  else if (seg[0] === 'p') { html = pdp(seg[1]); after = () => pdpAfter(seg[1]); }
  else if (seg[0] === 'checkout') { html = checkout(); after = checkoutAfter; }
  else if (seg[0] === 'order') { html = orderPage(seg[1]); }
  else if (seg[0] === 'admin') { html = admin(); after = adminAfter; }
  else { html = home(); after = homeAfter; }
  const isHome = !seg.length;
  document.body.classList.toggle('is-home', isHome);
  const paint = () => {
    app.innerHTML = html; after();
    app.classList.toggle('leave', false); app.classList.toggle('enter', false); void app.offsetWidth; app.classList.add('enter');
    if (!keepScroll) window.scrollTo(0, 0);
    keepScroll = false;
    observe(); onScroll();
  };
  if (first) { first = false; paint(); } else { app.classList.add('leave'); setTimeout(paint, 180); }
}
let keepScroll = false;
window.addEventListener('hashchange', route);

/* ---------- motion ---------- */
let io;
function countUp(el) {
  const end = +el.dataset.count, dec = +el.dataset.dec || 0, isInr = el.dataset.inr, t0 = performance.now(), d = 1400;
  const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3), v = end * e;
    el.textContent = isInr ? inr(v) : dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-IN') + (end >= 1000 && k === 1 ? '+' : '');
    if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function observe() {
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); $$('[data-count]', e.target).forEach(countUp); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.rv,.mask').forEach(el => io.observe(el));
  $$('.kpi [data-count]').forEach(countUp);
}
function onScroll() {
  const y = scrollY, nav = $('#nav');
  nav.classList.toggle('solid', !document.body.classList.contains('is-home') || y > innerHeight * .75);
  const hi = $('.hero-img'); if (hi && y < innerHeight) hi.style.translate = `0 ${y * .25}px`;
  const jar = $('#jar'); if (jar) { const r = jar.getBoundingClientRect(); jar.style.transform = `translateY(${(r.top - innerHeight / 2) * -0.12}px) rotate(${(r.top - innerHeight / 2) * 0.01}deg)`; }
  const big = $('#bigNew'); if (big) { const r = big.parentNode.getBoundingClientRect(); big.style.transform = `translate(calc(-50% + ${(r.top) * -0.25}px),-50%)`; }
}
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
$('#newsForm').onsubmit = e => { e.preventDefault(); e.target.reset(); toast('Subscribed — welcome to olea'); };

renderCart();
route();
})();
