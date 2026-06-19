// Tiny API client + toast + theme helpers shared by every page.

const API = window.APP_CONFIG.API_BASE;

// ---- Auth token ----
const Token = {
  get: () => localStorage.getItem('token'),
  set: (t) => localStorage.setItem('token', t),
  clear: () => { localStorage.removeItem('token'); localStorage.removeItem('user'); },
};
const CurrentUser = {
  get: () => { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; } },
  set: (u) => localStorage.setItem('user', JSON.stringify(u)),
};

// ---- Fetch wrapper ----
async function api(path, { method = 'GET', body, headers = {}, form = false } = {}) {
  const opts = { method, headers: { ...headers } };
  if (Token.get()) opts.headers['Authorization'] = `Bearer ${Token.get()}`;
  if (body && !form) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  } else if (form) {
    opts.body = body;
  }
  const res = await fetch(`${API}${path}`, opts);
  let data = null;
  try { data = await res.json(); } catch { /* no body */ }
  if (!res.ok) {
    const msg = (data && data.message) || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

// ---- Toasts ----
function toast(message, type = 'success') {
  let host = document.querySelector('.toast-host');
  if (!host) { host = document.createElement('div'); host.className = 'toast-host'; document.body.appendChild(host); }
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ---- Theme ----
function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
}
function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
}
initTheme();

// ---- Guards ----
function requireAuth() {
  if (!Token.get()) { window.location.href = '/pages/login.html'; }
}
function logout() {
  Token.clear();
  window.location.href = '/index.html';
}

// ---- Navbar injector ----
function renderNav({ active = '' } = {}) {
  const u = CurrentUser.get();
  const right = u
    ? `<li><a href="/pages/dashboard.html" class="${active==='dashboard'?'active':''}">Dashboard</a></li>
       <li><a href="#" id="logoutLink">Logout</a></li>`
    : `<li><a href="/pages/login.html">Login</a></li>
       <li><a href="/pages/register.html" class="btn btn-primary" style="padding:6px 14px;">Get started</a></li>`;
  const html = `
    <nav class="nav">
      <div class="inner">
        <a class="brand" href="/index.html">CV<span>Forge</span></a>
        <ul>
          <li><a href="/index.html#features">Features</a></li>
          <li><a href="/index.html#templates">Templates</a></li>
          <li><a href="/index.html#faq">FAQ</a></li>
          <li><button class="icon-btn" id="themeBtn" title="Toggle theme">◐</button></li>
          ${right}
        </ul>
      </div>
    </nav>`;
  document.body.insertAdjacentHTML('afterbegin', html);
  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  const lg = document.getElementById('logoutLink');
  if (lg) lg.addEventListener('click', (e) => { e.preventDefault(); logout(); });
}
