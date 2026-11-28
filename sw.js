/* GYM GUIDE: service worker بسيط.
   - الملفات الثابتة (الصور والأيقونات): من الذاكرة أول، وتتحدّث من الشبكة بالخلفية.
   - الصفحة نفسها: من الشبكة أول عشان توصلك التحديثات، وإذا ما فيه إنترنت تنفتح من الذاكرة.
   بيانات تمارينك مو هنا؛ هي في localStorage وما يلمسها هذا الملف. */
var CACHE = 'gym-guide-v7';
var CORE = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/apple-touch-icon.png",
 "img/bg-gym-blur.jpg",
 "img/muscles/chest.jpg",
 "img/muscles/shoulders.jpg",
 "img/muscles/triceps.jpg",
 "img/muscles/back.jpg",
 "img/muscles/biceps.jpg",
 "img/muscles/forearms.jpg",
 "img/muscles/core.jpg",
 "img/muscles/quads.jpg",
 "img/muscles/hamstrings.jpg",
 "img/muscles/glutes.jpg",
 "img/muscles/calves.jpg",
 "img/muscles/hips.jpg",
 "img/days/push.jpg",
 "img/days/pull.jpg",
 "img/days/legs.jpg",
 "img/days/upper.jpg",
 "img/days/lower.jpg",
 "img/anatomy/body-front.jpg",
 "img/anatomy/body-back.jpg",
 "audio/muscles/upper-chest.mp3",
 "audio/muscles/middle-chest.mp3",
 "audio/muscles/lower-chest.mp3",
 "audio/muscles/front-delts.mp3",
 "audio/muscles/side-delts.mp3",
 "audio/muscles/rear-delts.mp3",
 "audio/muscles/triceps.mp3",
 "audio/muscles/lats.mp3",
 "audio/muscles/traps.mp3",
 "audio/muscles/mid-back.mp3",
 "audio/muscles/lower-back.mp3",
 "audio/muscles/biceps.mp3",
 "audio/muscles/forearms.mp3",
 "audio/muscles/quads.mp3",
 "audio/muscles/hamstrings.mp3",
 "audio/muscles/adductors.mp3",
 "audio/muscles/abductors.mp3",
 "audio/muscles/glutes.mp3",
 "audio/muscles/hip-flexors.mp3",
 "audio/muscles/calves.mp3",
 "audio/muscles/tibialis.mp3",
 "img/ek-0005-relaxation.png",
 "img/ek-0005-tension.png",
 "img/ek-0008-relaxation.png",
 "img/ek-0008-tension.png",
 "img/ek-0009-relaxation.png",
 "img/ek-0009-tension.png",
 "img/ek-0017-relaxation.png",
 "img/ek-0017-tension.png",
 "img/ek-0018-relaxation.png",
 "img/ek-0018-tension.png",
 "img/ek-0025-relaxation.png",
 "img/ek-0025-tension.png",
 "img/ek-0026-relaxation.png",
 "img/ek-0026-tension.png",
 "img/ek-0029-relaxation.png",
 "img/ek-0029-tension.png",
 "img/ek-0030-relaxation.png",
 "img/ek-0030-tension.png",
 "img/ek-0032-relaxation.png",
 "img/ek-0032-tension.png",
 "img/ek-0033-relaxation.png",
 "img/ek-0033-tension.png",
 "img/ek-0041-relaxation.png",
 "img/ek-0041-tension.png",
 "img/ek-0042-relaxation.png",
 "img/ek-0042-tension.png",
 "img/ek-0043-relaxation.png",
 "img/ek-0043-tension.png",
 "img/ek-0048-relaxation.png",
 "img/ek-0048-tension.png",
 "img/ek-0049-relaxation.png",
 "img/ek-0049-tension.png",
 "img/ek-0051-relaxation.png",
 "img/ek-0051-tension.png",
 "img/ek-0052-relaxation.png",
 "img/ek-0052-tension.png",
 "img/ek-0054-relaxation.png",
 "img/ek-0054-tension.png",
 "img/ek-0055-relaxation.png",
 "img/ek-0055-tension.png",
 "img/ek-0056-relaxation.png",
 "img/ek-0056-tension.png",
 "img/ek-0062-relaxation.png",
 "img/ek-0062-tension.png",
 "img/ek-0066-relaxation.png",
 "img/ek-0066-tension.png",
 "img/ek-0077-relaxation.png",
 "img/ek-0077-tension.png",
 "img/ek-0078-relaxation.png",
 "img/ek-0078-tension.png",
 "img/ek-0080-relaxation.png",
 "img/ek-0080-tension.png",
 "img/ek-0081-relaxation.png",
 "img/ek-0081-tension.png",
 "img/ek-0085-relaxation.png",
 "img/ek-0085-tension.png",
 "img/ek-0086-relaxation.png",
 "img/ek-0086-tension.png",
 "img/ek-0087-relaxation.png",
 "img/ek-0087-tension.png",
 "img/ek-0092-relaxation.png",
 "img/ek-0092-tension.png",
 "img/ek-0095-relaxation.png",
 "img/ek-0095-tension.png",
 "img/ek-0096-relaxation.png",
 "img/ek-0096-tension.png",
 "img/ek-0099-relaxation.png",
 "img/ek-0099-tension.png",
 "img/ek-0101-relaxation.png",
 "img/ek-0101-tension.png",
 "img/ek-0103-relaxation.png",
 "img/ek-0103-tension.png",
 "img/ek-0107-relaxation.png",
 "img/ek-0107-tension.png",
 "img/ek-0109-relaxation.png",
 "img/ek-0109-tension.png",
 "img/ek-0112-relaxation.png",
 "img/ek-0112-tension.png",
 "img/ek-0114-relaxation.png",
 "img/ek-0114-tension.png",
 "img/ek-0115-relaxation.png",
 "img/ek-0115-tension.png",
 "img/ek-0117-relaxation.png",
 "img/ek-0117-tension.png",
 "img/ek-0118-relaxation.png",
 "img/ek-0118-tension.png",
 "img/ek-0119-relaxation.png",
 "img/ek-0119-tension.png",
 "img/ek-0120-relaxation.png",
 "img/ek-0120-tension.png",
 "img/ek-0121-relaxation.png",
 "img/ek-0121-tension.png",
 "img/ek-0122-relaxation.png",
 "img/ek-0122-tension.png",
 "img/ek-0123-relaxation.png",
 "img/ek-0123-tension.png",
 "img/ek-0124-relaxation.png",
 "img/ek-0124-tension.png",
 "img/ek-0127-relaxation.png",
 "img/ek-0127-tension.png",
 "img/ek-0129-relaxation.png",
 "img/ek-0129-tension.png",
 "img/ek-0130-relaxation.png",
 "img/ek-0130-tension.png",
 "img/ek-0135-relaxation.png",
 "img/ek-0135-tension.png",
 "img/ek-0137-relaxation.png",
 "img/ek-0137-tension.png",
 "img/ek-0138-relaxation.png",
 "img/ek-0138-tension.png",
 "img/ek-0142-relaxation.png",
 "img/ek-0142-tension.png",
 "img/ek-0152-relaxation.png",
 "img/ek-0152-tension.png",
 "img/ek-0156-relaxation.png",
 "img/ek-0156-tension.png",
 "img/ek-0157-relaxation.png",
 "img/ek-0157-tension.png",
 "img/ek-0171-relaxation.png",
 "img/ek-0171-tension.png",
 "img/ek-0189-relaxation.png",
 "img/ek-0189-tension.png",
 "img/ek-0194-relaxation.png",
 "img/ek-0194-tension.png",
 "img/ek-0204-relaxation.png",
 "img/ek-0204-tension.png",
 "img/ek-0205-relaxation.png",
 "img/ek-0205-tension.png",
 "img/ek-0206-relaxation.png",
 "img/ek-0206-tension.png",
 "img/ek-0211-relaxation.png",
 "img/ek-0211-tension.png",
 "img/ek-0212-relaxation.png",
 "img/ek-0212-tension.png",
 "img/ek-0214-relaxation.png",
 "img/ek-0214-tension.png",
 "img/ek-0216-relaxation.png",
 "img/ek-0216-tension.png",
 "img/ek-0220-relaxation.png",
 "img/ek-0220-tension.png",
 "img/ek-0222-relaxation.png",
 "img/ek-0222-tension.png",
 "img/ek-0224-relaxation.png",
 "img/ek-0224-tension.png",
 "img/ek-0226-relaxation.png",
 "img/ek-0226-tension.png",
 "img/ek-0227-relaxation.png",
 "img/ek-0227-tension.png",
 "img/ek-0236-relaxation.png",
 "img/ek-0236-tension.png",
 "img/ek-0239-relaxation.png",
 "img/ek-0239-tension.png",
 "img/ek-0245-relaxation.png",
 "img/ek-0245-tension.png",
 "img/ek-0253-relaxation.png",
 "img/ek-0253-tension.png",
 "img/ek-0257-relaxation.png",
 "img/ek-0257-tension.png",
 "img/ek-0273-relaxation.png",
 "img/ek-0273-tension.png",
 "img/ek-0276-relaxation.png",
 "img/ek-0276-tension.png",
 "img/ek-0279-relaxation.png",
 "img/ek-0279-tension.png",
 "img/ek-0281-relaxation.png",
 "img/ek-0281-tension.png",
 "img/ek-0282-relaxation.png",
 "img/ek-0282-tension.png"
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var isFont = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !isFont) return;
  // الصوت (MP3): Safari على الآيفون يطلب الملف بأجزاء (Range) ويتوقع 206، فنقطّع الملف المحفوظ له.
  // باقي الطلبات ما تتغيّر.
  if (req.headers.get('range')) { e.respondWith(rangeResponse(req)); return; }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put('index.html', copy); }); return r;
    }).catch(function () { return caches.match('index.html').then(function (m) { return m || caches.match('./'); }); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (r) {
      if (r && (r.ok || r.type === 'opaque')) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return r;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});

function rangeResponse(req) {
  return caches.open(CACHE).then(function (c) {
    return c.match(req.url).then(function (hit) {
      if (hit) return hit;
      return fetch(req.url).then(function (r) { if (r && r.ok) c.put(req.url, r.clone()); return r; });
    });
  }).then(function (r) {
    if (!r || !r.ok) return fetch(req);
    var type = r.headers.get('Content-Type') || 'audio/mpeg';
    return r.arrayBuffer().then(function (buf) {
      var total = buf.byteLength, m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
      var start = m && m[1] ? parseInt(m[1], 10) : 0, end = m && m[2] ? parseInt(m[2], 10) : total - 1;
      if (m && !m[1] && m[2]) { start = Math.max(0, total - parseInt(m[2], 10)); end = total - 1; } // bytes=-N
      end = Math.min(end, total - 1);
      if (start > end || start >= total) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
      return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
        'Content-Type': type, 'Content-Range': 'bytes ' + start + '-' + end + '/' + total, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
    });
  }).catch(function () { return fetch(req); });
}
