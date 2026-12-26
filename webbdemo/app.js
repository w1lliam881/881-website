/* Delade funktioner för skissen. I Shopify blir detta assets/theme.js. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Exempelplagg med dina bilder. Märke och pris är platshållare tills du sätter dem.
   I Shopify kommer allt från produkterna och metafälten.
   added: ordning för "senast inlagt". featured: utvalt på startsidan. */
window.ITEMS = [
  {id:'a', m:{waist:40, inseam:81, outseam:106, hem:22, rise:27, thigh:29}, price:895, title:'Raka jeans, mörk tvätt', brand:'Märke', type:'jeans', cut:'Bootcut', size:'W31 L32', cond:'Bra', added:8, featured:true},
  {id:'b', m:{waist:41.5, inseam:80, outseam:106, hem:20.5, rise:28, thigh:30}, price:795, title:'Raka jeans, ljus tvätt', brand:'Märke', type:'jeans', cut:'Rak', size:'W32 L32', cond:'Bra', added:7},
  {id:'f', m:{chest:54, length:67, shoulder:45, sleeve:61}, price:650, title:'Flätstickad tröja, petrol', brand:'Märke', type:'trojor', cut:'Normal', size:'M', cond:'Mycket bra', added:6, featured:true},
  {id:'h', m:{chest:53, length:68, shoulder:44, sleeve:60}, price:595, title:'Randig tröja, marin', brand:'Märke', type:'trojor', cut:'Normal', size:'M', cond:'Mycket bra', added:5},
  {id:'e', m:{waist:41, inseam:80, outseam:106, hem:20, rise:28, thigh:29}, price:1295, title:'Selvedge, lagad ficka', brand:'Märke', type:'jeans', cut:'Rak', size:'W32 L32', cond:'Använt', added:4, featured:true},
  {id:'g', m:{waist:40, inseam:80, outseam:105, hem:19, rise:27, thigh:28}, price:750, title:'Svarta jeans', brand:'Märke', type:'jeans', cut:'Rak', size:'W31 L32', cond:'Bra', added:3},
  {id:'d', m:{waist:43, inseam:81, outseam:107, hem:20.5, rise:29, thigh:31}, price:695, title:'Raka jeans, slitna knän', brand:'Märke', type:'jeans', cut:'Rak', size:'W33 L32', cond:'Använt', added:2, sold:true},
  {id:'c', m:{waist:41.5, inseam:85, outseam:111, hem:20.5, rise:28, thigh:30}, price:850, title:'Raka jeans, mörkblå', brand:'Märke', type:'jeans', cut:'Rak', size:'W32 L34', cond:'Bra', added:1, sold:true}
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc = esc;
window.price = x => x.price ? x.price.toLocaleString('sv-SE') + ' kr' : '000 kr';
/* Exempelpris för frakt av ett plagg. Fri frakt från två plagg. */
window.FREIGHT = 79;
window.freight = n => n >= 2 ? 0 : FREIGHT;

/* Min storlek: val per kategori, sparas i webbläsaren. Kategorier utan val visas som vanligt. */
window.mySize = {
  get(){ return {on:false, jeans:[], tops:[], ...store.get('881-size', {})}; },
  set(v){ store.set('881-size', v); },
  key: x => x.type === 'jeans' ? 'jeans' : 'tops',
  of: x => x.size.split(' ')[0],
  fits(x){ const s = this.get(), l = s[this.key(x)]; return !s.on || !l.length || l.includes(this.of(x)); }
};
/* Mått på ett eget plagg, per kategori */
window.myFit = { get(k){ return store.get('881-fit', {})[k] || {}; }, set(k, v){ store.set('881-fit', {...store.get('881-fit', {}), [k]: v}); } };

window.live = () => ITEMS.filter(x => !x.sold);

/* Plaggkort, samma överallt. Sålda plagg är inga länkar och kan inte köpas. */
window.card = (x, o = {}) => {
  const flag = x.sold ? '<span class="flag">Såld</span>' : (o.isNew ? '<span class="flag">Nyinkommet</span>' : '');
  const media = `<div class="media"><img src="img/${x.id}-flat.jpg" alt="${esc(x.title)}" loading="lazy" onload="this.classList.add('in')">${x.sold ? '' : `<img class="alt" src="img/${x.id}-worn.jpg" alt="" loading="lazy">`}${flag}</div>`;
  const meta = `<div class="meta"><span class="brand">${esc(x.brand)}</span><span class="name">${esc(x.title)}</span><span class="price">${x.sold ? 'Såld' : price(x)}</span><span class="size">${esc(x.size)}</span></div>`;
  return x.sold ? `<div class="card is-sold">${media}${meta}</div>` : `<a class="card" href="product.html?id=${x.id}">${media}${meta}</a>`;
};

/* Varukorg: id:n i webbläsaren */
window.cart = {
  get(){ return store.get('881-cart-v5', []); },
  add(id){ const c = this.get(); if (!c.includes(id)) c.push(id); store.set('881-cart-v5', c); const t = store.get('881-cart-time', {}); t[id] = t[id] || Date.now(); store.set('881-cart-time', t); this.paint(true); },
  remove(id){ store.set('881-cart-v5', this.get().filter(x => x !== id)); const t = store.get('881-cart-time', {}); delete t[id]; store.set('881-cart-time', t); this.paint(); },
  addedAt(id){ return store.get('881-cart-time', {})[id]; },
  paint(bump){
    const n = this.get().length;
    $$('[data-cart]').forEach(e => e.textContent = n);
    $$('[data-cart-label]').forEach(e => { e.setAttribute('aria-label', `Varukorg, ${n} plagg`); if (bump && !calm) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } });
  }
};
cart.paint();

