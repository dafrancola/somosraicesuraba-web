export { renderers } from '../../../renderers.mjs';

const prerender = false;
const GET = async ({ url }) => {
  url.searchParams.get("code");
  let payload;
  {
    payload = `authorization:github:error:${JSON.stringify({ error: "Configuración incompleta" })}`;
  }
  const html = `<!doctype html>
<html><body><p>Autenticando…</p><script>
(function () {
  function receiveMessage(e) {
    window.opener.postMessage(${JSON.stringify(payload)}, e.origin);
    window.removeEventListener('message', receiveMessage, false);
  }
  window.addEventListener('message', receiveMessage, false);
  window.opener.postMessage('authorizing:github', '*');
})();
</script></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
