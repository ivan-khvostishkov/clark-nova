// Single source of the release version. Bump VERSION on every release: it is
// the cache name suffix, so changing it is what makes clients drop the old
// bundle. The build workflow and the About dialog both read it back from here,
// so it must stay a plain quoted literal on one line.
const VERSION = '583';
const CACHE_PREFIX = 'clark-nova-v';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  // The blank sheet. Precached rather than fetched on demand: it is the paper
  // the machine starts with, and without it the first sheet comes up bare.
  '/paper/blank-portrait.png',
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
  '/paper/samples/sanskrit-rigveda.about.txt',
  '/paper/samples/sanskrit-gita.txt',
  '/paper/samples/sanskrit-gita.about.txt',
  '/paper/samples/cuneiform-gilgamesh.txt',
  '/paper/samples/cuneiform-gilgamesh.about.txt',
  '/paper/samples/cuneiform-hammurabi.txt',
  '/paper/samples/cuneiform-hammurabi.about.txt',
  '/paper/samples/greek-iliad.txt',
  '/paper/samples/greek-iliad.about.txt',
  '/paper/samples/greek-revelation.txt',
  '/paper/samples/greek-revelation.about.txt',
  '/paper/samples/hebrew-genesis.txt',
  '/paper/samples/hebrew-genesis.about.txt',
  '/paper/samples/arabic-fatiha.txt',
  '/paper/samples/arabic-fatiha.about.txt',
  '/paper/samples/georgian-rustaveli.txt',
  '/paper/samples/georgian-rustaveli.about.txt',
  '/paper/samples/egyptian-book-of-the-dead-ani.txt',
  '/paper/samples/egyptian-book-of-the-dead-ani.about.txt',
  '/paper/samples/linear-b-pylos-tripods.txt',
  '/paper/samples/linear-b-pylos-tripods.about.txt',
  '/paper/samples/linear-a-libation.txt',
  '/paper/samples/linear-a-libation.about.txt',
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
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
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
