const prefix = 'range-' + self.registration.scope + '-'
const name = prefix + 'BUILD_VERSION'
const files = BUILD_FILES
const urls = new Set(files.map((file) => new URL(file, self.registration.scope).href))

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(name).then((cache) =>
    cache.addAll(files.map((file) => new Request(file, { cache: 'reload' })))))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((key) => key.startsWith(prefix) && key !== name).map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(name)
      return (await cache.match('./index.html')) || fetch(request)
    })())
  } else if (urls.has(request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(name)
      return (await cache.match(request)) || fetch(request)
    })())
  }
})
