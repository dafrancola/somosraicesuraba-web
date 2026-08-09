import 'piccolore';
import { j as decodeKey } from './chunks/astro/server_CC4e9188.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_59NUYD5t.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/David%20Franco/Proyectos/somosraicesuraba-web/","cacheDir":"file:///C:/Users/David%20Franco/Proyectos/somosraicesuraba-web/node_modules/.astro/","outDir":"file:///C:/Users/David%20Franco/Proyectos/somosraicesuraba-web/dist/","srcDir":"file:///C:/Users/David%20Franco/Proyectos/somosraicesuraba-web/src/","publicDir":"file:///C:/Users/David%20Franco/Proyectos/somosraicesuraba-web/public/","buildClientDir":"file:///C:/Users/David%20Franco/Proyectos/somosraicesuraba-web/dist/client/","buildServerDir":"file:///C:/Users/David%20Franco/Proyectos/somosraicesuraba-web/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"ayudar/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/ayudar.tP7Eo06v.css"}],"routeData":{"route":"/ayudar","isIndex":false,"type":"page","pattern":"^\\/ayudar\\/?$","segments":[[{"content":"ayudar","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/ayudar.astro","pathname":"/ayudar","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"contacto/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/ayudar.tP7Eo06v.css"}],"routeData":{"route":"/contacto","isIndex":false,"type":"page","pattern":"^\\/contacto\\/?$","segments":[[{"content":"contacto","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/contacto.astro","pathname":"/contacto","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"escritos/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/ayudar.tP7Eo06v.css"}],"routeData":{"route":"/escritos","isIndex":true,"type":"page","pattern":"^\\/escritos\\/?$","segments":[[{"content":"escritos","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/escritos/index.astro","pathname":"/escritos","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"fundacion/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/ayudar.tP7Eo06v.css"}],"routeData":{"route":"/fundacion","isIndex":false,"type":"page","pattern":"^\\/fundacion\\/?$","segments":[[{"content":"fundacion","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/fundacion.astro","pathname":"/fundacion","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"programas/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/ayudar.tP7Eo06v.css"}],"routeData":{"route":"/programas","isIndex":false,"type":"page","pattern":"^\\/programas\\/?$","segments":[[{"content":"programas","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/programas.astro","pathname":"/programas","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/ayudar.tP7Eo06v.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/oauth/callback","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/oauth\\/callback\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"oauth","dynamic":false,"spread":false}],[{"content":"callback","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/oauth/callback.ts","pathname":"/api/oauth/callback","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/oauth","isIndex":true,"type":"endpoint","pattern":"^\\/api\\/oauth\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"oauth","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/oauth/index.ts","pathname":"/api/oauth","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"site":"https://www.somosraicesuraba.org","base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["\u0000astro:content",{"propagation":"in-tree","containsHead":false}],["C:/Users/David Franco/Proyectos/somosraicesuraba-web/src/pages/escritos/[slug].astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/escritos/[slug]@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astrojs-ssr-virtual-entry",{"propagation":"in-tree","containsHead":false}],["C:/Users/David Franco/Proyectos/somosraicesuraba-web/src/pages/escritos/index.astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/escritos/index@_@astro",{"propagation":"in-tree","containsHead":false}],["C:/Users/David Franco/Proyectos/somosraicesuraba-web/src/pages/index.astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/index@_@astro",{"propagation":"in-tree","containsHead":false}],["C:/Users/David Franco/Proyectos/somosraicesuraba-web/src/pages/ayudar.astro",{"propagation":"none","containsHead":true}],["C:/Users/David Franco/Proyectos/somosraicesuraba-web/src/pages/contacto.astro",{"propagation":"none","containsHead":true}],["C:/Users/David Franco/Proyectos/somosraicesuraba-web/src/pages/fundacion.astro",{"propagation":"none","containsHead":true}],["C:/Users/David Franco/Proyectos/somosraicesuraba-web/src/pages/programas.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astro-page:src/pages/api/oauth/callback@_@ts":"pages/api/oauth/callback.astro.mjs","\u0000@astro-page:src/pages/api/oauth/index@_@ts":"pages/api/oauth.astro.mjs","\u0000@astro-page:src/pages/ayudar@_@astro":"pages/ayudar.astro.mjs","\u0000@astro-page:src/pages/contacto@_@astro":"pages/contacto.astro.mjs","\u0000@astro-page:src/pages/escritos/[slug]@_@astro":"pages/escritos/_slug_.astro.mjs","\u0000@astro-page:src/pages/escritos/index@_@astro":"pages/escritos.astro.mjs","\u0000@astro-page:src/pages/fundacion@_@astro":"pages/fundacion.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/programas@_@astro":"pages/programas.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_DREF7sEK.mjs","C:/Users/David Franco/Proyectos/somosraicesuraba-web/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_C7Fpizi_.mjs","C:\\Users\\David Franco\\Proyectos\\somosraicesuraba-web\\.astro\\content-assets.mjs":"chunks/content-assets_DleWbedO.mjs","C:\\Users\\David Franco\\Proyectos\\somosraicesuraba-web\\.astro\\content-modules.mjs":"chunks/content-modules_Dz-S_Wwv.mjs","\u0000astro:data-layer-content":"chunks/_astro_data-layer-content_Bl4shW3Y.mjs","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/ayudar.tP7Eo06v.css","/admin/config.yml","/admin/index.html","/images/escrito-1.jpg","/images/escrito-2.jpg","/images/escrito-3.jpg","/images/fundadora.jpg","/images/hero.jpg","/ayudar/index.html","/contacto/index.html","/escritos/index.html","/fundacion/index.html","/programas/index.html","/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"b4+Cjx8cx53DABQsBYjG4kcwdB8NoJNsHn8Ex7JQ6/A="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
