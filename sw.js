const version = '6K6cJm75L8yhwsU7h7X7cXjYvYFD97dQgaZa8L3Ws4I='
const assets = [
  [
    "assets/index-BYuNnVrX.js",
    "sha256-/rUqhQ/k3gFAk6zMrknWcvCfzUv7M1k+VzGCq9HY8B8="
  ],
  [
    "assets/index-F1pB0gVB.css",
    "sha256-IgjkBZ2+ZE+JRFtvQ3YN53l+ni2uBNJIU6iIh3bBObY="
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
    "sha256-peIu4vV6PTmK2qYhAXk7BO8UUYbWhJvdEKg1DPshJXw="
  ],
  [
    "manifest.json",
    "sha256-gB3WCsXKQHIpSYO0xRdsYXVHInbzF5PwVPuUXL/yLik="
  ],
  [
    "nunito-latin-700-normal.woff2",
    "sha256-+okwC5u7O9D2DWmRqgVZZdmOLMyie/hoj+DDnNx5aEY="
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
