/* ES196 Study Guide: offline support.
   - Everything except the big textbook parts is saved on install (the "app shell").
   - Textbook parts (tb/*.html, 1.6-8.6 MB each) are saved the first time you open them,
     or all at once with "Download everything for offline" on the Home page.
   - Saved pages are shown straight away and quietly refreshed in the background when online,
     so updates arrive without you doing anything. Bump VERSION to force a full refresh. */
const VERSION = 'v1';
const SHELL = 'es196-shell-' + VERSION;
const TB = 'es196-tb-v1'; // separate so a shell update does not re-download 41 MB of textbook
const FILES = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'offline.js',
  'manifest.webmanifest',
  'data/cards.js',
  'data/chapters.js',
  'data/hand.js',
  'data/practice.js',
  'data/quiz.js',
  'notes/01.html',
  'notes/02.html',
  'notes/03.html',
  'notes/04.html',
  'notes/05.html',
  'notes/06.html',
  'notes/07.html',
  'notes/08.html',
  'notes/09.html',
  'notes/10.html',
  'notes/11.html',
  'notes/12.html',
  'notes/13.html',
  'notes/14.html',
  'notes/15.html',
  'notes/16.html',
  'notes/17.html',
  'notes/18.html',
  'notes/19.html',
  'notes/20.html',
  'notes/21.html',
  'notes/22.html',
  'notes/23.html',
  'notes/24.html',
  'notes/25.html',
  'notes/26.html',
  'notes/27.html',
  'tut/ss.html',
  'tut/w1.html',
  'tut/w2.html',
  'tut/w3.html',
  'tut/w4.html',
  'tut/w5.html',
  'tut/w6.html',
  'tut/w7.html',
  'tut/w8.html',
  'tut/w9.html',
  'exam/analysis.html',
  'exam/mock.html',
  'exam/p1.html',
  'exam/y2018.html',
  'exam/y2019.html',
  'exam/y2020.html',
  'pages/cheat.html',
  'pages/databook.html',
  'pages/methods.html',
  'pages/ref.html',
  'vendor/fonts/nunito-sans-pe0AMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfUVwoNnq4CLz0_kJ3xzA.woff2',
  'vendor/fonts/nunito-sans-pe0AMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfUVwoNnq4CLz0_kJDxzGOF.woff2',
  'vendor/fonts/nunito-sans-pe0AMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfUVwoNnq4CLz0_kJLxzGOF.woff2',
  'vendor/fonts/nunito-sans-pe0AMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfUVwoNnq4CLz0_kJnxzGOF.woff2',
  'vendor/fonts/nunito-sans-pe0AMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfUVwoNnq4CLz0_kJPxzGOF.woff2',
  'vendor/fonts/nunito-sans.css',
  'vendor/katex/katex.min.css',
  'vendor/katex/katex.min.js',
  'vendor/katex/contrib/auto-render.min.js',
  'vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  'vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  'vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  'vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png',
  'icons/icon-192.png',
  'icons/icon-512-maskable.png',
  'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('es196-') && k !== SHELL && k !== TB).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const rel = url.pathname.slice(new URL(self.registration.scope).pathname.length);

  // textbook parts: cache-first in their own cache
  if (/^tb\/part[A-Z]\.html$/.test(rel)) {
    e.respondWith(caches.open(TB).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }

  // the app page itself (any #route): serve the saved index.html
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(SHELL).then(c => c.put('index.html', copy))); }
      return res;
    }).catch(() => caches.match('index.html', { cacheName: SHELL })));
    return;
  }

  // everything else: saved copy first, refresh in the background
  e.respondWith(caches.open(SHELL).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
