/* Service worker minimal: hanya agar Chrome menawarkan "Pasang aplikasi". Tidak menyimpan cache apa pun. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){e.respondWith(fetch(e.request).catch(function(){return new Response("Tidak ada koneksi internet.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})}))});
