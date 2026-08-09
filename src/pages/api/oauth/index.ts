import type { APIRoute } from 'astro';

export const prerender = false;

// Inicia el login con GitHub para el panel /admin (Sveltia CMS)
export const GET: APIRoute = ({ redirect }) => {
  const clientId = import.meta.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) {
    return new Response('Falta configurar OAUTH_GITHUB_CLIENT_ID en Vercel', { status: 500 });
  }
  const auth = new URL('https://github.com/login/oauth/authorize');
  auth.searchParams.set('client_id', clientId);
  auth.searchParams.set('scope', 'repo,user');
  auth.searchParams.set('state', crypto.randomUUID());
  return redirect(auth.toString(), 302);
};
