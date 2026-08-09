import type { APIRoute } from 'astro';

export const prerender = false;

// Recibe el código de GitHub, lo cambia por un token y se lo entrega al panel
export const GET: APIRoute = async ({ url }) => {
  const code = url.searchParams.get('code');
  const clientId = import.meta.env.OAUTH_GITHUB_CLIENT_ID;
  const clientSecret = import.meta.env.OAUTH_GITHUB_CLIENT_SECRET;

  let payload: string;
  if (!code || !clientId || !clientSecret) {
    payload = `authorization:github:error:${JSON.stringify({ error: 'Configuración incompleta' })}`;
  } else {
    try {
      const res = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
      });
      const data = await res.json();
      payload = data.error
        ? `authorization:github:error:${JSON.stringify(data)}`
        : `authorization:github:success:${JSON.stringify({ token: data.access_token, provider: 'github' })}`;
    } catch (e) {
      payload = `authorization:github:error:${JSON.stringify({ error: String(e) })}`;
    }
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

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
};
