const THEMES = [
  { id: 'ice', name: 'Ice Void', c1: '#00f0ff', c2: '#7c3aed', c3: '#ff2e88' },
  { id: 'crimson', name: 'Bloodline', c1: '#ff3b5c', c2: '#9b111e', c3: '#ffb703' },
  { id: 'emerald', name: 'Matrix Zero', c1: '#00ffaa', c2: '#0077b6', c3: '#80ed99' },
  { id: 'gold', name: 'Solar Gold', c1: '#ffd166', c2: '#f77f00', c3: '#ef476f' },
  { id: 'phantom', name: 'Phantom', c1: '#c084fc', c2: '#4f46e5', c3: '#38bdf8' },
  { id: 'chrome', name: 'Liquid Chrome', c1: '#e2e8f0', c2: '#475569', c3: '#38bdf8' },
  { id: 'inferno', name: 'Inferno', c1: '#ff6b00', c2: '#e11d48', c3: '#facc15' },
  { id: 'sakura', name: 'Sakura Frost', c1: '#ff75c3', c2: '#9333ea', c3: '#7dd3fc' },
  { id: 'ocean', name: 'Abyss Blue', c1: '#38bdf8', c2: '#1d4ed8', c3: '#2dd4bf' },
  { id: 'toxic', name: 'Acid Neon', c1: '#a3e635', c2: '#16a34a', c3: '#06b6d4' },
  { id: 'synth', name: 'Synthwave', c1: '#f472b6', c2: '#6366f1', c3: '#22d3ee' },
  { id: 'obsidian', name: 'Ghost White', c1: '#ffffff', c2: '#64748b', c3: '#94a3b8' },
];

