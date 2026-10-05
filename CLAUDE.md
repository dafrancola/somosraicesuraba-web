# Somos Raíces Urabá — sitio web

**Qué es:** sitio web de la Fundación Somos Raíces Urabá (FUNDARAICES, NIT 901059855-3) con blog "Escritos", sección "Momentos" y panel `/admin` de autogestión.
**Para quién:** la fundación y su fundadora (Ester Fany Arias Quintero, coach y escritora), que publica sin tocar código. Proyecto personal/pro bono de David.
**Stack:** Astro + Tailwind + Sveltia CMS (git-based), adapter `@astrojs/vercel`, desplegado en Vercel; dominios en Hostinger.
**Estado:** en producción en https://www.somosraicesuraba.org (deploy automático desde main). Nota: la sección "Deploy (pendiente)" del README está desactualizada (se usó Vercel, no Cloudflare).

## Contexto de sesiones anteriores
_Resumen de conversaciones previas de Claude Code (hasta 2026-09-08 de la más reciente). Lo más reciente primero._

### Qué se hizo
- 2026-09-08: sección "Momentos" (`/momentos`): la fundadora pega el enlace de una publicación de Instagram/TikTok/Facebook/YouTube desde el panel y aparece incrustada (colección `momentos`, detección de proveedor y embed oficial).
- 2026-09-08: login del panel cambiado a contraseña simple sin GitHub visible: `/api/oauth` valida `PANEL_PASSWORD` y entrega `PANEL_GITHUB_TOKEN` a Sveltia; validación de Origin propia (el checkOrigin de Astro daba 403 detrás del proxy de Vercel); lectura de `process.env` en runtime; se agregó un diagnóstico temporal de variables.
- 2026-09-08: cuenta GitHub de la fundación `fundacion-cpu` creada y agregada como colaboradora. Google Workspace (prueba de 14 días, vence ~2026-09-22) con dominio propio: TXT de verificación, MX y SPF vía integración Hostinger, DKIM publicado manualmente; correo `fundacion@somosraicesuraba.org`.
- 2026-08-17: secreto OAuth configurado en Vercel; `.env.example` agregado. Prueba del panel bloqueada ese día por caída global de GitHub.
- 2026-08-09: contenido real (historia, misión, visión 2035, valores, 5 líneas de programas, eventos, cómo ayudar): páginas `/fundacion`, `/programas`, `/ayudar`. Repo `dafrancola/somosraicesuraba-web` creado; deploy en Vercel (cuenta dafrancola1, plan Hobby). Diseño de v0.dev replicado 1:1 en Astro; fotos de v0 (generadas por IA) integradas; 3 escritos de muestra. Panel: logo, portada y foto de la fundadora editables. DNS en Hostinger: A @ → 76.76.21.21, CNAME www → cname.vercel-dns.com (3 dominios); .org principal con SSL, .com/.online redirigen. Login con GitHub OAuth (`/api/oauth`, `/api/oauth/callback`); `.vercel/` excluido.
- 2026-07-30: compra (por el usuario) de somosraicesuraba.org/.com/.online en Hostinger; proyecto creado (Astro + Tailwind, blog markdown, contacto, `/admin` con Sveltia); fix de fechas UTC.
- 2026-07-28: validado el nombre en RUES (Cámara de Comercio de Urabá, activa) y disponibilidad de dominios.

### Decisiones tomadas
- Astro + Tailwind + Sveltia CMS en Vercel; el dominio sigue registrado en Hostinger (solo el DNS apunta a Vercel).
- Cuenta GitHub propia para la fundación (no la de David); la fundadora entra solo con contraseña.
- Redes sociales: solo "Momentos" por enlace (sin Facebook Page Plugin).
- Correo con Google Workspace (usuario genérico `fundacion@`); aplicar a Google for Nonprofits.
- Diseño: paleta forest #294b35 / forest-deep #112d1e / cream #f7f4e6 / gold #d4a14a + acento terracota #c2622a; Playfair Display + Source Sans 3; cero emojis.

### Pendientes
- Confirmar que el login del panel con contraseña abre "Mis escritos" (la prueba final no quedó confirmada).
- Borrar el diagnóstico temporal de variables si sigue en el código.
- Seguridad: rotar el secreto OAuth de GitHub (expuesto en el chat del 2026-08-17); activar 2FA en Vercel y en `fundacion-cpu`.
- Google Workspace: aplicar a Google for Nonprofits o decidir pagar/cancelar (la prueba vencía ~2026-09-22); confirmar verificación DKIM.
- Reemplazar el retrato y las fotos generadas por IA por fotos reales; poner links reales de Facebook/Instagram.
- Actualizar la sección "Deploy" del README.

### Datos clave
- Producción: https://www.somosraicesuraba.org (.com y .online redirigen); panel `/admin`; Vercel proyecto `dafrancola1/somosraicesuraba-web`, también somosraicesuraba-web.vercel.app; rama `main` con deploy automático.
- Variables en Vercel (sin valores en el repo): `OAUTH_GITHUB_CLIENT_ID`, `OAUTH_GITHUB_CLIENT_SECRET`, `PANEL_GITHUB_TOKEN` (token classic con scope repo de `fundacion-cpu`), `PANEL_PASSWORD`.
- Contenido: `src/content/escritos/`, colección `momentos`, `src/data/config.json`, `public/admin/config.yml`.
- Ruta original del proyecto: `C:\Users\David Franco\proyectos\somosraicesuraba-web`. Memoria de Claude: `fundacion-somos-raices-uraba.md` en la carpeta de memoria del proyecto "Hoja de vida".
- Ojo: el autollenado de Chrome usaba datos de Tramisalud (otra empresa de David).