/* Plaggbild flyger till varukorgen */
window.flyToCart = img => {
  const to = $('.head [data-cart-label]');
  if (calm || !img || !to) return;
  const a = img.getBoundingClientRect(), b = to.getBoundingClientRect();
  const c = img.cloneNode(); c.removeAttribute('loading'); c.removeAttribute('class');
  Object.assign(c.style, {position:'fixed', zIndex:95, pointerEvents:'none', objectFit:'cover', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px'});
  document.body.append(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  c.animate([
    {transform: 'translate(0,0) scale(1)', opacity: 1},
    {transform: `translate(${dx * .55}px,${dy * .35 - 60}px) scale(.4)`, opacity: .95, offset: .55},
    {transform: `translate(${dx}px,${dy}px) scale(.05)`, opacity: .2}
  ], {duration: 700, easing: 'cubic-bezier(.5,0,.3,1)'}).onfinish = () => c.remove();
};

/* Nyligen visade plagg, sparas i webbläsaren */
window.seen = {
  get(){ return store.get('881-seen', []); },
  add(id){ store.set('881-seen', [id, ...this.get().filter(x => x !== id)].slice(0, 8)); }
};

/* Toast */
const toast = document.createElement('div');
toast.className = 'toast'; toast.setAttribute('role', 'status');
document.body.append(toast);
window.say = msg => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('on'), 2800); };

/* Mobilmeny */
const drawer = $('#drawer');
if (drawer) {
  const open = o => { drawer.classList.toggle('on', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) drawer.querySelector('a').focus(); };
  $$('[data-menu]').forEach(b => b.onclick = () => open(true));
  $$('[data-close]', drawer).forEach(b => b.onclick = () => open(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
}

/* Bilder och sektioner tonar in när de syns */
if (!calm && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
  $$('[data-reveal]').forEach(el => io.observe(el));
} else $$('[data-reveal]').forEach(el => el.classList.add('seen'));

/* Formulär i demon skickar inget */
$$('form[data-news]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.reset(); say(f.dataset.news || 'Demo: anmälan skickas inte på riktigt.'); }));
$$('form[data-sent]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.reset(); say(f.dataset.sent); }));
}