function makeIconUri(svgInner, c1, c2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="#070b18"/><rect x="2" y="2" width="60" height="60" rx="16" fill="none" stroke="url(#g)" stroke-width="3.2"/>${svgInner}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const ICONS = [
  { id: 'hex', name: 'Hex Zero', path: `<polygon points="32,10 52,21 52,43 32,54 12,43 12,21" fill="none" stroke="url(#g)" stroke-width="3"/><path d="M23 24h18L23 40h18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },
  { id: 'shield', name: 'Aegis', path: `<path d="M32 11L15 18v15c0 11 7 18 17 21 10-3 17-10 17-21V18L32 11z" fill="none" stroke="url(#g)" stroke-width="3.2"/><path d="M25 32l5 5 10-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },
  { id: 'bolt', name: 'Volt Core', path: `<polygon points="36,10 16,35 30,35 28,54 48,29 34,29" fill="url(#g)"/>` },
  { id: 'orbit', name: 'Orbital', path: `<circle cx="32" cy="32" r="9" fill="#fff"/><ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-30 32 32)" fill="none" stroke="url(#g)" stroke-width="3.2"/>` },
  { id: 'crown', name: 'Apex Crown', path: `<path d="M13 44l4-20 10 9 5-15 5 15 10-9 4 20H13z" fill="none" stroke="url(#g)" stroke-width="3.2" stroke-linejoin="round"/><line x1="15" y1="49" x2="49" y2="49" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>` },
  { id: 'prism', name: 'Prism', path: `<polygon points="32,12 51,48 13,48" fill="none" stroke="url(#g)" stroke-width="3.2"/><polygon points="32,24 41,42 23,42" fill="#fff"/>` },
  { id: 'wave', name: 'Audio FX', path: `<rect x="14" y="27" width="5" height="10" rx="2.5" fill="#fff"/><rect x="23" y="18" width="5" height="28" rx="2.5" fill="url(#g)"/><rect x="32" y="23" width="5" height="18" rx="2.5" fill="#fff"/><rect x="41" y="14" width="5" height="36" rx="2.5" fill="url(#g)"/>` },
  { id: 'diamond', name: 'Crystal', path: `<polygon points="32,10 52,32 32,54 12,32" fill="none" stroke="url(#g)" stroke-width="3.2"/><polygon points="32,20 42,32 32,44 22,32" fill="#fff"/>` },
  { id: 'lock', name: 'Vault Key', path: `<rect x="17" y="28" width="30" height="23" rx="6" fill="none" stroke="url(#g)" stroke-width="3.2"/><path d="M23 28v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#fff" stroke-width="3.5"/>` },
  { id: 'star', name: 'Nova Star', path: `<polygon points="32,10 38,26 54,32 38,38 32,54 26,38 10,32 26,26" fill="url(#g)"/><circle cx="32" cy="32" r="5" fill="#fff"/>` },
];

const COMMANDS = [
  // Security
  { name: '/automod', alias: '.automod', cat: 'security', desc: '100+ native Discord AutoMod sync, spam, link, raid & badge dashboard.' },
  { name: '/antinuke', alias: '.antinuke', cat: 'security', desc: 'Instant Anti-Nuke guard with quarantine & owner alerts.' },
  { name: '/heavyalart', alias: '.heavyalart', cat: 'security', desc: '3× lock protection + 0.1s deep grabber image scanner & ON/OFF buttons.' },
  { name: '/auditlog', alias: '.auditlog', cat: 'security', desc: 'Blocks noisy bot VC status spam so critical logs stay clean.' },
  { name: '/key', alias: '.key', cat: 'security', desc: 'Bot-Owner-only KeyAuth key generator with server dropdown & log channels.' },
  { name: '/dashaccess', alias: '.dashaccess', cat: 'security', desc: 'Manage Web Dashboard credentials, sessions & IP blocks.' },
  { name: '/botaccess', alias: '.botaccess', cat: 'security', desc: 'Optional role-lock gating for bot command access.' },
  // Music & VC
  { name: '/play', alias: '.play', cat: 'music', desc: 'Krypton-speed anti-stutter Lavalink playback with SoundCloud fallback.' },
  { name: '/pause / /resume', alias: '.pause', cat: 'music', desc: 'Instant signal-cut SFX pause & clean filter resume.' },
  { name: '/skip / /stop', alias: '.skip', cat: 'music', desc: 'Zero-delay track skip and clean stop controls.' },
  { name: '/queue / /repeat', alias: '.queue', cat: 'music', desc: 'View queue and toggle off/track/queue repeat modes.' },
  { name: '/volume', alias: '.volume', cat: 'music', desc: 'Manual 0–200% volume control (works with 400% auto-boost).' },
  { name: '/vcquiet', alias: '.vcquiet', cat: 'music', desc: 'VC Audio Focus — boosts music up to 400% over rival bots & noise.' },
  { name: '/effect', alias: '.effect', cat: 'music', desc: '15 studio audio effects: Bassboost, 8D, Nightcore, Vaporwave & EQ.' },
  { name: '/247', alias: '.247', cat: 'music', desc: 'Keeps the bot locked in VC 24/7 with auto-reconnect.' },
  { name: '/contro', alias: '.contro', cat: 'music', desc: 'Synchronized multi-bot Ogg/Opus VC audio across Main + VC1–VC3.' },
  { name: '/vctime / /vctop', alias: '.vctime', cat: 'music', desc: 'Live voice time tracker & server VC leaderboard.' },
  { name: '/vcrestore', alias: '.vcrestore', cat: 'music', desc: 'Restores VC timing records from backup safely.' },
  // Setup
  { name: '/ticket', alias: '.ticket', cat: 'setup', desc: 'Private ticket panel (9 categories) + /ticket removepanel.' },
  { name: '/welcome', alias: '.welcome', cat: 'setup', desc: 'Animated VIP Crystal welcome cards with wave buttons.' },
  { name: '/rules', alias: '.rules', cat: 'setup', desc: 'Persistent 24/7 Rules panel keeper.' },
  { name: '/name', alias: '.name', cat: 'setup', desc: 'Set custom per-server bot nickname without affecting other servers.' },
  { name: '/avator / /banar', alias: '.avator', cat: 'setup', desc: 'Equip custom per-server bot avatar & banner with reset.' },
  { name: '/font', alias: '.font', cat: 'setup', desc: 'Switch default server font style (Small Caps, Normal, etc.).' },
  { name: '/ownerchannel', alias: '.ownerchannel', cat: 'setup', desc: 'Configure private Server Owner / Bot Owner live dashboard channel.' },
  { name: '/vclog', alias: '.vclog', cat: 'setup', desc: 'Admin-only live VC join/leave telemetry log channel.' },
  { name: '/customcmd', alias: '.customcmd', cat: 'setup', desc: 'Create dynamic custom slash & dot commands per server.' },
  // Moderation
  { name: '/ban / /kick', alias: '.ban', cat: 'mod', desc: 'Crystal moderation cards with instant enforcement & audit logs.' },
  { name: '/timeout', alias: '.timeout', cat: 'mod', desc: 'Timeout disruptive members quickly with reason logging.' },
  { name: '/lock / /unlock', alias: '.lock', cat: 'mod', desc: 'Exclusive Owner-only channel lock & instant unlock.' },
  { name: '/clean / /clear', alias: '.clean', cat: 'mod', desc: 'Bulk message purging with smart filter buttons.' },
  // AI & Utility
  { name: '/ask', alias: '@Bot', cat: 'utility', desc: 'Built-in Gemini AI assistant with smart response splitting.' },
  { name: '/mention', alias: '.mention', cat: 'utility', desc: 'Crystal Priority Summon with Stop, Ping +5 & Clean Pings.' },
  { name: '/help', alias: '.help', cat: 'utility', desc: 'Interactive Crystal Help Command Center with category switcher.' },
  { name: '/ping', alias: '.ping', cat: 'utility', desc: 'Warm REST Edge latency & WebSocket status card.' },
  { name: '/serverinfo / /userinfo', alias: '.serverinfo', cat: 'utility', desc: 'Crystal profile & server telemetry cards.' },
  { name: '/anc', alias: '.anc', cat: 'utility', desc: 'Spaced announcement cards with animated GIF emojis.' },
  { name: '/poll / /trivia / /8ball', alias: '.poll', cat: 'utility', desc: 'Fun community engagement tools & interactive polls.' },
];

const PREF_KEY = 'zerodev_prefs_v3';
let prefs = { themeId: 'ice', iconId: 'hex', zgSpeed: 1, starsOn: true };
try {
  prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF_KEY) || '{}') };
} catch {}

