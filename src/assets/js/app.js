/* ── STATE ── */
let deskCollapsed = false;
const isMob = () => window.innerWidth <= 900;

/* ── PAGE LOADER ── */
async function loadPage(name) {
  const el = document.getElementById('content');
  if (!el) return;
  const res = await fetch(`pages/${name}.html`);
  el.innerHTML = await res.text();
  if (name === 'records') buildTable();
  fixViewGrid();
}

async function initApp() {
  await loadPage('dashboard');
}

/* ── SIGN IN/OUT ── */
function goToApp() {
  document.getElementById('page-signin').classList.remove('active');
  document.getElementById('page-app').classList.add('active');
  initApp();
}

/* ── INIT CLICK-OUTSIDE ON DOM READY ── */
document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('click', e => {
    if (!document.getElementById('prof-wrap')?.contains(e.target)) closeDD();
    if (!document.getElementById('notif-wrap')?.contains(e.target)) closeNotif();
  });
});

function signOut() {
  document.getElementById('page-app').classList.remove('active');
  document.getElementById('page-signin').classList.add('active');
  closeDD();
  closeNotif();
}

/* ── THEME ── */
function toggleTheme() {
  const h = document.documentElement;
  h.setAttribute('data-theme', h.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
}

/* ── SIDEBAR DESKTOP ── */
function toggleDesktop() {
  if (isMob()) return;
  deskCollapsed = !deskCollapsed;
  document.getElementById('sidebar').classList.toggle('collapsed', deskCollapsed);
  document.getElementById('main').classList.toggle('sb-collapsed', deskCollapsed);
}

/* ── SIDEBAR MOBILE ── */
function openMob() {
  document.getElementById('sidebar').classList.add('mob-open');
  document.getElementById('sidebar-overlay').classList.add('visible');
}
function closeMob() {
  document.getElementById('sidebar').classList.remove('mob-open');
  document.getElementById('sidebar-overlay').classList.remove('visible');
}
function handleSbBtn() {
  if (isMob()) {
    document.getElementById('sidebar').classList.contains('mob-open') ? closeMob() : openMob();
  } else {
    toggleDesktop();
  }
}

window.addEventListener('resize', () => {
  if (!isMob()) {
    document.getElementById('sidebar')?.classList.remove('mob-open');
    document.getElementById('sidebar-overlay')?.classList.remove('visible');
    document.getElementById('sidebar')?.classList.toggle('collapsed', deskCollapsed);
    document.getElementById('main')?.classList.toggle('sb-collapsed', deskCollapsed);
  } else {
    document.getElementById('sidebar')?.classList.remove('collapsed');
    document.getElementById('main')?.classList.remove('sb-collapsed');
  }
  fixViewGrid();
});

/* ── NAVIGATION ── */
const titles = {
  dashboard: 'Dashboard',
  records: 'Records List',
  'user-profile': 'User Profile',
  'view-record': 'View Record',
  'edit-record': 'Edit Record',
  'new-record': 'New Record Form',
  settings: 'Settings',
};

async function navigate(page, el) {
  await loadPage(page);
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  if (el) {
    el.classList.add('active');
  } else {
    document.querySelectorAll('.nav-item').forEach(i => {
      const oc = i.getAttribute('onclick') || '';
      if (oc.includes(`'${page}'`)) i.classList.add('active');
    });
  }
  const titleEl = document.getElementById('page-title-text');
  if (titleEl) titleEl.textContent = titles[page] || page;
  if (isMob()) closeMob();
  window.scrollTo(0, 0);
}



/* ── PROFILE DROPDOWN ── */
function toggleDD() {
  const d = document.getElementById('dd-menu');
  const c = document.getElementById('prof-chev');
  const o = d.classList.toggle('open');
  if (c) c.style.transform = o ? 'rotate(180deg)' : '';
  if (o) closeNotif();
}
function closeDD() {
  const d = document.getElementById('dd-menu');
  const c = document.getElementById('prof-chev');
  if (d) d.classList.remove('open');
  if (c) c.style.transform = '';
}

/* ── NOTIFICATIONS ── */
function toggleNotif() {
  const p = document.getElementById('notif-panel');
  const o = p.classList.toggle('open');
  if (o) closeDD();
}
function closeNotif() {
  document.getElementById('notif-panel')?.classList.remove('open');
}
function markAllRead() {
  document.querySelectorAll('.np-unread').forEach(d => d.remove());
  const dot = document.getElementById('notif-dot');
  if (dot) dot.style.display = 'none';
}

/* ── MOBILE SEARCH ── */
function toggleMobSearch() {
  const b = document.getElementById('mob-search-bar');
  b.classList.toggle('open');
  if (b.classList.contains('open')) b.querySelector('input').focus();
}

/* ── CHAT ── */
function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg(); }
}
function sendMsg() {
  const b = document.getElementById('chat-input-box');
  const t = b.value.trim();
  if (!t) return;
  const m = document.getElementById('chat-messages');
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const d = document.createElement('div');
  d.className = 'msg me';
  d.innerHTML = `<div class="msg-av">A</div><div style="align-items:flex-end;display:flex;flex-direction:column;"><div style="font-size:11px;color:var(--muted);margin-bottom:3px;">You · ${time}</div><div class="msg-bub">${t.replace(/</g, '&lt;')}</div></div>`;
  m.appendChild(d);
  b.value = '';
  m.scrollTop = m.scrollHeight;
}

