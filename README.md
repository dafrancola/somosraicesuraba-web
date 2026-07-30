# Somos Raíces Urabá — sitio web

Sitio de la **Fundación Somos Raíces Urabá** (NIT 901059855-3).
Astro + Tailwind + Sveltia CMS. La fundadora publica sus escritos desde `/admin` sin tocar código.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # desarrollo en http://localhost:4321
npm run cms        # (en otra terminal) backend local del panel /admin
npm run build      # build de producción en dist/
```

## Estructura

- `src/content/escritos/` — los escritos del blog (markdown, los crea el CMS)
- `src/data/config.json` — datos de contacto y redes (editable desde el CMS)
- `public/admin/` — panel de administración (Sveltia CMS)

## Deploy (pendiente)

1. Crear repo en GitHub y actualizar `backend.repo` en `public/admin/config.yml`
2. Conectar a Cloudflare Pages (build: `npm run build`, output: `dist`)
3. Apuntar `somosraicesuraba.org` a Cloudflare
4. Configurar auth de Sveltia (GitHub OAuth) para el acceso de la fundadora
