/* HOME TIFFIN - front end only. No backend: data comes from data.js. */
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
const badge = (s) => `<span class="badge ${esc(String(s).toLowerCase())}">${esc(s)}</span>`;
const empty = (t) => `<p class="empty">${esc(t)}</p>`;
const params = new URLSearchParams(location.search);
const emojiOf = (cat) => (CATEGORIES.find((c) => c[0] === cat) || [0, '🍽️'])[1];
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const stars = (n) => '<span class="review-stars" aria-label="' + esc(n) + ' out of 5 stars">' + '★'.repeat(n) + '<span style="color:#D8CFC4">' + '★'.repeat(5 - n) + '</span></span>';

let timer;
function toast(msg, ok = true) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'toast show ' + (ok ? 'ok' : 'bad');
  clearTimeout(timer);
  timer = setTimeout(() => (t.className = 'toast'), 3500);
}
function onSubmit(form, fn) {
  if (!form) return;
  form.addEventListener('submit', (e) => { e.preventDefault(); fn(Object.fromEntries(new FormData(form))); });
}

// Approximate distance (km) from each area to show on the cards
const AREAS = {
  'Malviya Nagar':[26.8549,75.8243], 'Raja Park':[26.8993,75.8284], 'Vaishali Nagar':[26.9115,75.743],
  'Mansarovar':[26.8535,75.765], 'C-Scheme':[26.9124,75.801], 'Jagatpura':[26.8246,75.8643],
};
const areaOptions = () => Object.keys(AREAS).map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join('');
const myArea = () => { const a = load('ht-area', 'C-Scheme'); return AREAS[a] ? a : 'C-Scheme'; };
function km(area) {
  const a = AREAS[myArea()], b = AREAS[area] || a;
  return Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 99);
}

const photo = (src, alt, big = false, emoji = '') => {
  const cls = 'photo' + (big ? ' big' : '') + (!src ? ' emoji-photo' : '');
  if (src) return `<div class="${cls}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.parentElement.classList.add('emoji-photo');this.parentElement.innerHTML='${esc(emoji || '🍽️')}'"></div>`;
  return `<div class="${cls}" aria-hidden="true">${esc(emoji || '🍽️')}</div>`;
};

const kitchenCard = (k) => `
  <a class="tile kitchen-card" href="kitchen.html?id=${encodeURIComponent(k.id)}">
    ${photo(k.image, k.name + ' kitchen', false, '🍲')}
    <div class="body">
      <h3><span class="title-text">${esc(k.name)}</span>${badge(k.open ? 'Open' : 'Closed')}</h3>
      <small>by ${esc(k.chef)} · ${esc(k.area)}</small>
      <div class="rating"><span class="rating-star">★</span><span>${k.rating}</span><span class="count">(${k.ratings} ratings)</span></div>
      <div class="tags">${k.cuisines.slice(0, 2).map((c) => `<span class="tag">${esc(c)}</span>`).join('')}</div>
      <div class="meta">
        <span><span class="meta-icon">📍</span>${km(k.area).toFixed(1)} km</span>
        <span><span class="meta-icon">⏱</span>${k.mins} min</span>
        <span><span class="meta-icon">₹</span>${inr(k.min)}–${inr(k.max)}</span>
      </div>
    </div>
  </a>`;

const foodCard = (f) => {
  const kitchen = KITCHENS.find((k) => k.id === f.kitchen);
  return `
  <a class="tile food-card" href="food.html?id=${encodeURIComponent(f.id)}">
    ${photo(f.image, f.name, false, emojiOf(f.category))}
    <div class="body">
      <h3><i class="veg ${f.veg ? '' : 'non'}" aria-label="${f.veg ? 'Vegetarian' : 'Non-vegetarian'}"></i><span class="food-title">${esc(f.name)}</span></h3>
      <small class="food-kitchen">${esc(kitchen ? kitchen.name : 'Home kitchen')}</small>
      <div class="price-row">
        <span class="price">${inr(f.price)}</span>
        <span class="badge soft">${esc(f.category)}</span>
      </div>
    </div>
  </a>`;
};

