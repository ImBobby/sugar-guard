const version = 'a5tLd3p9bEDi/zcYnRZE5mYEoLcPjttXm/I/MglMDZA='
const assets = [
  [
    "assets/index-COpP6ujE.css",
    "sha256-pSzPJHBDpNRJTs4tWB1uTdtD3Vq7XP3s9QlJvYr2088="
  ],
  [
    "assets/index-DAUCzAjp.js",
    "sha256-seXQ5f2rkvJiSdau2QhQ8ZsL5Dv9xEABn3OSR//ixTE="
  ],
  [
    "fredoka-latin-700-normal.woff2",
    "sha256-7mG0isq0L8/uThw5iwO7rn4J0b6EcXecRAqX3IURjBY="
  ],
  [
    "icons/apple-touch-icon.png",
    "sha256-JBJ6t345Yt4EtB5Cc7nYggbmezr9j33XG7MbbjMi8rE="
  ],
  [
    "icons/icon-192.png",
    "sha256-E/7z1JomGLA/zcb5mxCXY/O8zX/E6+6x2xr2eQce6rk="
  ],
  [
    "icons/icon-512.png",
    "sha256-ekUSW/Peck8JeiNO4sTd9rxdIlTPqMmwidOeblL91kw="
  ],
  [
    "icons/maskable-512.png",
    "sha256-g36ywhAFjIN4SaAC2AnUtp+EMTSEiE0Y6jdh0DE71P4="
  ],
  [
    "index.html",
    "sha256-DK4c/IrgeT3n5YK3zdouA3gT0gAfGTrBXt8fDzlNcDQ="
  ],
  [
    "manifest.json",
    "sha256-gB3WCsXKQHIpSYO0xRdsYXVHInbzF5PwVPuUXL/yLik="
  ],
  [
    "nunito-latin-700-normal.woff2",
    "sha256-+okwC5u7O9D2DWmRqgVZZdmOLMyie/hoj+DDnNx5aEY="
  ],
  [
    "sounds.pack",
    "sha256-RgfuIIoPQnEmABmTuSNDbervhC6PoEyvyvvNWogXCnM="
  ]
]

// The production build supplies version and assets. Keep other Pages apps' caches intact.
const prefix = 'sugar-guard-'
const cacheName = prefix + version
const scope = self.registration.scope
const urls = new Set(assets.map(([path]) => new URL(path, scope).href))

self.addEventListener('install', (event) => {
  // A stale or incomplete deployment must never replace the last playable build.
  const requests = assets.map(([path, integrity]) =>
    new Request(new URL(path, scope), { cache: 'reload', integrity }),
  )
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(requests)))
})

// Let active games close before switching to a new build.
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith(prefix) && key !== cacheName)
      .map((key) => caches.delete(key)),
  )))
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return

  const url = new URL(request.url)
  if (request.mode === 'navigate') {
    url.search = ''
    url.hash = ''
    if (url.href === scope) url.pathname += 'index.html'
  }
  if (!urls.has(url.href)) return
  event.respondWith(
    caches.match(url.href, { cacheName }).then((hit) => hit || fetch(request)),
  )
})
