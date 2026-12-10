(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = window.theme;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  T.store = store;
  T.calm = calm;

  const toast = $('[data-toast]');
  T.say = msg => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(T.say.t);
    T.say.t = setTimeout(() => toast.classList.remove('on'), 2800);
  };

  T.fmt = cents => {
    const n = Number(cents) / 100;
    const f = (d, sep) => n.toLocaleString('sv-SE', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ /g, ' ').replace(',', sep);
    return T.money.replace(/\{\{\s*(\w+)\s*\}\}/, (m, k) => ({
      amount: f(2, '.'),
      amount_no_decimals: f(0, '.'),
      amount_with_comma_separator: f(2, ','),
      amount_no_decimals_with_comma_separator: f(0, ',')
    })[k] ?? f(2, ','));
  };

  T.setCount = (n, bump) => {
    $$('[data-cart]').forEach(e => { e.textContent = n; });
    $$('[data-cart-label]').forEach(e => {
      e.setAttribute('aria-label', T.t.cart_label.replace('{n}', n));
      if (bump && !calm) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); }
    });
  };

  T.flyToCart = img => {
    const to = $('.head [data-cart-label]');
    if (calm || !img || !to) return;
    const a = img.getBoundingClientRect(), b = to.getBoundingClientRect();
    const c = img.cloneNode();
    c.removeAttribute('loading'); c.removeAttribute('class'); c.removeAttribute('srcset');
    Object.assign(c.style, { position: 'fixed', zIndex: 95, pointerEvents: 'none', objectFit: 'cover', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.append(c);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    c.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * .55}px,${dy * .35 - 60}px) scale(.4)`, opacity: .95, offset: .55 },
      { transform: `translate(${dx}px,${dy}px) scale(.05)`, opacity: .2 }
    ], { duration: 700, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => c.remove();
  };

  const post = (url, body) => fetch(url + '.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body)
  }).then(async r => { const j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.description || j.message), { status: r.status }); return j; });

  T.cart = {
    get: () => fetch(T.routes.cart + '.js', { headers: { Accept: 'application/json' } }).then(r => r.json()),
    add: (id, quantity = 1) => post(T.routes.cartAdd, { items: [{ id, quantity }] }),
    change: (id, quantity) => post(T.routes.cartChange, { id, quantity }),
    times: () => store.get('881-cart-time', {}),
    stamp(id) { const t = this.times(); t[id] = t[id] || Date.now(); store.set('881-cart-time', t); },
    unstamp(id) { const t = this.times(); delete t[id]; store.set('881-cart-time', t); }
  };

  document.addEventListener('submit', async e => {
    const form = e.target.closest('form[data-add]');
    if (!form) return;
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const id = Number(new FormData(form).get('id'));
    btn && (btn.disabled = true);
    try {
      await T.cart.add(id, 1);
      T.cart.stamp(id);
      const cart = await T.cart.get();
      T.flyToCart(form.dataset.fly ? $(form.dataset.fly) : form.parentElement.querySelector('img'));
      setTimeout(() => T.setCount(cart.item_count, true), calm ? 0 : 650);
      form.dispatchEvent(new CustomEvent('cart:added', { bubbles: true, detail: { id, cart } }));
      T.say(T.t.added);
    } catch (err) {
      btn && (btn.disabled = false);
      T.say(err.status === 422 ? T.t.sold_out : T.t.error);
    }
  });

  T.seen = {
    get: () => store.get('881-seen', []),
    add(handle) { store.set('881-seen', [handle, ...this.get().filter(x => x !== handle)].slice(0, 8)); }
  };
  $$('[data-seen]').forEach(el => T.seen.add(el.dataset.seen));

  const drawer = $('[data-drawer]');
  if (drawer) {
    const opener = $('[data-menu]');
    const open = o => {
      drawer.classList.toggle('on', o);
      document.body.style.overflow = o ? 'hidden' : '';
      opener && opener.setAttribute('aria-expanded', o);
      if (o) drawer.querySelector('a').focus(); else opener && opener.focus();
    };
    $$('[data-menu]').forEach(b => b.addEventListener('click', () => open(true)));
    $$('[data-close]', drawer).forEach(b => b.addEventListener('click', () => open(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('on')) open(false); });
  }

  T.reveal = root => {
    const els = $$('[data-reveal]:not(.seen)', root);
    if (calm || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('seen')); return; }
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  };
  T.reveal(document);

  $$('[data-rail-root]').forEach(root => {
    const rail = $('[data-rail-track]', root);
    const bar = $('[data-rail-bar]', root);
    if (!rail) return;
    const step = () => (rail.firstElementChild?.getBoundingClientRect().width || 300) + 20;
    $$('[data-rail]', root).forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: step() * Number(b.dataset.rail), behavior: calm ? 'auto' : 'smooth' })));
    const paint = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const p = max > 0 ? rail.scrollLeft / max : 0;
      const w = Math.max(.12, rail.clientWidth / rail.scrollWidth);
      if (bar) { bar.style.width = w * 100 + '%'; bar.style.transform = `translateX(${p * (1 / w - 1) * 100}%)`; }
      $$('[data-rail="-1"]', root).forEach(b => { b.disabled = rail.scrollLeft < 4; });
      $$('[data-rail="1"]', root).forEach(b => { b.disabled = rail.scrollLeft > max - 4; });
    };
    rail.addEventListener('scroll', paint, { passive: true });
    addEventListener('resize', paint);
    paint();
  });
})();
