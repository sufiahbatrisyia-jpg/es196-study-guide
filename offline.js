/* Offline support: registers the service worker and adds a
   "Download everything for offline" button to the "Your progress" card on Home.
   Does nothing where service workers are not available (e.g. inside the claude.ai artifact viewer). */
(() => {
  if (!('serviceWorker' in navigator) || !window.caches || !window.isSecureContext) return;
  const TB = 'es196-tb-v1'; // must match service-worker.js
  const parts = ((typeof DOCS !== 'undefined' && DOCS.textbook && DOCS.textbook.items) || []).map(it => it.f);
  let ready = false, busy = false;

  navigator.serviceWorker.register('service-worker.js').then(() => { ready = true; paint(); }).catch(() => {});

  async function savedParts() {
    try { const c = await caches.open(TB); const hits = await Promise.all(parts.map(p => c.match(p))); return hits.filter(Boolean).length; } catch (e) { return 0; }
  }
  async function paint(msg) {
    const card = document.querySelector('#view .stat-card'); if (!card || !ready) return;
    let box = card.querySelector('#offBox');
    if (!box) {
      box = document.createElement('div'); box.id = 'offBox'; box.style.cssText = 'display:flex;flex-direction:column;gap:6px';
      box.innerHTML = '<div class="row"><button class="btn sm" id="offDl">⬇ Download everything for offline</button></div><p class="muted" id="offMsg" style="margin:0;font-size:14px"></p>';
      card.appendChild(box); box.querySelector('#offDl').addEventListener('click', download);
    }
    const n = await savedParts(), all = n === parts.length;
    const btn = box.querySelector('#offDl');
    btn.textContent = all ? '✓ Everything is saved for offline' : (busy ? 'Downloading…' : '⬇ Download everything for offline');
    btn.disabled = all || busy;
    box.querySelector('#offMsg').textContent = msg || (all
      ? 'Notes, tutorials, exams, quiz, flashcards and all 8 textbook parts work with no internet.'
      : `Notes, tutorials, exams, quiz and flashcards already work offline. Textbook parts saved: ${n} of ${parts.length} (about 40 MB in total).`);
  }
  async function download() {
    if (busy) return; busy = true;
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
    const c = await caches.open(TB); let i = 0, failed = false;
    for (const p of parts) {
      i++; await paint(`Downloading textbook part ${i} of ${parts.length}…`);
      if (await c.match(p)) continue;
      try { await c.add(p); } catch (e) { failed = true; break; }
    }
    busy = false;
    await paint(failed ? 'Download stopped (no connection?). Tap the button again to continue where it left off.' : undefined);
  }
  new MutationObserver(() => { if (!document.querySelector('#offBox')) paint(); }).observe(document.getElementById('view'), { childList: true });
})();