function savePrefs() {
  try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch {}
}

function applyAppearance() {
  const th = THEMES.find((t) => t.id === prefs.themeId) || THEMES[0];
  const ic = ICONS.find((i) => i.id === prefs.iconId) || ICONS[0];
  const root = document.documentElement;
  root.style.setProperty('--c1', th.c1);
  root.style.setProperty('--c2', th.c2);
  root.style.setProperty('--c3', th.c3);
  root.style.setProperty('--zg-mult', String(prefs.zgSpeed || 1));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', th.c1);

  const uri = makeIconUri(ic.path, th.c1, th.c3);
  const fav = document.getElementById('site-favicon');
  if (fav) fav.href = uri;
  for (const id of ['intro-icon-slot', 'brand-icon-slot', 'hero-icon-slot']) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = `<img src="${uri}" alt="ZeroDev Icon" />`;
  }
  const spVal = document.getElementById('zg-speed-val');
  const spSlider = document.getElementById('zg-speed-slider');
  if (spVal) spVal.textContent = `${Number(prefs.zgSpeed || 1).toFixed(1)}×`;
  if (spSlider) spSlider.value = String(prefs.zgSpeed || 1);
  const stTog = document.getElementById('star-toggle');
  if (stTog) stTog.checked = prefs.starsOn !== false;
  const cv = document.getElementById('void-canvas');
  if (cv) cv.style.opacity = prefs.starsOn !== false ? '1' : '0';

  document.querySelectorAll('.st-chip[data-tid]').forEach((b) => b.classList.toggle('active', b.dataset.tid === th.id));
  document.querySelectorAll('.st-chip[data-iid]').forEach((b) => b.classList.toggle('active', b.dataset.iid === ic.id));
}

function buildStudio() {
  const tg = document.getElementById('theme-grid');
  const ig = document.getElementById('icon-grid');
  if (tg) {
    tg.innerHTML = THEMES.map(
      (t) => `<button type="button" class="st-chip" data-tid="${t.id}"><span class="st-swatch" style="background:linear-gradient(135deg,${t.c1},${t.c3})"></span>${t.name}</button>`
    ).join('');
    tg.querySelectorAll('.st-chip').forEach((b) => {
      b.addEventListener('click', () => { prefs.themeId = b.dataset.tid; savePrefs(); applyAppearance(); buildStudio(); });
    });
  }
  if (ig) {
    const th = THEMES.find((t) => t.id === prefs.themeId) || THEMES[0];
    ig.innerHTML = ICONS.map(
      (i) => `<button type="button" class="st-chip" data-iid="${i.id}"><img src="${makeIconUri(i.path, th.c1, th.c3)}" alt="" />${i.name}</button>`
    ).join('');
    ig.querySelectorAll('.st-chip').forEach((b) => {
      b.addEventListener('click', () => { prefs.iconId = b.dataset.iid; savePrefs(); applyAppearance(); });
    });
  }
}

document.getElementById('zg-speed-slider')?.addEventListener('input', (e) => {
  prefs.zgSpeed = Number(e.target.value) || 1;
  savePrefs();
  applyAppearance();
});
document.getElementById('star-toggle')?.addEventListener('change', (e) => {
  prefs.starsOn = Boolean(e.target.checked);
  savePrefs();
  applyAppearance();
});

window.toggleStudio = (force) => {
  const d = document.getElementById('studio-drawer');
  const b = document.getElementById('studio-backdrop');
  const show = typeof force === 'boolean' ? force : d.classList.contains('hidden');
  d.classList.toggle('hidden', !show);
  b.classList.toggle('hidden', !show);
};
window.resetStudio = () => {
  prefs = { themeId: 'ice', iconId: 'hex', zgSpeed: 1, starsOn: true };
  savePrefs();
  applyAppearance();
  buildStudio();
};

