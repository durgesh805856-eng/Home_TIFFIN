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

let timer;
function toast(msg, ok = true) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast show ' + (ok ? 'ok' : 'bad');
  clearTimeout(timer);
  timer = setTimeout(() => (t.className = 'toast'), 3500);
}
function onSubmit(form, fn) {
  form.addEventListener('submit', (e) => { e.preventDefault(); fn(Object.fromEntries(new FormData(form))); });
}

// Approximate distance (km) from each area to show on the cards
const AREAS = {
  'Malviya Nagar':[26.8549,75.8243], 'Raja Park':[26.8993,75.8284], 'Vaishali Nagar':[26.9115,75.743],
  'Mansarovar':[26.8535,75.765], 'C-Scheme':[26.9124,75.801], 'Jagatpura':[26.8246,75.8643],
};
const areaOptions = () => Object.keys(AREAS).map((a) => `<option>${a}</option>`).join('');
const myArea = () => { const a = load('ht-area', 'C-Scheme'); return AREAS[a] ? a : 'C-Scheme'; };
function km(area) {
  const a = AREAS[myArea()], b = AREAS[area];
  return Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 99);
}

const kitchenCard = (k) => `
  <a class="tile" href="kitchen.html?id=${k.id}">
    <div class="photo">🏠</div>
    <div class="body">
      <h3>${esc(k.name)} ${badge(k.open ? 'Open' : 'Closed')}</h3>
      <small>by ${esc(k.chef)} · ★ ${k.rating}</small>
      <small>${esc(k.cuisines.join(' · '))}</small>
      <div class="meta"><span>📍 ${km(k.area).toFixed(1)} km</span><span>🕒 ${k.mins} min</span><span>${inr(k.min)}–${inr(k.max)}</span></div>
    </div>
  </a>`;
const foodCard = (f) => `
  <a class="tile" href="food.html?id=${f.id}">
    <div class="photo">${emojiOf(f.category)}</div>
    <div class="body">
      <h3><i class="veg ${f.veg ? '' : 'non'}"></i>${esc(f.name)}</h3>
      <small>${esc(KITCHENS.find((k) => k.id === f.kitchen).name)}</small>
      <span class="price">${inr(f.price)}</span>
    </div>
  </a>`;

