// Service worker de l'app Topònims de Sapeira.
// Si canvies aquest fitxer, puja el número de VERSIO.
const VERSIO = 'sapeira-v2';
const APP = VERSIO + '-app';
const TESSELES = 'sapeira-tesseles';
const MAX_TESSELES = 4000;

const LOCALS = ['./', 'index.html', 'toponims.geojson', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const EXTERNS = [
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(APP);
    await c.addAll(LOCALS);
    await Promise.all(EXTERNS.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== APP && k !== TESSELES) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Primer la xarxa (per rebre les actualitzacions); si no n'hi ha, la còpia desada.
async function xarxaPrimer(req) {
  const c = await caches.open(APP);
  try {
    const r = await fetch(req, { cache: 'no-cache' });
    if (r.ok) c.put(req, r.clone());
    return r;
  } catch (err) {
    return (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? c.match('index.html') : Response.error());
  }
}

// Primer la còpia desada (llibreries, fonts i tesseles del mapa).
async function copiaPrimer(req, nom, maxim) {
  const c = await caches.open(nom);
  const hi = await c.match(req);
  if (hi) return hi;
  try {
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') {
      await c.put(req, r.clone());
      if (maxim) retalla(c, maxim);
    }
    return r;
  } catch (err) {
    return Response.error();
  }
}

async function retalla(c, maxim) {
  const k = await c.keys();
  for (let i = 0; i < k.length - maxim; i++) await c.delete(k[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) { e.respondWith(xarxaPrimer(req)); return; }
  if (u.hostname === 'cdnjs.cloudflare.com' || u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(copiaPrimer(req, APP)); return;
  }
  if (u.hostname === 'geoserveis.icgc.cat') { e.respondWith(copiaPrimer(req, TESSELES, MAX_TESSELES)); return; }
  // Cadastre i la resta: sempre de la xarxa.
});