// ---- 10-Second Open Intro (NO Password!) ----
const INTRO_MS = 10_000;
const INTRO_PHASES = [
  { p: 'IGNITING ORBITAL CORE', s: 'Booting zero-gravity liquid chrome interface...' },
  { p: 'LOADING 100+ AUTOMOD SHIELDS', s: 'Synchronizing 0.1s grabber & 3× Anti-Nuke matrix...' },
  { p: 'CALIBRATING 400% AUDIO DECK', s: 'Locking anti-stutter Lavalink node telemetry...' },
  { p: 'WELCOME TO ZERODEVELOPMENT', s: 'Open access active — no password required.' },
];
let introRaf = null;
let introOn = false;

window.skipZeroIntro = () => {
  const el = document.getElementById('zero-intro');
  if (introRaf) cancelAnimationFrame(introRaf);
  introRaf = null;
  introOn = false;
  if (!el) return;
  el.classList.add('is-leaving');
  setTimeout(() => { el.classList.add('hidden'); el.classList.remove('is-leaving'); }, 620);
};

function startZeroIntro() {
  const el = document.getElementById('zero-intro');
  if (!el || introOn) return;
  introOn = true;
  el.classList.remove('hidden', 'is-leaving');
  const fill = document.getElementById('intro-bar-fill');
  const cd = document.getElementById('intro-countdown');
  const ph = document.getElementById('intro-phase');
  const sub = document.getElementById('intro-sub');
  const steps = el.querySelectorAll('.intro-steps span');
  const t0 = performance.now();
  let last = -1;

  const tick = (now) => {
    if (!introOn) return;
    const elapsed = Math.min(INTRO_MS, now - t0);
    if (fill) fill.style.width = `${((elapsed / INTRO_MS) * 100).toFixed(2)}%`;
    if (cd) cd.textContent = `${Math.max(0, Math.ceil((INTRO_MS - elapsed) / 1000))}s`;
    const idx = Math.min(3, Math.floor((elapsed / INTRO_MS) * 4));
    if (idx !== last) {
      last = idx;
      if (ph) ph.textContent = INTRO_PHASES[idx].p;
      if (sub) sub.textContent = INTRO_PHASES[idx].s;
      steps.forEach((sp, i) => {
        sp.classList.toggle('active', i === idx);
        sp.classList.toggle('done', i < idx);
      });
    }
    if (elapsed >= INTRO_MS) { window.skipZeroIntro(); return; }
    introRaf = requestAnimationFrame(tick);
  };
  introRaf = requestAnimationFrame(tick);
}

window.replayZeroIntro = () => startZeroIntro();

// ---- Commands Deck with Search + Category Filter ----
const deck = document.getElementById('cmd-deck');
const cmdCountEl = document.getElementById('cmd-count-label');
let activeCat = 'all';
let cmdQuery = '';

function renderCmds() {
  const q = cmdQuery.trim().toLowerCase();
  const items = COMMANDS.filter((c) => {
    if (activeCat !== 'all' && c.cat !== activeCat) return false;
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.alias.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q);
  });
  if (cmdCountEl) cmdCountEl.textContent = `${COMMANDS.length}`;
  if (items.length === 0) {
    deck.innerHTML = `<div class="cmd-tile" style="grid-column:1/-1;text-align:center;"><p>No commands match "${cmdQuery}".</p></div>`;
    return;
  }
  deck.innerHTML = items.map((c) => `<article class="cmd-tile"><strong>${c.name} <span style="opacity:.5;font-size:11px;">(${c.alias})</span></strong><p>${c.desc}</p></article>`).join('');
}

document.querySelectorAll('.cf-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cf-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat || 'all';
    renderCmds();
  });
});
document.getElementById('cmd-search')?.addEventListener('input', (e) => {
  cmdQuery = e.target.value || '';
  renderCmds();
});