const pages = {
  home() {
    const draw = () => {
      $('#nearby').innerHTML = [...KITCHENS].sort((a, b) => km(a.area) - km(b.area)).slice(0, 3).map(kitchenCard).join('');
      $('#best').innerHTML = [...KITCHENS].sort((a, b) => b.rating - a.rating).slice(0, 3).map(kitchenCard).join('');
    };
    $('#categories').innerHTML = CATEGORIES.map(([n, e]) => `<a class="category" href="kitchens.html?category=${encodeURIComponent(n)}"><span>${e}</span>${n}</a>`).join('');
    $('#specials').innerHTML = FOODS.filter((f) => f.special).map(foodCard).join('');
    $('#popular').innerHTML = FOODS.slice(0, 8).map(foodCard).join('');
    $('#recommended').innerHTML = FOODS.filter((f) => f.veg && f.price <= 150).slice(0, 4).map(foodCard).join('');
    const sel = $('#area');
    sel.innerHTML = areaOptions();
    sel.value = myArea();
    sel.onchange = () => { save('ht-area', sel.value); draw(); };
    $('#locate').remove();
    draw();
  },

  kitchens() {
    const cat = params.get('category') || '';
    if (cat) { $('#heading').textContent = cat; $('#clear').hidden = false; }
    const input = $('#search');
    input.value = params.get('q') || '';
    const draw = () => {
      const s = input.value.trim().toLowerCase();
      const list = KITCHENS.filter((k) => {
        const menu = FOODS.filter((f) => f.kitchen === k.id);
        return (!cat || k.cuisines.includes(cat) || menu.some((f) => f.category === cat)) &&
          (!s || [k.name, k.chef, k.area, ...k.cuisines, ...menu.map((f) => f.name)].join(' ').toLowerCase().includes(s));
      });
      $('#list').innerHTML = list.length ? list.map(kitchenCard).join('') : empty('No kitchens match. Try another dish or area.');
    };
    input.oninput = draw;
    draw();
  },

  kitchen() {
    const k = KITCHENS.find((x) => x.id === params.get('id'));
    if (!k) { $('#kitchen').innerHTML = empty('Kitchen not found'); return; }
    $('#kitchen').innerHTML = `
      <div class="card detail">
        <div class="photo big">🏠</div>
        <div class="body">
          <h1>${esc(k.name)} ${badge(k.open ? 'Open' : 'Closed')}</h1>
          <p>by ${esc(k.chef)}, ${esc(k.area)}</p>
          <p>${esc(k.about)}</p>
          <p>★ ${k.rating} (${k.ratings} ratings) · Delivers in about ${k.mins} min</p>
        </div>
      </div>
      <h2>Menu</h2>
      <div class="grid foods">${FOODS.filter((f) => f.kitchen === k.id).map(foodCard).join('')}</div>
      <h2>Reviews</h2>
      <div class="list">${REVIEWS.map((r) => `<div class="card"><b>${esc(r.name)}</b> ${'★'.repeat(r.stars)}<p>${esc(r.text)}</p></div>`).join('')}</div>`;
  },

  food() {
    const f = FOODS.find((x) => x.id === params.get('id'));
    if (!f) { $('#food').innerHTML = empty('Dish not found'); return; }
    let qty = 1;
    $('#food').innerHTML = `
      <div class="card detail dish">
        <div class="photo big">${emojiOf(f.category)}</div>
        <div class="body">
          <h1><i class="veg ${f.veg ? '' : 'non'}"></i>${esc(f.name)}</h1>
          <a href="kitchen.html?id=${f.kitchen}">${esc(KITCHENS.find((k) => k.id === f.kitchen).name)}</a>
          <p>${esc(f.about)}</p>
          <div class="qty"><span class="price" id="total"></span>
            <div>
              <button class="btn outline small" id="minus" aria-label="Decrease quantity">−</button>
              <b id="qty"></b>
              <button class="btn outline small" id="plus" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button class="btn full" id="add">Add to cart</button>
        </div>
      </div>`;
    const draw = () => {
      $('#qty').textContent = qty; $('#total').textContent = inr(f.price * qty);
      $('#minus').disabled = qty <= 1; $('#plus').disabled = qty >= 50;
    };
    $('#minus').onclick = () => { qty--; draw(); };
    $('#plus').onclick = () => { qty++; draw(); };
    $('#add').onclick = () => toast(`${qty} × ${f.name} added (demo)`);
    draw();
  },

  login() {
    $('#otp').remove();
    onSubmit($('#form'), () => { toast('Logged in (demo)'); setTimeout(() => (location.href = 'index.html'), 900); });
  },
  signup() {
    onSubmit($('#form'), () => { toast('Account created (demo)'); setTimeout(() => (location.href = 'login.html'), 900); });
  },
  forgot() {
    onSubmit($('#form'), () => toast('Reset link sent (demo)'));
  },
  reset() {
    $('#form').hidden = false;
    onSubmit($('#form'), () => toast('Password updated (demo)'));
  },

  profile() {
    $('#content').hidden = false;
    const pf = $('#profile-form'), af = $('#address-form');
    const p = load('ht-profile', { full_name: 'Demo User', phone: '9876543210' });
    pf.email.value = 'demo@example.com'; pf.full_name.value = p.full_name; pf.phone.value = p.phone;
    af.area.innerHTML = areaOptions();
    let rows = load('ht-addresses', []), editing = null;
    const reset = () => {
      editing = null; af.reset();
      $('#address-title').textContent = 'Add an address'; $('#address-save').textContent = 'Add address'; $('#address-cancel').hidden = true;
    };
    const draw = () => {
      $('#addresses').innerHTML = rows.length ? `<div class="list">${rows.map((a, i) => `
        <div class="card split"><div><b>${esc(a.label)}</b><p>${esc(a.line1)}, ${esc(a.area)}, Jaipur ${esc(a.pincode)}</p></div>
          <button class="btn outline small" data-edit="${i}">Edit</button>
          <button class="btn outline small" data-delete="${i}">Delete</button></div>`).join('')}</div>` : empty('No saved addresses');
    };
    $('#addresses').onclick = (e) => {
      const { edit, delete: del } = e.target.dataset;
      if (edit !== undefined) {
        editing = +edit;
        for (const k of ['label', 'line1', 'area', 'pincode']) af[k].value = rows[editing][k];
        $('#address-title').textContent = 'Edit address'; $('#address-save').textContent = 'Save changes'; $('#address-cancel').hidden = false;
      }
      if (del !== undefined && confirm('Delete this address?')) {
        rows.splice(+del, 1); save('ht-addresses', rows); reset(); draw(); toast('Address deleted');
      }
    };
    $('#address-cancel').onclick = reset;
    $('#logout').onclick = () => (location.href = 'login.html');
    onSubmit(pf, (v) => { save('ht-profile', { full_name: v.full_name, phone: v.phone }); toast('Profile saved'); });
    onSubmit(af, (v) => {
      if (editing === null) rows.push(v); else rows[editing] = v;
      save('ht-addresses', rows); reset(); draw(); toast('Address saved');
    });
    draw();
  },

  chef() {
    $('#loading').hidden = true;
    const form = $('#register'), box = $('#status');
    form.hidden = false;
    form.area.innerHTML = areaOptions();
    onSubmit(form, () => {
      form.hidden = true; box.hidden = false;
      const steps = [['Registration submitted','passed'],['Document verification','pending'],['Kitchen inspection','pending'],['Admin approval','pending']];
      box.innerHTML = `<div class="narrow"><h1>Your kitchen application ${badge('pending')}</h1>
        <div class="list">${steps.map(([t, s]) => `<div class="card split"><b>${t}</b>${badge(s)}</div>`).join('')}</div></div>`;
      toast('Application submitted (demo)');
    });
  },

  admin() {
    $('#admin').hidden = false;
    const chefs = [{ kitchen:'Rani Ki Rasoi', chef:'Rani Saini', area:'Bani Park', status:'pending' },
      ...KITCHENS.map((k) => ({ kitchen: k.name, chef: k.chef, area: k.area, status: 'approved' }))];
    const foods = FOODS.map((f) => ({ ...f, status: 'approved' }));
    const table = (head, rows) => `<div class="table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
    const btn = (label, act, i, style = 'outline') => `<button class="btn small ${style}" data-act="${act}" data-i="${i}">${label}</button>`;
    const views = {
      overview() {
        const cards = [['Total revenue', inr(220)], ['Total orders', ORDERS.length], ['Total customers', CUSTOMERS.length], ['Total home chefs', chefs.length],
          ['Active chefs', chefs.filter((c) => c.status === 'approved').length], ['Pending approvals', chefs.filter((c) => c.status === 'pending').length], ['Completed orders', 1], ['Cancelled orders', 0]];
        return `<h1>Overview</h1><div class="stats">${cards.map(([l, v]) => `<div class="card"><small>${l}</small><b>${v}</b></div>`).join('')}</div>`;
      },
      chefs: () => `<h1>Home chefs</h1>` + table(['Kitchen', 'Chef', 'Area', 'Status', 'Actions'], chefs.map((c, i) => `
        <tr><td>${esc(c.kitchen)}</td><td>${esc(c.chef)}</td><td>${esc(c.area)}</td><td>${badge(c.status)}</td><td><div class="actions">${
          c.status === 'pending' ? btn('Approve', 'approve', i, 'green') + btn('Reject', 'reject', i, 'red')
          : c.status === 'approved' ? btn('Suspend', 'suspend', i, 'red') : btn('Activate', 'approve', i, 'green')}</div></td></tr>`)),
      customers: () => `<h1>Customers</h1>` + table(['Name', 'Email', 'Status', 'Actions'], CUSTOMERS.map((u, i) => `
        <tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${badge(u.blocked ? 'Blocked' : 'Active')}</td><td>${btn(u.blocked ? 'Unblock' : 'Block', 'block', i, u.blocked ? 'green' : 'red')}</td></tr>`)),
      food: () => `<h1>Food listings</h1>` + table(['Dish', 'Price', 'Listing', 'Actions'], foods.map((f, i) => `
        <tr><td>${esc(f.name)}</td><td>${inr(f.price)}</td><td>${badge(f.status)}</td><td>${f.status === 'approved' ? btn('Reject', 'food-reject', i) : btn('Approve', 'food-approve', i, 'green')}</td></tr>`)),
      orders: () => `<h1>Orders</h1>` + table(['Order ID', 'Customer', 'Home chef', 'Items', 'Amount', 'Payment', 'Status'], ORDERS.map((o) => `
        <tr><td>${o.id}</td><td>${esc(o.customer)}</td><td>${esc(o.kitchen)}</td><td>${esc(o.items)}</td><td>${inr(o.amount)}</td><td>${badge(o.payment)}</td><td>${badge(o.status)}</td></tr>`)),
    };
    const show = () => {
      const name = location.hash.slice(1) in views ? location.hash.slice(1) : 'overview';
      document.querySelectorAll('.sidebar a').forEach((a) => a.classList.toggle('active', a.hash === '#' + name));
      $('#panel').innerHTML = views[name]();
    };
    $('#panel').onclick = (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const act = b.dataset.act, i = +b.dataset.i;
      if (act === 'approve') chefs[i].status = 'approved';
      if (act === 'reject') chefs[i].status = 'rejected';
      if (act === 'suspend') chefs[i].status = 'suspended';
      if (act === 'block') CUSTOMERS[i].blocked = !CUSTOMERS[i].blocked;
      if (act === 'food-approve') foods[i].status = 'approved';
      if (act === 'food-reject') foods[i].status = 'rejected';
      show(); toast('Updated (demo)');
    };
    window.addEventListener('hashchange', show);
    show();
  },
};

const page = document.body.dataset.page;
$('#nav').innerHTML = [['index.html','Home'],['kitchens.html','Explore'],['chef.html','Cook with us'],['admin.html','Admin'],['profile.html','Profile'],['login.html','Log in']]
  .map(([h, t]) => `<a href="${h}" class="${location.pathname.endsWith(h) ? 'active' : ''}">${t}</a>`).join('');
pages[page]();
