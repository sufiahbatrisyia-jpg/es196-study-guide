{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $("#view");
const setTop = () => document.documentElement.style.setProperty("--toph", document.querySelector(".top").offsetHeight + "px");
addEventListener("resize", setTop); setTimeout(setTop, 0); setTimeout(setTop, 800);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('es196.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('es196.' + k, JSON.stringify(v)); } catch (e) {} }
};
const CH = window.CH || [], PARTS = window.PARTS || [], DOCS = window.DOCS || {}, QZ = window.QZ || [], FC = window.FC || [], GL = window.GLOSS || [];
const EXAM = new Date(2027, 0, 14, 9, 0, 0);
const daysLeft = () => Math.max(0, Math.ceil((EXAM - new Date()) / 86400000));

/* icons for the category row */
const ic = {
  home: '<path d="M4 13 L16 4 L28 13 V27 H20 V19 H12 V27 H4 Z" fill="#ffd8a8" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  notes: '<rect x="6" y="4" width="20" height="24" rx="3" fill="#dbe7ff" stroke="currentColor" stroke-width="2"/><path d="M10 11h12M10 16h12M10 21h8" stroke="#2f6fe4" stroke-width="2"/>',
  methods: '<circle cx="9" cy="8" r="4" fill="#139a74"/><circle cx="9" cy="16" r="4" fill="#2f6fe4"/><circle cx="9" cy="24" r="4" fill="#8e44ad"/><path d="M16 8h11M16 16h11M16 24h11" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  tut: '<path d="M4 26 L14 6 L28 26 Z" fill="#ffd6da" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 6 V26 M9 16 H20" stroke="#e63946" stroke-width="2"/>',
  book: '<path d="M4 7 Q10 4 16 7 V27 Q10 24 4 27 Z" fill="#eadcff" stroke="currentColor" stroke-width="2"/><path d="M28 7 Q22 4 16 7 V27 Q22 24 28 27 Z" fill="#d3f4e6" stroke="currentColor" stroke-width="2"/>',
  exam: '<rect x="6" y="3" width="20" height="26" rx="3" fill="#fff1c2" stroke="currentColor" stroke-width="2"/><path d="M10 11l2 2 4-4M10 20l2 2 4-4M19 12h4M19 21h4" stroke="#e63946" stroke-width="2" fill="none"/>',
  cheat: '<rect x="4" y="5" width="24" height="22" rx="4" fill="#ffd8a8" stroke="currentColor" stroke-width="2"/><text x="16" y="21" text-anchor="middle" font-size="12" font-weight="900" fill="#c2410c">σ=My/I</text>',
  quiz: '<circle cx="16" cy="16" r="12" fill="#ffd6da" stroke="currentColor" stroke-width="2"/><path d="M12 12a4 4 0 1 1 6 3.5c-1.4.8-2 1.6-2 3" stroke="#e63946" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="16" cy="23" r="1.7" fill="#e63946"/>',
  cards: '<rect x="9" y="4" width="18" height="22" rx="3" fill="#dbe7ff" stroke="currentColor" stroke-width="2" transform="rotate(10 18 15)"/><rect x="5" y="7" width="18" height="22" rx="3" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M9 14h10M9 19h7" stroke="#2f6fe4" stroke-width="2"/>',
  db: '<path d="M7 4h15a4 4 0 0 1 4 4v20H11a4 4 0 0 1-4-4z" fill="#ffe8cc" stroke="currentColor" stroke-width="2"/><path d="M12 10h9M12 15h9M12 20h6" stroke="#f08c00" stroke-width="2.2"/>',
  ref: '<circle cx="14" cy="14" r="9" fill="#d3f4e6" stroke="currentColor" stroke-width="2"/><path d="M21 21l7 7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M10 14h8M14 10v8" stroke="#139a74" stroke-width="2.2"/>'
};
const NAV = [
  ['home', 'Home', 'home'], ['notes', 'Study notes', 'notes'], ['methods', 'Step-by-step', 'methods'],
  ['tutorials', 'Tutorials', 'tut'], ['textbook', 'Textbook', 'book'], ['exams', 'Exams', 'exam'],
  ['cheat', 'Cheat sheet', 'cheat'], ['quiz', 'MCQ', 'quiz'], ['cards', 'Flashcards', 'cards'],
  ['databook', 'Data Book', 'db'], ['ref', 'Reference', 'ref']
];
$('#cats').innerHTML = NAV.map(([h, t, i]) => `<a class="cat" href="#${h}" data-sec="${h}"><svg viewBox="0 0 32 32" aria-hidden="true">${ic[i]}</svg>${t}</a>`).join('');
$('#pillDays').textContent = daysLeft() + ' days · 14 Jan';

/* theme */
const applyTheme = t => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
applyTheme(store.get('theme', ''));
$('#themeBtn').addEventListener('click', () => {
  const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const nx = cur === 'dark' ? 'light' : 'dark'; applyTheme(nx); store.set('theme', nx);
});

const math = el => { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); };
const cache = {};
async function frag(path) {
  if (cache[path]) return cache[path];
  const r = await fetch(path); if (!r.ok) throw new Error(path);
  return (cache[path] = await r.text());
}
const setCat = sec => $$('.cat').forEach(a => a.classList.toggle('on', a.dataset.sec === sec));
const learned = () => store.get('learned', {});
const chapById = id => CH.find(c => c.id === id);