/* ── TABLE ── */
const recs = [
  { id: '#4821', name: 'Customer Contract', client: 'Acme Corp', owner: 'Alex M.', date: 'Mar 10', status: 'active' },
  { id: '#INV-0093', name: 'Invoice', client: 'Wayne Ent.', owner: 'Sara K.', date: 'Mar 8', status: 'pending' },
  { id: '#ST-209', name: 'Support Ticket', client: 'Stark Ind.', owner: 'Jake D.', date: 'Mar 7', status: 'pending' },
  { id: '#U-5512', name: 'User Onboarding', client: 'Oscorp', owner: 'Priya N.', date: 'Mar 5', status: 'active' },
  { id: '#R-881', name: 'Server Report', client: 'Internal', owner: 'Alex M.', date: 'Mar 3', status: 'inactive' },
  { id: '#LD-017', name: 'Legal Document', client: 'LexCorp', owner: 'Sara K.', date: 'Feb 28', status: 'active' },
  { id: '#4720', name: 'Customer Contract', client: 'Umbrella Co.', owner: 'Jake D.', date: 'Feb 25', status: 'active' },
  { id: '#INV-0088', name: 'Invoice', client: 'Initech', owner: 'Priya N.', date: 'Feb 20', status: 'inactive' },
  { id: '#ST-195', name: 'Support Ticket', client: 'Hooli', owner: 'Alex M.', date: 'Feb 18', status: 'pending' },
  { id: '#U-5490', name: 'User Onboarding', client: 'Pied Piper', owner: 'Sara K.', date: 'Feb 15', status: 'active' },
];
const sm = { active: 'sp-active', pending: 'sp-pending', inactive: 'sp-inactive' };
const sl = { active: 'Active', pending: 'Pending', inactive: 'Archived' };
const ini = s => s.split(' ').map(w => w[0]).join('').toUpperCase();

function buildTable() {
  const tbody = document.getElementById('records-tbody');
  if (!tbody) return;
  tbody.innerHTML = recs.map(r => `
    <tr onclick="navigate('view-record',null)">
      <td style="color:var(--muted);font-size:12px;font-weight:600;">${r.id}</td>
      <td><div style="font-weight:600;">${r.name}</div><div style="font-size:11px;color:var(--muted);">${r.client}</div></td>
      <td style="color:var(--muted);font-size:13px;">${r.name}</td>
      <td><div style="display:flex;align-items:center;gap:7px;"><div class="t-av">${ini(r.owner)}</div>${r.owner}</div></td>
      <td style="color:var(--muted);font-size:12px;">${r.date}</td>
      <td><span class="sp ${sm[r.status]}">${sl[r.status]}</span></td>
      <td><div style="display:flex;gap:5px;">
        <button class="btn-ol" style="padding:4px 9px;font-size:12px;" onclick="event.stopPropagation();navigate('view-record',null)">View</button>
        <button class="btn-ol" style="padding:4px 9px;font-size:12px;" onclick="event.stopPropagation();navigate('edit-record',null)">Edit</button>
      </div></td>
    </tr>`).join('');
}

/* ── SETTINGS TABS ── */
function switchSettings(tab, el) {
  document.querySelectorAll('.settings-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.settings-nav-item').forEach(i => i.classList.remove('active'));
  const panel = document.getElementById('sp-' + tab);
  if (panel) panel.classList.add('active');
  if (el) el.classList.add('active');
}

/* ── VIEW GRID RESPONSIVE ── */
function fixViewGrid() {
  const v = document.getElementById('view-grid');
  if (v) v.style.gridTemplateColumns = window.innerWidth <= 768 ? '1fr' : '2fr 1fr';
}
