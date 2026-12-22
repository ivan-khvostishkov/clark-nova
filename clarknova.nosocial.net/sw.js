// Single source of the release version. Bump VERSION on every release: it is
// the cache name suffix, so changing it is what makes clients drop the old
// bundle. The build workflow and the About dialog both read it back from here,
// so it must stay a plain quoted literal on one line.
const VERSION = '613';
const CACHE_PREFIX = 'clark-nova-v';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  // The blank sheet. Precached rather than fetched on demand: it is the paper
  // the machine starts with, and without it the first sheet comes up bare.
  '/paper/blank-portrait.png',
  // Keysym names, for reading a keyboard layout loaded from an XKB file.
  '/xkb/keysyms.txt',
  // The test page, so the robot has something to type when offline. Keep
  // apostrophes out of the comments in here: the build reads this list with a
  // regex that takes the first quote it finds on a line as a path.
  '/paper/test-page.txt',
  '/paper/test-page-us.txt',
  '/paper/test-page-dvorak.txt',
  '/paper/test-page-dvorak-left.txt',
  '/paper/test-page-dvorak-right.txt',
  '/paper/test-page-de.txt',
  '/paper/test-page-ru.txt',
  '/paper/test-page-ru-1917.txt',
  '/paper/test-page-sanskrit.txt',
  '/paper/test-page-greek.txt',
  '/paper/test-page-hebrew.txt',
  '/paper/test-page-arabic.txt',
  '/paper/test-page-georgian.txt',
  '/paper/test-page-cuneiform.txt',
  '/paper/test-page-egyptian.txt',
  '/paper/test-page-linear-a.txt',
  '/paper/test-page-linear-b.txt',
  '/paper/samples/sanskrit-rigveda.txt',
  '/paper/samples/sanskrit-gita.txt',
  '/paper/samples/cuneiform-gilgamesh.txt',
  '/paper/samples/cuneiform-hammurabi.txt',
  '/paper/samples/greek-iliad.txt',
  '/paper/samples/greek-revelation.txt',
  '/paper/samples/hebrew-genesis.txt',
  '/paper/samples/arabic-fatiha.txt',
  '/paper/samples/georgian-rustaveli.txt',
  '/paper/samples/egyptian-book-of-the-dead-ani.txt',
  '/paper/samples/linear-b-pylos-tripods.txt',
  '/paper/samples/linear-a-libation.txt',
  '/audio/COMType_Typewriter%20Single%20Strike%201%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewriter%20Space%20Spacebar%2066%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewriter%20Backspace%2081%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewriter%20Carriage%20Return%20Movement%20105%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewriter%20Bell%20223%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewriter%20Shit%20Press%20Release%2036%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewriter%20Shit%20Press%20Release%2037%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewritter%20Roller%20Knob%20Movement%20208%20DPA4060_PMSFX_CWT.wav',
  '/audio/COMType_Typewritter%20Lever%20182%20DPA4060_PMSFX_CWT.wav',
  'https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Special+Elite&family=PT+Mono&family=Cousine:wght@400&family=Noto+Naskh+Arabic&family=Noto+Serif+Georgian&family=Tiro+Devanagari+Sanskrit&family=Noto+Sans+Cuneiform&family=Noto+Sans+Egyptian+Hieroglyphs&family=Noto+Sans+Linear+A&family=Noto+Sans+Linear+B&family=EB+Garamond:ital,wght@1,500;1,700&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil(
    // Fetched past the browser's own HTTP cache: a new release must store the
    // new files, not whatever copy of the old ones the browser still holds.
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' }))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// The page asks for the running worker's version to show in the About dialog.
// Answering from here (rather than letting the page re-parse sw.js) means the
// number shown is the bundle actually serving the app, and it still works
// offline.
self.addEventListener('message', event => {
  if (event.data === 'version' && event.ports[0]) {
    event.ports[0].postMessage(VERSION);
  }
});

self.addEventListener('fetch', event => {
  // The A.I. agent on this machine, and anything that is not a GET, go to the
  // network untouched: no cache, and no second fetch wrapped round a stream.
  if (new URL(event.request.url).hostname === '127.0.0.1' || event.request.method !== 'GET') return;
  // The page itself comes from the network first, so the machine that opens is
  // always the latest release; the cached copy is only for when there is no
  // network. Asked past the browser's own cache too, which may still hold the
  // old page: the server answers "not modified" cheaply when nothing changed.
  // Everything else (fonts, sounds, the shelf) is served from the cache.
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('/index.html', clone));
        }
        return response;
      }).catch(() => caches.match('/index.html'))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        // Cache font files and audio files on first fetch
        if (response.ok && (event.request.url.includes('fonts.gstatic.com') || event.request.url.includes('fonts.googleapis.com') || event.request.url.includes('/audio/'))) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});