// ---- Starfield Zero-Gravity Canvas ----
const canvas = document.getElementById('void-canvas');
const ctx = canvas?.getContext('2d');
let stars = [];
function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 95 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 0.7 + Math.random() * 1.9,
    vy: -(0.12 + Math.random() * 0.36),
    vx: (Math.random() - 0.5) * 0.16,
    a: 0.25 + Math.random() * 0.65,
  }));
}
function drawStars() {
  if (!ctx || !canvas) return;
  if (prefs.starsOn !== false) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy * (prefs.zgSpeed || 1);
      if (s.y < -4) { s.y = canvas.height + 4; s.x = Math.random() * canvas.width; }
      if (s.x < -4) s.x = canvas.width + 4;
      if (s.x > canvas.width + 4) s.x = -4;
      ctx.fillStyle = `rgba(224,242,254,${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  requestAnimationFrame(drawStars);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawStars();

// ---- Smooth Parallax + Single-Card Magnetic Proximity Winner ----
const deckEl = document.getElementById('parallax-deck');
const auraEl = document.getElementById('cursor-aura');
let px = -999, py = -999, pActive = false;
const cardState = new WeakMap();
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  px = e.clientX;
  py = e.clientY;
  pActive = true;
  const nx = (px / window.innerWidth) * 2 - 1;
  const ny = (py / window.innerHeight) * 2 - 1;
  if (deckEl) deckEl.style.transform = `translate3d(${(-nx * 24).toFixed(1)}px, ${(-ny * 18).toFixed(1)}px, 0)`;
  if (auraEl) {
    auraEl.style.opacity = '1';
    auraEl.style.transform = `translate3d(${px - 210}px, ${py - 210}px, 0)`;
  }
}, { passive: true });

function tickZeroCards() {
  const cards = [...document.querySelectorAll('.zg-card')];
  let winner = null, minDist = Infinity, minCenter = Infinity, winRect = null;
  if (pActive) {
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      const dx = Math.max(r.left - px, 0, px - r.right);
      const dy = Math.max(r.top - py, 0, py - r.bottom);
      const dist = Math.hypot(dx, dy);
      if (dist > 110) continue;
      const cd = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
      if (dist < minDist - 0.5 || (Math.abs(dist - minDist) <= 0.5 && cd < minCenter)) {
        winner = c; minDist = dist; minCenter = cd; winRect = r;
      }
    }
  }
  for (const c of cards) {
    let st = cardState.get(c);
    if (!st) { st = { p: 0, tx: 0, ty: 0 }; cardState.set(c, st); }
    let tp = 0, ttx = 0, tty = 0;
    if (c === winner && winRect) {
      tp = minDist <= 0.5 ? 1 : Math.pow(1 - minDist / 110, 1.45);
      ttx = -((py - (winRect.top + winRect.height / 2)) / (winRect.height / 2)) * 5.2 * tp;
      tty = ((px - (winRect.left + winRect.width / 2)) / (winRect.width / 2)) * 5.2 * tp;
    }
    st.p += (tp - st.p) * 0.16;
    st.tx += (ttx - st.tx) * 0.16;
    st.ty += (tty - st.ty) * 0.16;
    c.style.setProperty('--prox', (st.p < 0.004 ? 0 : st.p).toFixed(3));
    c.style.setProperty('--tx', `${st.tx.toFixed(2)}deg`);
    c.style.setProperty('--ty', `${st.ty.toFixed(2)}deg`);
    c.classList.toggle('is-winner', c === winner && st.p > 0.15);
  }
  requestAnimationFrame(tickZeroCards);
}
tickZeroCards();

// ---- Kodurama Invite Button Spark Burst FX ----
function spawnInviteSparks(x, y, count = 16) {
  const th = THEMES.find((t) => t.id === prefs.themeId) || THEMES[0];
  const palette = [th.c1, th.c2, th.c3, '#ffffff'];
  for (let i = 0; i < count; i += 1) {
    const sp = document.createElement('span');
    sp.className = 'ki-spark';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 36 + Math.random() * 64;
    sp.style.left = `${x}px`;
    sp.style.top = `${y}px`;
    sp.style.background = palette[i % palette.length];
    sp.style.boxShadow = `0 0 12px ${palette[i % palette.length]}`;
    sp.style.setProperty('--sx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
    sp.style.setProperty('--sy', `${(Math.sin(angle) * dist).toFixed(1)}px`);
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 680);
  }
}

document.querySelectorAll('.kodura-invite').forEach((btn) => {
  btn.addEventListener('pointerenter', () => {
    const r = btn.getBoundingClientRect();
    spawnInviteSparks(r.left + r.width / 2, r.top + r.height / 2, 12);
  });
  btn.addEventListener('click', (e) => {
    spawnInviteSparks(e.clientX, e.clientY, 22);
  });
});

// ---- Custom Own Animated SVG Emojis (Theme-Reactive) ----
const ZERO_EMOJIS = {
  shield: `<svg viewBox="0 0 24 24" fill="none"><path class="ze-shield-pulse" d="M12 2.5L4.5 5.8v5.9c0 4.9 3.2 8.9 7.5 10.3 4.3-1.4 7.5-5.4 7.5-10.3V5.8L12 2.5z" fill="color-mix(in srgb, var(--c1) 24%, transparent)" stroke="var(--c1)" stroke-width="1.9"/><path d="M8.8 12.1l2.2 2.2 4.3-4.6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  scan: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" stroke="var(--c1)" stroke-width="1.8" fill="color-mix(in srgb, var(--c2) 20%, transparent)"/><circle cx="12" cy="12" r="3" stroke="#fff" stroke-width="1.8"/><line class="ze-scan-line" x1="5" y1="12" x2="19" y2="12" stroke="var(--c3)" stroke-width="2" stroke-linecap="round"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none"><rect class="ze-lock-glow" x="5" y="10.5" width="14" height="10" rx="3" fill="color-mix(in srgb, var(--c3) 26%, transparent)" stroke="var(--c3)" stroke-width="1.8"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.4" fill="#fff"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none"><path class="ze-bolt-flick" d="M13.5 2L5 13h6l-1 9 9-11h-6l.5-9z" fill="var(--c1)" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  music: `<svg viewBox="0 0 24 24" fill="none"><rect class="ze-eq-1" x="3.5" y="6" width="3" height="14" rx="1.5" fill="var(--c1)"/><rect class="ze-eq-2" x="8.5" y="3" width="3" height="17" rx="1.5" fill="#fff"/><rect class="ze-eq-3" x="13.5" y="8" width="3" height="12" rx="1.5" fill="var(--c3)"/><rect class="ze-eq-4" x="18.5" y="5" width="3" height="15" rx="1.5" fill="var(--c2)"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" fill="none"><g class="ze-crown-bob"><path d="M3.5 17.5L5.2 7.5l4.6 4.2L12 5.5l2.2 6.2 4.6-4.2 1.7 10H3.5z" fill="color-mix(in srgb, var(--c1) 28%, transparent)" stroke="var(--c1)" stroke-width="1.8" stroke-linejoin="round"/><line x1="4.5" y1="20" x2="19.5" y2="20" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none"><path class="ze-spark-twinkle" d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1L12 2z" fill="var(--c1)" stroke="#fff" stroke-width="1"/></svg>`,
  radar: `<svg viewBox="0 0 24 24" fill="none"><circle class="ze-radar-ring" cx="12" cy="12" r="7" stroke="var(--c1)" stroke-width="1.6"/><circle cx="12" cy="12" r="4" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="12" r="1.8" fill="var(--c3)"/></svg>`,
  orbit: `<svg viewBox="0 0 24 24" fill="none"><ellipse class="ze-spin-slow" cx="12" cy="12" rx="9" ry="3.8" stroke="var(--c1)" stroke-width="1.7"/><ellipse class="ze-spin-slow" cx="12" cy="12" rx="3.8" ry="9" stroke="var(--c3)" stroke-width="1.5" style="animation-direction:reverse"/><circle cx="12" cy="12" r="2.2" fill="#fff"/></svg>`,
  ticket: `<svg viewBox="0 0 24 24" fill="none"><path class="ze-shield-pulse" d="M3 8.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4v-2z" fill="color-mix(in srgb, var(--c2) 26%, transparent)" stroke="var(--c1)" stroke-width="1.7"/><line x1="9" y1="9" x2="9" y2="15" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" fill="none"><polygon class="ze-spark-twinkle" points="12,3 20,12 12,21 4,12" fill="color-mix(in srgb, var(--c2) 28%, transparent)" stroke="var(--c1)" stroke-width="1.8"/><circle cx="12" cy="12" r="2.6" fill="#fff"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none"><circle class="ze-shield-pulse" cx="12" cy="12" r="9" fill="color-mix(in srgb, var(--c1) 22%, transparent)" stroke="var(--c1)" stroke-width="1.8"/><path d="M8 12.4l2.7 2.8 5.5-5.8" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function makeEmojiSpan(name, cls = '') {
  const svg = ZERO_EMOJIS[name];
  if (!svg) return '';
  return `<span class="ze-emoji ${cls}" aria-hidden="true">${svg}</span>`;
}

function hydrateZeroAnimatedEmojis() {
  // Replace ⚡ emoji inside Kodurama Invite buttons with our animated neon bolt SVG
  document.querySelectorAll('.kodura-invite .ki-text').forEach((el) => {
    if (el.dataset.zeDone) return;
    el.dataset.zeDone = '1';
    el.innerHTML = el.innerHTML.replace('⚡', makeEmojiSpan('bolt'));
  });

  // Add unique animated SVG emoji icon to every Feature Bento card tag row across all pages
  const cardEmojiOrder = ['shield', 'scan', 'lock', 'music', 'radar', 'ticket', 'crown', 'orbit', 'spark', 'ai', 'bolt', 'check'];
  document.querySelectorAll('.zero-page .bento-card').forEach((card, idx) => {
    if (card.querySelector('.bento-card-head-row')) return;
    const tag = card.querySelector('.card-tag');
    if (!tag) return;
    const row = document.createElement('div');
    row.className = 'bento-card-head-row';
    const eName = cardEmojiOrder[idx % cardEmojiOrder.length];
    row.innerHTML = makeEmojiSpan(eName, 'ze-lg');
    tag.parentNode.insertBefore(row, tag);
    row.appendChild(tag);
  });

  // Add custom animated emoji pack showcase bar (Page 08)
  const packBar = document.getElementById('ze-pack-bar');
  if (packBar && !packBar.dataset.zeDone) {
    packBar.dataset.zeDone = '1';
    const labels = [
      ['shield', 'AutoMod'], ['scan', '0.1s Scan'], ['lock', 'Anti-Nuke'], ['music', '400% Audio'],
      ['bolt', 'Ultra Fast'], ['crown', 'Owner Gate'], ['ticket', 'Tickets'], ['ai', 'Gemini AI'],
      ['radar', 'Audit Guard'], ['orbit', 'Zero-G'], ['spark', 'Crystal V2'], ['check', 'Verified'],
    ];
    packBar.innerHTML = labels.map(([k, l]) => `<span class="ze-pack-chip">${makeEmojiSpan(k)}${l}</span>`).join('');
  }

  // Decorate section eyebrows with subtle animated sparkles
  document.querySelectorAll('.eyebrow').forEach((el) => {
    if (el.dataset.zeDone) return;
    el.dataset.zeDone = '1';
    el.innerHTML = `${makeEmojiSpan('spark')}${el.innerHTML}`;
  });
}

// ---- 10-Page SPA Router with Unique Transition Effects ----
const zeroPages = [...document.querySelectorAll('.zero-page')];
let currentPageIdx = 0;
let pfxTimer = null;

function buildPageNavigationUi() {
  const nav = document.getElementById('hud-page-links');
  const dots = document.getElementById('dock-dots');
  if (nav) {
    nav.innerHTML = zeroPages
      .map(
        (pg, idx) =>
          `<button type="button" class="hud-page-btn ${idx === 0 ? 'active' : ''}" data-nav-idx="${idx}" onclick="goToPage(${idx})">${pg.dataset.title || `P${idx + 1}`}</button>`
      )
      .join('');
  }
  if (dots) {
    dots.innerHTML = zeroPages
      .map(
        (pg, idx) =>
          `<button type="button" class="dock-dot ${idx === 0 ? 'active' : ''}" data-dot-idx="${idx}" title="${idx + 1}. ${pg.dataset.title}" onclick="goToPage(${idx})"></button>`
      )
      .join('');
  }
}

window.goToPage = (nextIdx, { silent = false } = {}) => {
  const total = zeroPages.length;
  if (!total) return;
  const targetIdx = ((Number(nextIdx) || 0) % total + total) % total;
  if (targetIdx === currentPageIdx && !silent) return;

  const targetPage = zeroPages[targetIdx];
  const fxMode = targetPage.dataset.fx || 'mode-portal';
  const title = targetPage.dataset.title || `Page ${targetIdx + 1}`;
  const slug = targetPage.dataset.slug || String(targetIdx + 1);

  if (!silent) {
    const ov = document.getElementById('page-fx-overlay');
    const pNum = document.getElementById('pfx-num');
    const pTitle = document.getElementById('pfx-title');
    if (ov) {
      if (pfxTimer) clearTimeout(pfxTimer);
      ov.classList.remove('hidden');
      // Re-trigger animation cleanly
      ov.style.animation = 'none';
      void ov.offsetWidth;
      ov.style.animation = '';
      const beam = ov.querySelector('.pfx-beam');
      const ring = ov.querySelector('.pfx-ring');
      if (beam) { beam.style.animation = 'none'; void beam.offsetWidth; beam.style.animation = ''; }
      if (ring) { ring.style.animation = 'none'; void ring.offsetWidth; ring.style.animation = ''; }
      if (pNum) pNum.textContent = `${String(targetIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      if (pTitle) pTitle.textContent = title.toUpperCase();
      pfxTimer = setTimeout(() => ov.classList.add('hidden'), 560);
    }
  }

  zeroPages.forEach((pg, i) => {
    pg.classList.remove('active', 'fx-mode-portal', 'fx-mode-iris', 'fx-mode-wave', 'fx-mode-shutter', 'fx-mode-prism', 'fx-mode-aurora', 'fx-mode-glitch', 'fx-mode-hex', 'fx-mode-depth', 'fx-mode-nebula');
    if (i === targetIdx) {
      void pg.offsetWidth;
      pg.classList.add('active', `fx-${fxMode}`);
    }
  });

  currentPageIdx = targetIdx;
  document.querySelectorAll('.hud-page-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.navIdx) === targetIdx));
  document.querySelectorAll('.dock-dot').forEach((b) => b.classList.toggle('active', Number(b.dataset.dotIdx) === targetIdx));
  const counter = document.getElementById('dock-counter');
  if (counter) counter.textContent = `${String(targetIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  window.scrollTo({ top: 0, behavior: silent ? 'auto' : 'smooth' });
  history.replaceState(null, '', `#/${slug}`);
};

window.stepPage = (delta) => window.goToPage(currentPageIdx + delta);

window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (e.key === 'ArrowRight') window.stepPage(1);
  else if (e.key === 'ArrowLeft') window.stepPage(-1);
});

