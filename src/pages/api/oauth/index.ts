import type { APIRoute } from 'astro';

export const prerender = false;

// Login sencillo para el panel: la fundadora entra con una contraseña,
// sin saber que por debajo existe GitHub. El servidor valida la clave
// (PANEL_PASSWORD) y le entrega a Sveltia el token de contenido
// (PANEL_GITHUB_TOKEN) mediante el handshake estándar de Decap/Sveltia.

const paginaLogin = (error = '') => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Panel · Somos Raíces Urabá</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    min-height: 100vh; display: grid; place-items: center;
    font-family: 'Segoe UI', system-ui, sans-serif;
    background: linear-gradient(160deg, #112d1e, #294b35);
  }
  .caja {
    background: #f7f4e6; border-radius: 18px; padding: 40px 36px;
    width: min(92vw, 380px); text-align: center;
    box-shadow: 0 20px 60px rgba(0,0,0,.35);
  }
  .logo {
    width: 54px; height: 54px; margin: 0 auto 14px; border-radius: 50%;
    border: 2px solid #294b35; display: grid; place-items: center;
    font-family: Georgia, serif; font-size: 26px; color: #294b35;
  }
  h1 { font-family: Georgia, serif; font-size: 22px; color: #1c2720; margin-bottom: 4px; }
  p { color: #5c675d; font-size: 14px; margin-bottom: 22px; }
  input {
    width: 100%; padding: 13px 14px; font-size: 16px;
    border: 1.5px solid #dbd8c9; border-radius: 10px; background: #fff;
    outline: none; text-align: center;
  }
  input:focus { border-color: #d4a14a; }
  button {
    width: 100%; margin-top: 14px; padding: 13px; font-size: 16px; font-weight: 600;
    background: #d4a14a; color: #2c2213; border: 0; border-radius: 999px; cursor: pointer;
  }
  button:hover { filter: brightness(1.06); }
  .error { color: #b3261e; font-size: 14px; margin-top: 12px; }
</style>
</head>
<body>
  <form class="caja" method="post">
    <div class="logo">R</div>
    <h1>Somos Raíces Urabá</h1>
    <p>Panel de la fundación · escribe tu contraseña</p>
    <input type="password" name="clave" placeholder="Contraseña" autofocus required autocomplete="current-password" />
    <button type="submit">Entrar a mi panel</button>
    ${error ? `<div class="error">${error}</div>` : ''}
  </form>
</body>
</html>`;

const html = (cuerpo: string, status = 200) =>
  new Response(cuerpo, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });

export const GET: APIRoute = () => html(paginaLogin());

const ORIGENES_PERMITIDOS = [
  'https://www.somosraicesuraba.org',
  'https://somosraicesuraba.org',
  'https://somosraicesuraba-web.vercel.app',
];

export const POST: APIRoute = async ({ request }) => {
  const origen = request.headers.get('origin');
  if (origen && !ORIGENES_PERMITIDOS.includes(origen)) {
    return new Response('Origen no permitido', { status: 403 });
  }
  const datos = await request.formData();
  const clave = String(datos.get('clave') ?? '');
  // process.env: valor en tiempo de ejecución en Vercel (import.meta.env se congela en el build)
  const esperada = process.env.PANEL_PASSWORD ?? import.meta.env.PANEL_PASSWORD;
  const token = process.env.PANEL_GITHUB_TOKEN ?? import.meta.env.PANEL_GITHUB_TOKEN;

  // freno sencillo contra intentos automatizados
  await new Promise((r) => setTimeout(r, 900));

  if (!esperada || !token) {
    // diagnóstico seguro: solo NOMBRES de variables, jamás valores
    const clavesPanel = Object.keys(process.env).filter((k) => k.includes('PANEL')).join(',') || 'ninguna';
    const faltan = [!esperada && 'PANEL_PASSWORD', !token && 'PANEL_GITHUB_TOKEN'].filter(Boolean).join(' y ');
    return html(`<p style="font-family:sans-serif">DIAG-v3 · faltan: ${faltan} · visibles: ${clavesPanel}</p>`, 500);
  }
  if (clave !== esperada) {
    return html(paginaLogin('Contraseña incorrecta, intenta de nuevo'), 401);
  }

  const payload = `authorization:github:success:${JSON.stringify({ token, provider: 'github' })}`;
  return html(`<!doctype html>
<html><body style="font-family:sans-serif;display:grid;place-items:center;min-height:100vh;background:#112d1e;color:#f7f4e6">
<p>Entrando a tu panel…</p>
<script>
(function () {
  function responder(e) {
    window.opener.postMessage(${JSON.stringify(payload)}, e.origin);
    window.removeEventListener('message', responder, false);
  }
  window.addEventListener('message', responder, false);
  window.opener.postMessage('authorizing:github', '*');
})();
</script></body></html>`);
};
