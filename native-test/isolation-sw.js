// Only applies isolation to the local compatibility test document.
// No cross-origin requests are intercepted or relayed.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 const scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||event.request.mode!=='navigate'||url.origin!==scope.origin||!(url.pathname===scope.pathname||url.pathname===scope.pathname+'index.html'))return;
 event.respondWith((async()=>{
  const response=await fetch(event.request);
  if(!response.ok||response.redirected)return response;
  const headers=new Headers(response.headers);
  headers.set('Cross-Origin-Opener-Policy','same-origin');
  headers.set('Cross-Origin-Embedder-Policy','require-corp');
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
 })());
});