// Boot
applyAppearance();
buildStudio();
buildPageNavigationUi();
renderCmds();
hydrateZeroAnimatedEmojis();
const initialHash = location.hash.replace(/^#\/?/, '').toLowerCase();
const hashIdx = zeroPages.findIndex((p) => (p.dataset.slug || '').toLowerCase() === initialHash);
if (hashIdx > 0) window.goToPage(hashIdx, { silent: true });
startZeroIntro();

// ---- Adaptive Small Dot + Blinking Round Ring Cursor (0-Delay Direct Track) ----
(() => {
  const isFinePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches;
  const dotEl = document.getElementById('adaptive-cursor-dot');
  const ringEl = document.getElementById('adaptive-cursor-ring');
  if (!isFinePointer || !dotEl || !ringEl) return;

  document.body.classList.add('has-adaptive-cursor');
  let tx = -999, ty = -999, rx = -999, ry = -999;
  let visible = false, raf = null, lastTs = 0, lastSampleAt = 0;

  const parseRgb = (str) => {
    const m = String(str || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/i);
    if (!m) return null;
    const a = m[4] === undefined ? 1 : Number(m[4]);
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a };
  };

  const applyAdaptiveColor = (x, y) => {
    const rootStyle = getComputedStyle(document.documentElement);
    const themeAccent = (rootStyle.getPropertyValue('--accent') || rootStyle.getPropertyValue('--primary') || '#00f0ff').trim() || '#00f0ff';
    let el = document.elementFromPoint(x, y);
    ringEl.classList.toggle('is-hover', Boolean(el?.closest?.('a, button, input, select, textarea, [role="button"], .zg-card')));
    let bg = null;
    for (let depth = 0; depth < 6 && el; depth += 1) {
      const c = parseRgb(getComputedStyle(el).backgroundColor);
      if (c && c.a > 0.25) { bg = c; break; }
      el = el.parentElement;
    }
    let dotColor = themeAccent, ringColor = themeAccent, ringGlow = 'rgba(0, 240, 255, 0.55)';
    if (bg) {
      const lum = (0.2126 * bg.r + 0.7152 * bg.g + 0.0722 * bg.b) / 255;
      if (lum > 0.62) {
        dotColor = '#0f172a';
        ringColor = '#4f46e5';
        ringGlow = 'rgba(79, 70, 229, 0.45)';
      } else {
        ringGlow = `color-mix(in srgb, ${ringColor} 58%, transparent)`;
      }
    }
    dotEl.style.setProperty('--ac-dot', dotColor);
    dotEl.style.setProperty('--ac-ring', ringColor);
    ringEl.style.setProperty('--ac-ring', ringColor);
    ringEl.style.setProperty('--ac-ring-glow', ringGlow);
  };

  const stepRing = (ts) => {
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    const f = 1 - Math.exp(-dt * 28);
    rx += (tx - rx) * f;
    ry += (ty - ry) * f;
    ringEl.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    if (visible && (Math.abs(tx - rx) > 0.25 || Math.abs(ty - ry) > 0.25)) {
      raf = requestAnimationFrame(stepRing);
    } else {
      ringEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      raf = null;
      lastTs = 0;
    }
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    tx = e.clientX;
    ty = e.clientY;
    if (!visible) { rx = tx; ry = ty; visible = true; dotEl.style.opacity = '1'; ringEl.style.opacity = '1'; }
    dotEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    const now = performance.now();
    if (now - lastSampleAt > 110) { lastSampleAt = now; applyAdaptiveColor(tx, ty); }
    if (!raf) raf = requestAnimationFrame(stepRing);
  }, { passive: true });
  window.addEventListener('pointerdown', () => ringEl.classList.add('is-down'), { passive: true });
  window.addEventListener('pointerup', () => ringEl.classList.remove('is-down'), { passive: true });
  const hideAll = () => { visible = false; dotEl.style.opacity = '0'; ringEl.style.opacity = '0'; };
  document.documentElement.addEventListener('mouseleave', hideAll);
  window.addEventListener('blur', hideAll);
})();