/* ---------- views ---------- */
function chapterCard(c) {
  const L = learned()[c.id];
  return `<a class="card" href="#c${c.id}"><div class="thumb">${c.thumb || ''}<span class="badge">Week ${c.wk} · ${esc(c.lec)}</span>${L ? '<span class="done" title="Learned">✓</span>' : ''}</div><h3>${c.n}. ${esc(c.t)}</h3><p>${esc(c.blurb)}</p></a>`;
}
function partBlocks() {
  return PARTS.map(p => `<div class="sec-title"><h2>${esc(p.t)}</h2><span class="muted">${esc(p.s)}</span></div><div class="grid">${CH.filter(c => c.part === p.id).map(chapterCard).join('')}</div>`).join('');
}
function vHome() {
  setCat('home');
  const L = learned(), n = CH.filter(c => L[c.id]).length, pct = CH.length ? Math.round(100 * n / CH.length) : 0;
  const last = store.get('last', null), lastTitle = store.get('lastTitle', '');
  const d = daysLeft();
  view.innerHTML = `
  <div class="hero">
    <div class="hero-card"><h1>ES196 Engineering Structures</h1>
      <p>Your complete guide for Term 1 (Weeks 1–10): notes, step-by-step methods, tutorials, textbook exercises, mock exams with mark schemes, cheat sheet, MCQs and flashcards.</p>
      <div class="count"><div><b>${d}</b>days to exam</div><div><b>${Math.ceil(d / 7)}</b>weeks</div><div><b>${CH.length}</b>chapters</div></div>
      <p style="margin-top:12px;font-size:14px">Exam: Thursday 14 January 2027 · 2 h · 4 questions × 25 marks · Data Book + calculator</p></div>
    <div class="stat-card"><h3 style="margin:0">Your progress</h3>
      <div class="bar"><i style="width:${pct}%"></i></div><p style="margin:0">${n} of ${CH.length} chapters marked as learned (${pct}%).</p>
      ${last ? `<a class="btn pri" href="${esc(last)}">Continue: ${esc(lastTitle)}</a>` : `<a class="btn pri" href="#c01">Start with Chapter 1</a>`}
      <div class="row"><a class="btn sm" href="#methods">Step-by-step methods</a><a class="btn sm" href="#cheat">Cheat sheet</a><a class="btn sm" href="#exams">Mock exams</a></div>
      <p class="muted" style="margin:0;font-size:14px">Progress is saved on this device only (phone, laptop and iPad each keep their own).</p></div>
  </div>
  <div class="sec-title"><h2>Practise</h2></div>
  <div class="grid">${[['tutorials', 'Tutorials W1–W9', 'Every lecturer tutorial, solved, with mark schemes', 'tut'], ['textbook', 'Textbook exercises', 'Krenk & Høgsberg exercises by chapter', 'book'], ['exams', 'Mock & sample exams', 'Official mock + original papers with mark schemes', 'exam'], ['quiz', 'MCQ quiz', 'Choose chapters, shuffled options, review mistakes', 'quiz'], ['cards', 'Flashcards', 'Flip, mark, shuffle; progress saved', 'cards'], ['databook', 'Data Book map', 'Which page to open for each topic', 'db']].map(([h, t, s, i]) => `<a class="li" href="#${h}"><span class="ic" style="background:var(--bg2)"><svg viewBox="0 0 32 32" width="34" height="34">${ic[i]}</svg></span><span><b>${t}</b><small>${s}</small></span></a>`).join('')}</div>
  ${partBlocks()}`;
}
function vNotes() {
  setCat('notes');
  view.innerHTML = `<h1>Study notes</h1><p class="muted">${CH.length} chapters in lecture order. Each has objectives, plain-language explanation, theory with diagrams, the lecturer's examples solved step by step, Data Book pointers, mistakes, summary and practice questions.</p>${partBlocks()}`;
}
async function vChapter(id) {
  setCat('notes');
  const c = chapById(id); if (!c) return vNotes();
  store.set('last', '#c' + id); store.set('lastTitle', `Ch ${c.n} ${c.t}`);
  view.innerHTML = `<div class="read"><p class="crumb"><a href="#notes">Study notes</a> › Week ${c.wk} · ${esc(c.lec)}</p><h1>${c.n}. ${esc(c.t)}</h1><p class="loading">Loading…</p></div>`;
  let html; try { html = await frag(`notes/${id}.html`); } catch (e) { $('.loading', view).textContent = 'This chapter could not be loaded. Check your connection and reload.'; return; }
  const i = CH.indexOf(c), prev = CH[i - 1], next = CH[i + 1];
  const nq = QZ.filter(q => q.c === id).length, nc = FC.filter(f => f.c === id).length;
  view.innerHTML = `<div class="read"><p class="crumb"><a href="#notes">Study notes</a> › Week ${c.wk} · ${esc(c.lec)}</p><h1>${c.n}. ${esc(c.t)}</h1>
  <div class="toolbar"><label class="switch"><input type="checkbox" id="predict" ${store.get('predict', true) ? 'checked' : ''}> Predict mode (answers hidden until you tap)</label>
  <a class="btn sm" href="#quiz-${id}">Quiz (${nq})</a><a class="btn sm" href="#cards-${id}">Flashcards (${nc})</a><a class="btn sm" href="#doc-textbook-part${c.part}">📘 Textbook exercises · Part ${c.part}</a></div>
  <nav class="chips scroll" id="secchips" aria-label="Sections in this chapter"></nav>
  <article class="notes" id="art">${html}</article>
  ${(!next || next.part !== c.part) ? `<a class="li" href="#doc-textbook-part${c.part}" style="margin-top:18px"><span class="ic" style="background:#2B6CD8">${c.part}</span><span><b>Finished Part ${c.part}? Practise the textbook exercises</b><small>All Krenk exercises for this part, with handwritten and typed solutions</small></span></a>` : ""}<div class="learned"><button class="btn ${learned()[id] ? '' : 'pri'}" id="markL">${learned()[id] ? '✓ Learned (tap to undo)' : 'Mark as learned'}</button>
  ${prev ? `<a class="btn" href="#c${prev.id}">‹ ${prev.n}. ${esc(prev.t)}</a>` : ''}${next ? `<a class="btn" href="#c${next.id}">${next.n}. ${esc(next.t)} ›</a>` : ''}</div></div>`;
  const art = $('#art');
  $('#secchips').innerHTML = $$('section[id]>h2', art).map(h => `<a class="chip" href="javascript:void 0" data-t="${h.parentElement.id}">${esc(h.textContent)}</a>`).join('');
  $$('#secchips .chip').forEach(ch => ch.addEventListener('click', () => document.getElementById(ch.dataset.t).scrollIntoView({ behavior: 'smooth' })));
  setupPredict(art);
  $('#markL').addEventListener('click', () => { const L = learned(); L[id] = !L[id]; store.set('learned', L); vChapter(id); });
  math(art); afterRender(art);
}
function setupPredict(root) {
  const cb = $('#predict'); if (!cb) return;
  const apply = () => { store.set('predict', cb.checked); $$('details', root).forEach(d => d.open = !cb.checked); };
  cb.addEventListener('change', apply); if (!cb.checked) apply();
}
/* ---------- "My working": attach photos of handwritten solutions to any example ---------- */
const MW = (() => {
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('es196-mywork', 1); r.onupgradeneeded = () => r.result.createObjectStore('img', { keyPath: 'k', autoIncrement: true }).createIndex('ex', 'ex'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('img', mode), s = t.objectStore('img'); const out = fn(s); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }); };
  const list = ex => tx('readonly', s => s.index('ex').getAll(ex));
  const add = (ex, blob) => tx('readwrite', s => s.add({ ex, blob, t: Date.now() }));
  const del = k => tx('readwrite', s => s.delete(k));
  const shrink = file => new Promise(res => { const im = new Image(); im.onload = () => { const m = 1600, sc = Math.min(1, m / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob(b => res(b || file), 'image/jpeg', 0.85); URL.revokeObjectURL(im.src); }; im.onerror = () => res(file); im.src = URL.createObjectURL(file); });
  const zoom = src => { const o = document.createElement('div'); o.className = 'mw-zoom'; o.innerHTML = `<img src="${src}" alt="My handwritten working, enlarged"><button class="btn">Close</button>`; o.onclick = () => o.remove(); document.body.appendChild(o); };
  async function paint(box, ex) {
    const fixed = (window.HAND && window.HAND[ex]) || [];
    let mine = []; try { mine = await list(ex); } catch (e) {}
    const g = box.querySelector('.mw-g'); g.innerHTML = '';
    fixed.forEach(src => { const f = document.createElement('figure'); f.innerHTML = `<img src="${src}" alt="My handwritten working" loading="lazy">`; f.querySelector('img').onclick = () => zoom(src); g.appendChild(f); });
    mine.forEach(r => { const u = URL.createObjectURL(r.blob); const f = document.createElement('figure'); f.innerHTML = `<img src="${u}" alt="My handwritten working"><button class="mw-x" title="Remove this photo">✕</button>`; f.querySelector('img').onclick = () => zoom(u); f.querySelector('.mw-x').onclick = async e => { e.stopPropagation(); if (confirm('Remove this photo from this device?')) { await del(r.k); paint(box, ex); } }; g.appendChild(f); });
    box.querySelector('.mw-n').textContent = fixed.length + mine.length ? `(${fixed.length + mine.length})` : '';
    box.classList.toggle('has', fixed.length + mine.length > 0);
  }
  function attach(root) {
    if (!('indexedDB' in window)) return;
    $$('.ex[id]', root).forEach(ex => {
      if (ex.querySelector(':scope > .mw')) return;
      const id = ex.id, box = document.createElement('div'); box.className = 'mw';
      box.innerHTML = `<div class="mw-h"><b>✍️ My working <span class="mw-n"></span></b><label class="btn sm">📷 Add photo<input type="file" accept="image/*" multiple hidden></label></div><div class="mw-g"></div>`;
      box.querySelector('input').onchange = async e => { for (const f of e.target.files) { try { await add(id, await shrink(f)); } catch (er) { alert('Could not save the photo on this device.'); } } e.target.value = ''; paint(box, id); };
      ex.appendChild(box); paint(box, id);
    });
  }
  return { attach, zoom };
})();
/* ---------- Sticky notes: your own notes beside every section (saved on this device) ---------- */
const SN = (() => {
  const COLS = { y: 'Yellow', p: 'Pink', g: 'Green', b: 'Blue' };
  const key = sid => 'sn:' + ((location.hash || '#home').slice(1)) + ':' + sid;
  const load = sid => store.get(key(sid), []);
  const save = (sid, a) => { if (a.length) store.set(key(sid), a); else { try { localStorage.removeItem('es196.' + key(sid)); } catch (e) {} } };
  const fit = ta => { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; };
  /* images: kept in IndexedDB (lots of room); a note stores only their ids. Falls back to inline data URLs. */
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('es196-sn', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('img', mode), q = fn(t.objectStore('img')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
  const iPut = (k, b) => tx('readwrite', s => s.put(b, k)), iGet = k => tx('readonly', s => s.get(k)), iDel = k => tx('readwrite', s => s.delete(k)).catch(() => {});
  const dropImgs = n => (n.im || []).forEach(k => { if (!k.startsWith('data:')) iDel(k); });
  const isImg = f => f && /^image\//.test(f.type);
  const shrink = file => new Promise(res => {
    const im = new Image(), u = URL.createObjectURL(file);
    im.onload = () => { URL.revokeObjectURL(u); const m = 1400, sc = Math.min(1, m / Math.max(im.width, im.height));
      if (sc === 1 && file.size < 400e3) return res(file); // small enough: keep original (crisp diagrams, transparency)
      const c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      c.toBlob(b => res(b && b.size < file.size ? b : file), 'image/jpeg', 0.88); };
    im.onerror = () => { URL.revokeObjectURL(u); res(file); }; im.src = u; });
  const toData = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
  async function addImgs(sid, a, n, files, rail) {
    const cur = n; cur.im = cur.im || [];
    for (const f of files) { const b = await shrink(f); const k = 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      try { await iPut(k, b); cur.im.push(k); } catch (e) { cur.im.push(await toData(b)); } }
    if (!a.includes(cur)) a.push(cur);
    try { save(sid, a); } catch (e) { alert('Not enough space on this device to save that image.'); }
    paint(rail, sid);
  }
  const clipImgs = e => [...((e.clipboardData || {}).items || [])].filter(it => it.kind === 'file' && /^image\//.test(it.type)).map(it => it.getAsFile()).filter(Boolean);
  const newNote = () => ({ t: '', c: store.get('snLastCol', 'y'), ts: Date.now() });
  function paint(rail, sid, focusLast) {
    const a = load(sid), list = rail.querySelector('.sn-l'); list.innerHTML = '';
    (rail._urls || []).forEach(u => URL.revokeObjectURL(u)); rail._urls = [];
    a.forEach((n, i) => {
      const d = document.createElement('div'); d.className = 'sn-n c-' + (n.c || 'y');
      d.innerHTML = `<div class="sn-im"></div><textarea rows="2" placeholder="Type, or paste an image (Ctrl+V)…" aria-label="Sticky note"></textarea><div class="sn-f"><span>${Object.keys(COLS).map(c => `<button class="sn-c c-${c}" data-c="${c}" title="${COLS[c]}" aria-label="${COLS[c]} note"></button>`).join('')}</span><span><label class="sn-p" title="Add a picture" aria-label="Add a picture">🖼<input type="file" accept="image/*" multiple hidden></label><button class="sn-x" title="Delete this note" aria-label="Delete this note">🗑</button></span></div>`;
      const ta = d.querySelector('textarea'), box = d.querySelector('.sn-im'); ta.value = n.t || '';
      const hasImg = () => (n.im || []).length > 0;
      (n.im || []).forEach(k => {
        const f = document.createElement('figure'); f.innerHTML = `<img alt="Picture in my sticky note"><button class="sn-ix" title="Remove this picture" aria-label="Remove this picture">✕</button>`;
        const img = f.querySelector('img');
        if (k.startsWith('data:')) img.src = k; else iGet(k).then(b => { if (b) { const u = URL.createObjectURL(b); rail._urls.push(u); img.src = u; } else f.remove(); }).catch(() => f.remove());
        img.addEventListener('click', () => img.src && MW.zoom(img.src));
        f.querySelector('.sn-ix').addEventListener('mousedown', e => e.preventDefault());
        f.querySelector('.sn-ix').addEventListener('click', () => { if (!confirm('Remove this picture?')) return; n.im.splice(n.im.indexOf(k), 1); if (!k.startsWith('data:')) iDel(k); if (!n.im.length && !(n.t || '').trim()) a.splice(a.indexOf(n), 1); save(sid, a); paint(rail, sid); });
        box.appendChild(f);
      });
      ta.addEventListener('input', () => { fit(ta); n.t = ta.value; n.ts = Date.now(); save(sid, a); });
      ta.addEventListener('blur', () => setTimeout(() => { if (!ta.value.trim() && !hasImg() && !d.contains(document.activeElement) && !d._busy) { a.splice(a.indexOf(n), 1); save(sid, a); paint(rail, sid); } }, 150));
      ta.addEventListener('paste', e => { const fs = clipImgs(e); if (!fs.length) return; e.preventDefault(); d._busy = 1; addImgs(sid, a, n, fs, rail); });
      d.addEventListener('dragover', e => { if ([...e.dataTransfer.items].some(it => it.kind === 'file')) { e.preventDefault(); d.classList.add('drop'); } });
      d.addEventListener('dragleave', () => d.classList.remove('drop'));
      d.addEventListener('drop', e => { const fs = [...e.dataTransfer.files].filter(isImg); d.classList.remove('drop'); if (!fs.length) return; e.preventDefault(); e.stopPropagation(); d._busy = 1; addImgs(sid, a, n, fs, rail); });
      const fi = d.querySelector('.sn-p input');
      d.querySelector('.sn-p').addEventListener('mousedown', () => { d._busy = 1; });
      fi.addEventListener('change', () => { const fs = [...fi.files].filter(isImg); if (fs.length) addImgs(sid, a, n, fs, rail); else { d._busy = 0; ta.focus(); } });
      $$('.sn-c', d).forEach(b => b.addEventListener('mousedown', e => e.preventDefault()));
      $$('.sn-c', d).forEach(b => b.addEventListener('click', () => { n.c = b.dataset.c; store.set('snLastCol', n.c); d.className = 'sn-n c-' + n.c; save(sid, a); }));
      d.querySelector('.sn-x').addEventListener('mousedown', e => e.preventDefault());
      d.querySelector('.sn-x').addEventListener('click', () => { if ((!ta.value.trim() && !hasImg()) || confirm('Delete this sticky note' + (hasImg() ? ' and its pictures' : '') + '?')) { dropImgs(n); a.splice(a.indexOf(n), 1); save(sid, a); paint(rail, sid); } });
      list.appendChild(d); requestAnimationFrame(() => fit(ta));
      if (focusLast && i === a.length - 1) ta.focus();
    });
    rail.querySelector('.sn-cnt').textContent = a.length ? `(${a.length})` : '';
    rail.classList.toggle('has', a.length > 0);
  }
  /* paste an image anywhere while the mouse is over a section (and you're not typing) → new note there */
  let hovered = null;
  document.addEventListener('mouseover', e => { const s = e.target.closest && e.target.closest('.sn-sec'); if (s) hovered = s; });
  document.addEventListener('paste', e => {
    if (document.body.classList.contains('sn-off') || !hovered || !document.contains(hovered)) return;
    const t = e.target; if (t && (t.closest('textarea,input,[contenteditable]'))) return;
    const fs = clipImgs(e); if (!fs.length) return; e.preventDefault();
    const rail = hovered.querySelector(':scope > .sn'); if (rail) addImgs(hovered.id, load(hovered.id), newNote(), fs, rail);
  });
  function attach(root) {
    document.body.classList.toggle('sn-off', !store.get('snOn', true));
    const tb = $('.toolbar', view);
    if (tb && !$('#snTog', tb)) {
      const l = document.createElement('label'); l.className = 'switch';
      l.innerHTML = `<input type="checkbox" id="snTog" ${store.get('snOn', true) ? 'checked' : ''}> 📝 Sticky notes`;
      tb.appendChild(l);
      l.querySelector('input').addEventListener('change', e => { store.set('snOn', e.target.checked); document.body.classList.toggle('sn-off', !e.target.checked); });
    }
    $$('section[id]', root).filter(s => !s.parentElement.closest('section[id]')).forEach(sec => {
      if (sec.classList.contains('sn-sec')) return;
      const sid = sec.id, body = document.createElement('div'); body.className = 'sn-body';
      while (sec.firstChild) body.appendChild(sec.firstChild);
      const rail = document.createElement('aside'); rail.className = 'sn'; rail.setAttribute('aria-label', 'My sticky notes for this section');
      rail.innerHTML = `<div class="sn-in"><button class="sn-add" title="Add your own note to this section">＋ Sticky note <span class="sn-cnt"></span></button><div class="sn-l"></div></div>`;
      rail.querySelector('.sn-add').addEventListener('click', () => { const a = load(sid); a.push(newNote()); save(sid, a); paint(rail, sid, true); });
      rail.addEventListener('dragover', e => { if ([...e.dataTransfer.items].some(it => it.kind === 'file')) { e.preventDefault(); rail.classList.add('drop'); } });
      rail.addEventListener('dragleave', e => { if (!rail.contains(e.relatedTarget)) rail.classList.remove('drop'); });
      rail.addEventListener('drop', e => { rail.classList.remove('drop'); const fs = [...e.dataTransfer.files].filter(isImg); if (!fs.length) return; e.preventDefault(); addImgs(sid, load(sid), newNote(), fs, rail); });
      sec.classList.add('sn-sec'); sec.append(body, rail); paint(rail, sid);
    });
  }
  return { attach };
})();
function afterRender(root) {
  MW.attach(root);
  SN.attach(root);
  $$('figure.tbq img, .hwg img', root).forEach(im => { im.style.cursor = 'zoom-in'; im.onclick = () => MW.zoom(im.src); });
  // copy buttons on formula boxes in cheat sheet & methods
  $$('.key[data-copy], .copyable', root).forEach(k => {
    if (k.querySelector('.copy')) return;
    const b = document.createElement('button'); b.className = 'copy'; b.textContent = 'Copy';
    b.addEventListener('click', async e => { e.stopPropagation(); const t = k.dataset.copy || k.innerText.replace(/^Copy\s*/, ''); try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; } catch (er) { b.textContent = 'Select text to copy'; } setTimeout(() => b.textContent = 'Copy', 1600); });
    k.prepend(b);
  });
  const jump = sessionStorage.getItem('jump');
  if (jump) { sessionStorage.removeItem('jump'); const t = document.getElementById(jump); if (t) { const d = t.closest('details'); if (d) d.open = true; setTimeout(() => t.scrollIntoView({ behavior: 'smooth' }), 60); } }
}
function vList(sec) {
  const D = DOCS[sec]; if (!D) return vHome();
  setCat(sec);
  view.innerHTML = `<div class="read"><h1>${esc(D.t)}</h1><p class="muted">${D.s}</p><div class="list">${D.items.map(it => `<a class="li" href="#doc-${sec}-${it.id}"><span class="ic" style="background:${it.col || 'var(--accent)'}">${esc(it.tag || '')}</span><span><b>${esc(it.t)}</b><small>${esc(it.s || '')}</small></span></a>`).join('')}</div>${D.foot || ''}</div>`;
}
async function vDoc(sec, id) {
  const D = DOCS[sec]; const it = D && D.items.find(x => x.id === id); if (!it) return vList(sec);
  setCat(sec);
  store.set('last', `#doc-${sec}-${id}`); store.set('lastTitle', it.t);
  view.innerHTML = `<div class="read"><p class="crumb"><a href="#${sec}">${esc(D.t)}</a></p><h1>${esc(it.t)}</h1><p class="loading">Loading…</p></div>`;
  let html; try { html = await frag(it.f); } catch (e) { $('.loading', view).textContent = 'Could not load this page.'; return; }
  const k = D.items.indexOf(it), prev = D.items[k - 1], next = D.items[k + 1];
  view.innerHTML = `<div class="read"><p class="crumb"><a href="#${sec}">${esc(D.t)}</a></p><h1>${esc(it.t)}</h1>
  <div class="toolbar"><label class="switch"><input type="checkbox" id="predict" ${store.get('predict', true) ? 'checked' : ''}> Predict mode (answers hidden until you tap)</label></div>
  <nav class="chips scroll" id="secchips"></nav><article class="notes" id="art">${html}</article>
  <div class="learned">${prev ? `<a class="btn" href="#doc-${sec}-${prev.id}">‹ ${esc(prev.t)}</a>` : ''}${next ? `<a class="btn" href="#doc-${sec}-${next.id}">${esc(next.t)} ›</a>` : ''}</div></div>`;
  const art = $('#art');
  const hs = $$('section[id]>h2', art);
  if (hs.length > 1) { $('#secchips').innerHTML = hs.map(h => `<a class="chip" href="javascript:void 0" data-t="${h.parentElement.id}">${esc(h.textContent)}</a>`).join(''); $$('#secchips .chip').forEach(ch => ch.addEventListener('click', () => document.getElementById(ch.dataset.t).scrollIntoView({ behavior: 'smooth' }))); } else $('#secchips').remove();
  setupPredict(art); math(art); afterRender(art);
}
async function vPage(sec, file, title) {
  setCat(sec);
  view.innerHTML = `<div class="read"><h1>${esc(title)}</h1><p class="loading">Loading…</p></div>`;
  let html; try { html = await frag(file); } catch (e) { $('.loading', view).textContent = 'Could not load this page.'; return; }
  view.innerHTML = `<div class="${sec === 'cheat' ? '' : 'read'}"><h1>${esc(title)}</h1><div class="toolbar"><label class="switch"><input type="checkbox" id="predict" ${store.get('predict', true) ? 'checked' : ''}> Predict mode</label></div><nav class="chips scroll" id="secchips"></nav><article class="notes" id="art">${html}</article></div>`;
  const art = $('#art');
  $('#secchips').innerHTML = $$('section[id]>h2', art).map(h => `<a class="chip" href="javascript:void 0" data-t="${h.parentElement.id}">${esc(h.textContent)}</a>`).join('');
  $$('#secchips .chip').forEach(ch => ch.addEventListener('click', () => document.getElementById(ch.dataset.t).scrollIntoView({ behavior: 'smooth' })));
  setupPredict(art); math(art); afterRender(art);
}

/* ---------- quiz ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let QS = null;
function vQuiz(pre) {
  setCat('quiz');
  const sel = pre ? [pre] : store.get('quizSel', CH.map(c => c.id));
  view.innerHTML = `<div class="read"><h1>MCQ quiz</h1><p class="muted">${QZ.length} questions, four options each, with full explanations. The order of the options is shuffled every time.</p>
  <div class="panel"><h3 style="margin-top:0">1. Choose chapters</h3><div class="row"><button class="btn sm" id="all">Select all</button><button class="btn sm" id="none">Clear</button></div>
  <div class="checks">${CH.map(c => `<label><input type="checkbox" value="${c.id}" ${sel.includes(c.id) ? 'checked' : ''}> ${c.n}. ${esc(c.t)} <span class="muted">(${QZ.filter(q => q.c === c.id).length})</span></label>`).join('')}</div>
  <h3>2. Number of questions</h3><select id="nq">${[5, 10, 15, 20, 30, 50].map(n => `<option ${n === 10 ? 'selected' : ''}>${n}</option>`).join('')}<option value="999">All available</option></select>
  <div class="row" style="margin-top:16px"><button class="btn pri" id="go">Start quiz</button>${store.get('missed', []).length ? `<button class="btn" id="retry">Retry ${store.get('missed', []).length} I missed last time</button>` : ''}</div></div></div>`;
  $('#all').onclick = () => $$('.checks input').forEach(i => i.checked = true);
  $('#none').onclick = () => $$('.checks input').forEach(i => i.checked = false);
  $('#go').onclick = () => {
    const ids = $$('.checks input:checked').map(i => i.value); store.set('quizSel', ids);
    const pool = QZ.map((q, k) => ({ ...q, k })).filter(q => ids.includes(q.c));
    if (!pool.length) { alertBox('Pick at least one chapter that has questions.'); return; }
    startQuiz(shuffle(pool).slice(0, +$('#nq').value));
  };
  const r = $('#retry'); if (r) r.onclick = () => startQuiz(shuffle(store.get('missed', []).map(k => ({ ...QZ[k], k })).filter(q => q.q)));
}
function alertBox(msg) { const p = document.createElement('p'); p.className = 'warn'; p.textContent = msg; $('.panel', view).append(p); setTimeout(() => p.remove(), 3000); }
function startQuiz(list) { QS = { list, i: 0, score: 0, wrong: [] }; showQ(); }
function showQ() {
  const { list, i } = QS; if (i >= list.length) return endQuiz();
  const q = list[i], opts = shuffle(q.o.map((t, j) => ({ t, ok: j === 0 })));
  const c = chapById(q.c);
  view.innerHTML = `<div class="read"><p class="crumb">Question ${i + 1} of ${list.length} · Score ${QS.score} · Ch ${c ? c.n + ' ' + esc(c.t) : ''}</p><div class="bar"><i style="width:${100 * i / list.length}%"></i></div>
  <div class="panel" style="margin-top:14px"><div class="qtext" style="font-weight:700;font-size:17px">${q.q}</div><div id="opts">${opts.map((o, j) => `<button class="opt" data-j="${j}">${String.fromCharCode(65 + j)}. ${o.t}</button>`).join('')}</div><div id="fb"></div></div></div>`;
  math(view);
  $$('.opt').forEach(b => b.onclick = () => {
    if (QS.answered) return; QS.answered = true;
    const o = opts[+b.dataset.j];
    $$('.opt').forEach((x, j) => { if (opts[j].ok) x.classList.add('right'); });
    if (o.ok) QS.score++; else { b.classList.add('wrong'); QS.wrong.push(q.k); }
    $('#fb').innerHTML = `<div class="expl"><b>${o.ok ? 'Correct.' : 'Not quite.'}</b> ${q.e}</div><div class="row" style="margin-top:12px"><button class="btn pri" id="nx">${QS.i + 1 < QS.list.length ? 'Next question' : 'See results'}</button>${c ? `<a class="btn" href="#c${c.id}">Open chapter ${c.n}</a>` : ''}</div>`;
    math($('#fb')); $('#nx').onclick = () => { QS.i++; QS.answered = false; showQ(); }; $('#nx').focus();
  });
}
function endQuiz() {
  const { list, score, wrong } = QS; store.set('missed', wrong);
  const pct = Math.round(100 * score / list.length);
  view.innerHTML = `<div class="read"><h1>Quiz results</h1><div class="panel"><p style="font-size:22px;font-weight:800;margin:0">${score} / ${list.length} (${pct}%)</p><div class="bar" style="margin:10px 0"><i style="width:${pct}%"></i></div>
  <div class="row">${wrong.length ? '<button class="btn pri" id="rt">Retry the ones I missed</button>' : ''}<a class="btn" href="#quiz">New quiz</a></div></div>
  ${wrong.length ? `<h2>Review your mistakes</h2>${wrong.map(k => { const q = QZ[k]; return `<div class="pq"><b>${q.q}</b><p><span class="ms">Answer</span> ${q.o[0]}</p><p class="muted">${q.e}</p></div>`; }).join('')}` : '<p>No mistakes. Well done.</p>'}</div>`;
  math(view); const b = $('#rt'); if (b) b.onclick = () => startQuiz(shuffle(wrong.map(k => ({ ...QZ[k], k }))));
}

/* ---------- flashcards ---------- */
let FS = null;
function allCards() { return FC.map((f, i) => ({ ...f, id: 'c' + i })).concat(GL.map((g, i) => ({ c: 'gl', f: g[0], b: g[1], id: 'g' + i }))); }
function vCards(pre) {
  setCat('cards');
  const st = store.get('cardState', {});
  const all = allCards();
  const got = all.filter(c => st[c.id] === 'got').length;
  view.innerHTML = `<div class="read"><h1>Flashcards</h1><p class="muted">${FC.length} chapter cards + ${GL.length} glossary cards. Tap a card to flip it. ${got} marked "Got it".</p>
  <div class="panel"><div class="row"><label>Deck <select id="deck"><option value="all">All chapters</option>${CH.map(c => `<option value="${c.id}" ${pre === c.id ? 'selected' : ''}>${c.n}. ${esc(c.t)}</option>`).join('')}<option value="gl">Glossary</option></select></label>
  <label>Show <select id="filt"><option value="all">All cards</option><option value="learn">Still learning + new</option><option value="got">Got it only</option></select></label>
  <label class="switch"><input type="checkbox" id="shuf" checked> Shuffle</label><button class="btn pri" id="go">Start</button><button class="btn sm" id="reset">Reset progress</button></div></div><div id="stage"></div></div>`;
  $('#go').onclick = () => {
    const d = $('#deck').value, f = $('#filt').value, s = store.get('cardState', {});
    let list = all.filter(c => d === 'all' ? c.c !== 'gl' : c.c === d);
    if (f === 'learn') list = list.filter(c => s[c.id] !== 'got'); if (f === 'got') list = list.filter(c => s[c.id] === 'got');
    if ($('#shuf').checked) list = shuffle(list);
    FS = { list, i: 0 }; showCard();
  };
  $('#reset').onclick = () => { store.set('cardState', {}); vCards(pre); };
  if (pre) $('#go').click();
}
function showCard() {
  const st = $('#stage'); const { list, i } = FS;
  if (!list.length) { st.innerHTML = '<p class="tip" style="margin-top:14px">No cards match this choice.</p>'; return; }
  if (i >= list.length) { st.innerHTML = `<div class="panel" style="margin-top:14px;text-align:center"><h3>Deck finished</h3><button class="btn pri" id="again">Go again</button></div>`; $('#again').onclick = () => { FS.i = 0; showCard(); }; return; }
  const c = list[i], s = store.get('cardState', {})[c.id];
  const ch = chapById(c.c);
  st.innerHTML = `<p class="crumb" style="text-align:center">Card ${i + 1} of ${list.length}${s ? ' · ' + (s === 'got' ? 'Got it' : 'Still learning') : ' · new'}</p>
  <div class="flash" id="fl"><div class="flash-in" tabindex="0" role="button" aria-label="Flip card"><div class="face"><small>${ch ? 'Ch ' + ch.n : 'Glossary'}</small><div class="big">${c.f}</div><p class="muted" style="font-size:14px">Tap to flip</p></div><div class="face back"><small>Answer</small><div>${c.b}</div></div></div></div>
  <div class="row" style="justify-content:center"><button class="btn" id="prev">‹ Back</button><button class="btn" id="learn">Still learning</button><button class="btn pri" id="gotit">Got it</button></div>`;
  math(st);
  const fl = $('#fl'), flip = () => fl.classList.toggle('flip');
  $('.flash-in', fl).onclick = flip; $('.flash-in', fl).onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
  const mark = v => { const S = store.get('cardState', {}); S[c.id] = v; store.set('cardState', S); FS.i++; showCard(); };
  $('#gotit').onclick = () => mark('got'); $('#learn').onclick = () => mark('learn'); $('#prev').onclick = () => { FS.i = Math.max(0, FS.i - 1); showCard(); };
}

/* ---------- search ---------- */
let IDX = null;
async function buildIndex() {
  if (IDX) return IDX;
  const res = $('#results'); res.innerHTML = '<p class="muted">Building the search index…</p>';
  const items = [];
  const pages = CH.map(c => ({ group: 'Study notes', file: `notes/${c.id}.html`, route: '#c' + c.id, title: `${c.n}. ${c.t}` }));
  for (const [sec, D] of Object.entries(DOCS)) for (const it of D.items) pages.push({ group: D.t, file: it.f, route: `#doc-${sec}-${it.id}`, title: it.t });
  (window.PAGES || []).forEach(p => pages.push({ group: p.t, file: p.f, route: '#' + p.r, title: p.t }));
  let done = 0;
  await Promise.all(pages.map(async p => {
    try {
      const html = await frag(p.file); const d = document.createElement('div'); d.innerHTML = html;
      $$('section[id]', d).forEach(s => {
        const h = s.querySelector('h2'); const text = s.textContent.replace(/\s+/g, ' ');
        items.push({ group: p.group, route: p.route, title: p.title, sub: h ? h.textContent : '', text, jump: s.id });
        $$('.ex[id], .pq[id]', s).forEach(e => items.push({ group: p.group, route: p.route, title: p.title, sub: (e.querySelector('h4') || {}).textContent || 'Question', text: e.textContent.replace(/\s+/g, ' '), jump: e.id }));
      });
    } catch (e) {}
    done++; res.innerHTML = `<p class="muted">Indexing ${done}/${pages.length}…</p>`;
  }));
  QZ.forEach((q, k) => items.push({ group: 'MCQ', route: '#quiz-' + q.c, title: 'MCQ', sub: q.q.replace(/<[^>]+>/g, ''), text: q.q + ' ' + q.o.join(' ') + ' ' + q.e }));
  allCards().forEach(c => items.push({ group: 'Flashcards', route: c.c === 'gl' ? '#cards-gl' : '#cards-' + c.c, title: 'Flashcard', sub: c.f.replace(/<[^>]+>/g, ''), text: c.f + ' ' + c.b }));
  return (IDX = items);
}
async function doSearch() {
  const q = $('#q').value.trim().toLowerCase(), res = $('#results');
  if (q.length < 2) { res.innerHTML = '<p class="muted">Type at least 2 letters.</p>'; return; }
  const idx = await buildIndex(); if ($('#q').value.trim().toLowerCase() !== q) return;
  const words = q.split(/\s+/);
  const hits = idx.filter(it => words.every(w => it.text.toLowerCase().includes(w)));
  if (!hits.length) { res.innerHTML = '<p class="muted">No matches. Try a shorter word, e.g. "mohr", "truss", "buckling".</p>'; return; }
  const groups = {}; hits.slice(0, 160).forEach(h => (groups[h.group] = groups[h.group] || []).push(h));
  const snip = t => { const i = t.toLowerCase().indexOf(words[0]); const s = esc(t.slice(Math.max(0, i - 60), i + 110)); return s.replace(new RegExp(words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gi'), m => `<mark>${m}</mark>`); };
  res.innerHTML = Object.entries(groups).map(([g, hs]) => `<h4>${esc(g)} (${hs.length})</h4>${hs.slice(0, 25).map(h => `<a class="res" href="${h.route}" data-jump="${h.jump || ''}"><b>${esc(h.title)}</b> · ${esc(h.sub || '')}<small>…${snip(h.text)}…</small></a>`).join('')}`).join('');
  $$('.res', res).forEach(a => a.onclick = () => { if (a.dataset.jump) sessionStorage.setItem('jump', a.dataset.jump); closeSearch(); if (location.hash === a.getAttribute('href')) route(); });
}
const openSearch = () => { $('#searchOv').hidden = false; $('#q').focus(); };
const closeSearch = () => { $('#searchOv').hidden = true; };
$('#openSearch').onclick = openSearch; $('#closeSearch').onclick = closeSearch;
$('#searchOv').addEventListener('click', e => { if (e.target.id === 'searchOv') closeSearch(); });
let tmr; $('#q').addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(doSearch, 220); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); openSearch(); } });

/* ---------- router ---------- */
function route() {
  const h = (location.hash || '#home').slice(1);
  window.scrollTo(0, 0); QS = null;
  let m;
  if (h === 'home' || h === '') return vHome();
  if (h === 'notes') return vNotes();
  if ((m = h.match(/^c(\d\d)$/))) return vChapter(m[1]);
  if (h === 'quiz') return vQuiz();
  if ((m = h.match(/^quiz-(\d\d)$/))) return vQuiz(m[1]);
  if (h === 'cards') return vCards();
  if ((m = h.match(/^cards-(\d\d|gl)$/))) return vCards(m[1]);
  if ((m = h.match(/^doc-([a-z]+)-([A-Za-z0-9-]+)$/))) return vDoc(m[1], m[2]);
  if (DOCS[h]) return vList(h);
  const P = (window.PAGES || []).find(p => p.r === h); if (P) return vPage(h, P.f, P.t);
  vHome();
}
addEventListener('hashchange', route);
route();
}
