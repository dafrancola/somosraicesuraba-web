// Lee los archivos de datos EN VIVO desde GitHub para que los cambios del
// panel se vean en segundos, con respaldo al archivo empaquetado en el build
// si GitHub no responde (resiliencia ante caídas).

import configLocal from '../data/config.json';
import fotosLocal from '../data/fotos.json';
import inicioLocal from '../data/inicio.json';
import fundacionLocal from '../data/fundacion.json';
import programasLocal from '../data/programas.json';
import eventosLocal from '../data/eventos.json';
import ayudarLocal from '../data/ayudar.json';
import encabezadosLocal from '../data/encabezados.json';

const locales: Record<string, unknown> = {
  config: configLocal,
  fotos: fotosLocal,
  inicio: inicioLocal,
  fundacion: fundacionLocal,
  programas: programasLocal,
  eventos: eventosLocal,
  ayudar: ayudarLocal,
  encabezados: encabezadosLocal,
};

// memoria por instancia para no golpear la API en cada visita
const cache = new Map<string, { datos: unknown; vence: number }>();
const TTL_MS = 10_000;

export async function datos<T = any>(nombre: string): Promise<T> {
  const ahora = Date.now();
  const enCache = cache.get(nombre);
  if (enCache && enCache.vence > ahora) return enCache.datos as T;

  const token = process.env.PANEL_GITHUB_TOKEN ?? import.meta.env.PANEL_GITHUB_TOKEN;
  if (token) {
    try {
      const r = await fetch(
        `https://api.github.com/repos/dafrancola/somosraicesuraba-web/contents/src/data/${nombre}.json?ref=main`,
        {
          headers: {
            authorization: `Bearer ${token}`,
            accept: 'application/vnd.github.raw+json',
            'user-agent': 'somosraicesuraba-web',
          },
          signal: AbortSignal.timeout(4000),
        },
      );
      if (r.ok) {
        const frescos = await r.json();
        cache.set(nombre, { datos: frescos, vence: ahora + TTL_MS });
        return frescos as T;
      }
    } catch {
      // GitHub caído o lento: seguimos con el respaldo del build
    }
  }
  return locales[nombre] as T;
}

export function cachePublico(headers: Headers) {
  // el CDN de Vercel sirve cacheado 10s y refresca en segundo plano
  headers.set('cache-control', 'public, s-maxage=10, stale-while-revalidate=600');
}