const pages = {
  home() {
    const draw = () => {
      const nearby = $('#nearby');
      const best = $('#best');
      if (nearby) nearby.innerHTML = [...KITCHENS].sort((a, b) => km(a.area) - km(b.area)).slice(0, 3).map(kitchenCard).join('');
      if (best) best.innerHTML = [...KITCHENS].sort((a, b) => b.rating - a.rating).slice(0, 3).map(kitchenCard).join('');
    };
    const cats = $('#categories');
    if (cats) cats.innerHTML = CATEGORIES.map(([n, e]) => `<a class="category" href="kitchens.html?category=${encodeURIComponent(n)}"><span>${e}</span>${esc(n)}</a>`).join('');
    const specials = $('#specials');
    if (specials) specials.innerHTML = FOODS.filter((f) => f.special).map(foodCard).join('');
    const popular = $('#popular');
    if (popular) popular.innerHTML = FOODS.slice(0, 8).map(foodCard).join('');
    const recommended = $('#recommended');
    if (recommended) recommended.innerHTML = FOODS.filter((f) => f.veg && f.price <= 150).slice(0, 4).map(foodCard).join('');
    const sel = $('#area');
    if (sel) {
      sel.innerHTML = areaOptions();
      sel.value = myArea();
      sel.onchange = () => { save('ht-area', sel.value); draw(); };
    }
    const locate = $('#locate');
    if (locate) locate.remove();
    draw();
  },

  kitchens() {
    const cat = params.get('category') || '';
    const q = params.get('q') || '';
    const heading = $('#heading');
    const subtitle = $('#subtitle');
    if (cat) {
      if (heading) heading.textContent = cat;
      if (subtitle) subtitle.textContent = 'Homemade ' + cat.toLowerCase() + ' dishes from trusted local kitchens in Jaipur.';
      const clear = $('#clear');
      if (clear) clear.hidden = false;
    } else if (q) {
      if (heading) heading.textContent = 'Search results';
      if (subtitle) subtitle.textContent = 'Showing kitchens and dishes matching "' + q + '".';
    }
    const input = $('#search');
    if (input) input.value = q;
    const draw = () => {
      const s = (input ? input.value : '').trim().toLowerCase();
      const list = KITCHENS.filter((k) => {
        const menu = FOODS.filter((f) => f.kitchen === k.id);
        return (!cat || k.cuisines.includes(cat) || menu.some((f) => f.category === cat)) &&
          (!s || [k.name, k.chef, k.area, ...k.cuisines, ...menu.map((f) => f.name)].join(' ').toLowerCase().includes(s));
      });
      const target = $('#list');
      if (target) target.innerHTML = list.length ? list.map(kitchenCard).join('') : empty('No kitchens match your search. Try another dish, category, or area.');
    };
    if (input) input.oninput = draw;
    draw();
  },

  kitchen() {
    const k = KITCHENS.find((x) => x.id === params.get('id'));
    const root = $('#kitchen');
    if (!root) return;
    if (!k) { root.innerHTML = empty('Kitchen not found. Please go back and explore other home kitchens.'); return; }
    const menu = FOODS.filter((f) => f.kitchen === k.id);
    root.innerHTML = `
      <div class="card detail">
        ${photo(k.image, k.name + ' kitchen', true, '🍲')}
        <div class="body">
          <div class="section-kicker">Home Kitchen</div>
          <h1>${esc(k.name)} ${badge(k.open ? 'Open' : 'Closed')}</h1>
          <div class="kitchen-meta">
            <span><strong>By ${esc(k.chef)}</strong></span>
            <span>📍 ${esc(k.area)}, Jaipur</span>
          </div>
          <p class="kitchen-about">${esc(k.about)}</p>
          <div class="detail-stats">
            <span class="stat-pill"><span class="stat-icon">★</span>${k.rating} <span style="color:var(--muted);font-weight:500">(${k.ratings} ratings)</span></span>
            <span class="stat-pill"><span class="stat-icon">⏱</span>${k.mins} min delivery</span>
            <span class="stat-pill"><span class="stat-icon">₹</span>${inr(k.min)}–${inr(k.max)}</span>
          </div>
          <div class="tags">${k.cuisines.map((c) => `<span class="tag">${esc(c)}</span>`).join('')}</div>
        </div>
      </div>
      <div class="section-head">
        <div>
          <span class="section-kicker">The Menu</span>
          <h2>Fresh from this kitchen</h2>
          <p>Homemade dishes prepared with care and simple ingredients.</p>
        </div>
      </div>
      <div class="grid foods">${menu.length ? menu.map(foodCard).join('') : empty('Menu items will appear here soon.')}</div>
      <div class="section-head">
        <div>
          <span class="section-kicker">Reviews</span>
          <h2>What customers say</h2>
          <p>Real feedback from people who love homemade food.</p>
        </div>
      </div>
      <div class="list">${REVIEWS.map((r) => `
        <div class="card review-card">
          <div class="review-top">
            <span class="review-name">${esc(r.name)}</span>
            ${stars(r.stars)}
          </div>
          <p>${esc(r.text)}</p>
        </div>`).join('')}</div>`;
  },

  food() {
    const f = FOODS.find((x) => x.id === params.get('id'));
    const root = $('#food');
    if (!root) return;
    if (!f) { root.innerHTML = empty('Dish not found. Please go back and explore other dishes.'); return; }
    const k = KITCHENS.find((x) => x.id === f.kitchen);
    let qty = 1;
    root.innerHTML = `
      <div class="card detail dish">
        <div class="detail-layout">
          ${photo(f.image, f.name, true, emojiOf(f.category))}
          <div class="body">
            <div class="section-kicker">${esc(f.category)}</div>
            <h1><i class="veg ${f.veg ? '' : 'non'}" aria-label="${f.veg ? 'Vegetarian' : 'Non-vegetarian'}"></i><span>${esc(f.name)}</span></h1>
            <a class="dish-kitchen-link" href="kitchen.html?id=${encodeURIComponent(f.kitchen)}">From ${esc(k ? k.name : 'Home kitchen')} <span aria-hidden="true">→</span></a>
            <p class="dish-description">${esc(f.about)}</p>
            <div class="tags">
              <span class="tag">${f.veg ? 'Vegetarian' : 'Non-vegetarian'}</span>
              <span class="tag">${esc(f.category)}</span>
              ${f.special ? '<span class="tag">Today\'s special</span>' : ''}
            </div>
            <div class="qty">
              <span class="price" id="total"></span>
              <div class="qty-controls">
                <button type="button" class="qty-btn" id="minus" aria-label="Decrease quantity">−</button>
                <span class="qty-num" id="qty" aria-live="polite"></span>
                <button type="button" class="qty-btn" id="plus" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button class="btn full" id="add">Add to cart</button>
            <p class="muted" style="font-size:13px;margin-top:4px;">This is a demo. No real order will be placed.</p>
          </div>
        </div>
      </div>`;
    const draw = () => {
      const qEl = $('#qty'); const total = $('#total'); const minus = $('#minus'); const plus = $('#plus');
      if (qEl) qEl.textContent = qty;
      if (total) total.textContent = inr(f.price * qty);
      if (minus) minus.disabled = qty <= 1;
      if (plus) plus.disabled = qty >= 50;
    };
    const minus = $('#minus'); const plus = $('#plus'); const add = $('#add');
    if (minus) minus.onclick = () => { if (qty > 1) { qty--; draw(); } };
    if (plus) plus.onclick = () => { if (qty < 50) { qty++; draw(); } };
    if (add) add.onclick = () => toast(`${qty} × ${f.name} added (demo)`);
    draw();
  },

  login() {
    const otp = $('#otp');
    if (otp) otp.remove();
    onSubmit($('#form'), () => { toast('Logged in (demo)'); setTimeout(() => (location.href = 'index.html'), 900); });
  },
  signup() {
    onSubmit($('#form'), () => { toast('Account created (demo)'); setTimeout(() => (location.href = 'login.html'), 900); });
  },
  forgot() {
    onSubmit($('#form'), () => toast('Reset link sent (demo)'));
  },
  reset() {
    const form = $('#form');
    if (form) form.hidden = false;
    onSubmit(form, () => toast('Password updated (demo)'));
  },

  profile() {
    const content = $('#content');
    if (content) content.hidden = false;
    const pf = $('#profile-form'), af = $('#address-form');
    if (!pf || !af) return;
    const p = load('ht-profile', { full_name: 'Demo User', phone: '9876543210' });
    pf.email.value = 'demo@example.com';
    pf.full_name.value = p.full_name || '';
    pf.phone.value = p.phone || '';
    af.area.innerHTML = areaOptions();
    let rows = load('ht-addresses', []), editing = null;
    const reset = () => {
      editing = null;
      af.reset();
      af.area.innerHTML = areaOptions();
      $('#address-title').textContent = 'Add an address';
      $('#address-save').textContent = 'Add address';
      $('#address-cancel').hidden = true;
    };
    const draw = () => {
      const target = $('#addresses');
      if (!target) return;
      target.innerHTML = rows.length ? `<div class="list">${rows.map((a, i) => `
        <div class="card split">
          <div>
            <b>${esc(a.label)}</b>
            <p class="muted">${esc(a.line1)}, ${esc(a.area)}, Jaipur ${esc(a.pincode)}</p>
          </div>
          <div class="actions">
            <button type="button" class="btn outline small" data-edit="${i}">Edit</button>
            <button type="button" class="btn outline small" data-delete="${i}">Delete</button>
          </div>
        </div>`).join('')}</div>` : empty('No saved addresses yet. Add one below for faster ordering.');
    };
    const addresses = $('#addresses');
    if (addresses) addresses.onclick = (e) => {
      const btn = e.target.closest('[data-edit],[data-delete]');
      if (!btn) return;
      const { edit, delete: del } = btn.dataset;
      if (edit !== undefined) {
        editing = +edit;
        for (const k of ['label', 'line1', 'area', 'pincode']) af[k].value = rows[editing][k];
        $('#address-title').textContent = 'Edit address';
        $('#address-save').textContent = 'Save changes';
        $('#address-cancel').hidden = false;
        af.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (del !== undefined && confirm('Delete this address?')) {
        rows.splice(+del, 1);
        save('ht-addresses', rows);
        reset();
        draw();
        toast('Address deleted');
      }
    };
    const cancel = $('#address-cancel');
    if (cancel) cancel.onclick = reset;
    const logout = $('#logout');
    if (logout) logout.onclick = () => { toast('Logged out (demo)'); setTimeout(() => (location.href = 'login.html'), 700); };
    onSubmit(pf, (v) => { save('ht-profile', { full_name: v.full_name, phone: v.phone }); toast('Profile saved'); });
    onSubmit(af, (v) => {
      if (editing === null) rows.push(v); else rows[editing] = v;
      save('ht-addresses', rows);
      reset();
      draw();
      toast('Address saved');
    });
    draw();
  },

  chef() {
    const loading = $('#loading');
    if (loading) loading.hidden = true;
    const form = $('#register'), box = $('#status');
    if (!form || !box) return;
    form.hidden = false;
    const area = form.area;
    if (area) area.innerHTML = areaOptions();
    onSubmit(form, () => {
      form.hidden = true;
      box.hidden = false;
      const steps = [
        ['Registration submitted', 'passed', 'We received your details.'],
        ['Document verification', 'pending', 'Our team will review your PAN and FSSAI.'],
        ['Kitchen inspection', 'pending', 'A quick check to keep quality high.'],
        ['Admin approval', 'pending', 'You will be listed once approved.'],
      ];
      box.innerHTML = `
        <div class="narrow">
          <div class="card" style="text-align:center; padding:32px 24px;">
            <div style="font-size:44px; margin-bottom:10px;">🍲</div>
            <span class="section-kicker" style="justify-content:center;">Application status</span>
            <h1 style="margin-bottom:8px;">Your kitchen application</h1>
            <p class="muted">Thanks for applying to cook with HOME TIFFIN. Here is your current progress.</p>
            <div style="margin-top:14px;">${badge('pending')}</div>
          </div>
          <div class="list">${steps.map(([t, s, d]) => `
            <div class="card split">
              <div><b>${esc(t)}</b><p class="muted">${esc(d)}</p></div>
              ${badge(s)}
            </div>`).join('')}</div>
          <a class="btn outline full" href="index.html">Back to home</a>
        </div>`;
      toast('Application submitted (demo)');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  admin() {
    const admin = $('#admin');
    if (admin) admin.hidden = false;
    const chefs = [{ kitchen:'Rani Ki Rasoi', chef:'Rani Saini', area:'Bani Park', status:'pending' },
      ...KITCHENS.map((k) => ({ kitchen: k.name, chef: k.chef, area: k.area, status: 'approved' }))];
    const foods = FOODS.map((f) => ({ ...f, status: 'approved' }));
    const table = (head, rows) => `<div class="table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
    const btn = (label, act, i, style = 'outline') => `<button type="button" class="btn small ${style}" data-act="${act}" data-i="${i}">${label}</button>`;
    const views = {
      overview() {
        const cards = [
          ['Total revenue', inr(220), '💰'],
          ['Total orders', ORDERS.length, '🧾'],
          ['Total customers', CUSTOMERS.length, '👥'],
          ['Total home chefs', chefs.length, '👩‍🍳'],
          ['Active chefs', chefs.filter((c) => c.status === 'approved').length, '✅'],
          ['Pending approvals', chefs.filter((c) => c.status === 'pending').length, '⏳'],
          ['Completed orders', 1, '📦'],
          ['Cancelled orders', 0, '✕'],
        ];
        return `
          <div class="panel-header">
            <div>
              <span class="section-kicker">Dashboard</span>
              <h1>Overview</h1>
              <p>A quick snapshot of your HOME TIFFIN marketplace.</p>
            </div>
          </div>
          <div class="stats">${cards.map(([l, v, icon]) => `
            <div class="card">
              <div class="stat-icon">${icon}</div>
              <span class="stat-label">${esc(l)}</span>
              <span class="stat-value">${typeof v === 'number' ? v : v}</span>
            </div>`).join('')}</div>`;
      },
      chefs() {
        return `
          <div class="panel-header">
            <div>
              <span class="section-kicker">Management</span>
              <h1>Home chefs</h1>
              <p>Review applications and manage active kitchen partners.</p>
            </div>
          </div>
          ${table(['Kitchen', 'Chef', 'Area', 'Status', 'Actions'], chefs.map((c, i) => `
            <tr>
              <td><strong>${esc(c.kitchen)}</strong></td>
              <td>${esc(c.chef)}</td>
              <td>${esc(c.area)}</td>
              <td>${badge(c.status)}</td>
              <td><div class="actions">${
                c.status === 'pending' ? btn('Approve', 'approve', i, 'green') + btn('Reject', 'reject', i, 'red')
                : c.status === 'approved' ? btn('Suspend', 'suspend', i, 'red')
                : btn('Activate', 'approve', i, 'green')
              }</div></td>
            </tr>`).join(''))}`;
      },
      customers() {
        return `
          <div class="panel-header">
            <div>
              <span class="section-kicker">Management</span>
              <h1>Customers</h1>
              <p>View customer accounts and manage access.</p>
            </div>
          </div>
          ${table(['Name', 'Email', 'Status', 'Actions'], CUSTOMERS.map((u, i) => `
            <tr>
              <td><strong>${esc(u.name)}</strong></td>
              <td>${esc(u.email)}</td>
              <td>${badge(u.blocked ? 'Blocked' : 'Active')}</td>
              <td>${btn(u.blocked ? 'Unblock' : 'Block', 'block', i, u.blocked ? 'green' : 'red')}</td>
            </tr>`).join(''))}`;
      },
      food() {
        return `
          <div class="panel-header">
            <div>
              <span class="section-kicker">Management</span>
              <h1>Food listings</h1>
              <p>Review and manage dishes listed on the marketplace.</p>
            </div>
          </div>
          ${table(['Dish', 'Kitchen', 'Price', 'Listing', 'Actions'], foods.map((f, i) => {
            const k = KITCHENS.find((x) => x.id === f.kitchen);
            return `
            <tr>
              <td><strong>${esc(f.name)}</strong></td>
              <td>${esc(k ? k.name : '—')}</td>
              <td>${inr(f.price)}</td>
              <td>${badge(f.status)}</td>
              <td>${f.status === 'approved' ? btn('Reject', 'food-reject', i, 'red') : btn('Approve', 'food-approve', i, 'green')}</td>
            </tr>`;
          }).join(''))}`;
      },
      orders() {
        return `
          <div class="panel-header">
            <div>
              <span class="section-kicker">Management</span>
              <h1>Orders</h1>
              <p>Track recent orders and their status.</p>
            </div>
          </div>
          ${table(['Order ID', 'Customer', 'Home chef', 'Items', 'Amount', 'Payment', 'Status'], ORDERS.map((o) => `
            <tr>
              <td><strong>${esc(o.id)}</strong></td>
              <td>${esc(o.customer)}</td>
              <td>${esc(o.kitchen)}</td>
              <td>${esc(o.items)}</td>
              <td>${inr(o.amount)}</td>
              <td>${badge(o.payment)}</td>
              <td>${badge(o.status)}</td>
            </tr>`).join(''))}`;
      },
    };
    const show = () => {
      const name = location.hash.slice(1) in views ? location.hash.slice(1) : 'overview';
      document.querySelectorAll('.sidebar a').forEach((a) => a.classList.toggle('active', a.hash === '#' + name));
      const panel = $('#panel');
      if (panel) panel.innerHTML = views[name]();
    };
    const panel = $('#panel');
    if (panel) panel.onclick = (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const act = b.dataset.act, i = +b.dataset.i;
      if (act === 'approve') chefs[i].status = 'approved';
      if (act === 'reject') chefs[i].status = 'rejected';
      if (act === 'suspend') chefs[i].status = 'suspended';
      if (act === 'block') CUSTOMERS[i].blocked = !CUSTOMERS[i].blocked;
      if (act === 'food-approve') foods[i].status = 'approved';
      if (act === 'food-reject') foods[i].status = 'rejected';
      show();
      toast('Updated (demo)');
    };
    window.addEventListener('hashchange', show);
    show();
  },
};

const page = document.body.dataset.page;
const nav = $('#nav');
if (nav) {
  const links = [
    ['index.html','Home'],
    ['kitchens.html','Explore'],
    ['chef.html','Cook with us'],
    ['admin.html','Admin'],
    ['profile.html','Profile'],
    ['login.html','Log in']
  ];
  const path = location.pathname.split('/').pop() || 'index.html';
  nav.innerHTML = links.map(([h, t]) => `<a href="${h}" class="${path === h ? 'active' : ''}">${esc(t)}</a>`).join('');
}

if (pages[page]) pages[page]();
