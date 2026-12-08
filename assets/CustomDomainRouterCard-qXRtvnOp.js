import{J as w,ah as f,r as c,j as e,i as l,y as x,z as h}from"./main-Y6plfeu4.js";import{C as y}from"./copy-Bolw2sWx.js";import{L as S}from"./loader-circle-iQX81XWY.js";import{S as _}from"./search-Cftznt-7.js";import{C as L}from"./circle-check-DBts7YGM.js";import{C as v}from"./circle-x-DBM0qjBy.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=w("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]),T=`// Wooow Invites — single router worker for custom domains.
//
// One worker serves every custom domain attached to it (Settings → Domains &
// Routes → Custom Domain). For each request it looks up which invitation the
// visited hostname belongs to, then applies exactly the same path rules as the
// per-domain workers: /, /save-the-date, /<lang>, /save-the-date-<lang>,
// /CategoryName, /<lang>/CategoryName and extra invitations at /<path>.
//
// The placeholders below are filled in by the admin "Copy router worker code"
// button — paste the copied code, not this template.
const ORIGIN = "https://__WOOOW_TARGET_HOST__";
const LOOKUP_URL = "__WOOOW_LOOKUP_URL__";
const OG_META_URL = "__WOOOW_OG_META_URL__";
const BASE_LANGS = ["__WOOOW_SUPPORTED_LANGS__"];

const FOUND_TTL_MS = 5 * 60 * 1000;
const MISSING_TTL_MS = 60 * 1000;
const MEMO_LIMIT = 2000;
const memo = new Map();

const own = (obj, key) =>
  obj && typeof obj === "object" && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : null;

async function categoryKey(path) {
  const data = new TextEncoder().encode("wooow-category:" + path.toLowerCase());
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function fetchRoute(host) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const resp = await fetch(LOOKUP_URL + "?host=" + encodeURIComponent(host), {
        headers: { accept: "application/json" },
      });
      if (resp.status === 404) return { found: false };
      if (resp.ok) {
        const cfg = await resp.json();
        if (cfg && typeof cfg.slug === "string" && cfg.slug) return { found: true, cfg };
      }
    } catch (e) {
      // retry once, then fall back to a stale copy (if any)
    }
  }
  return null;
}

async function loadRoute(host, ctx) {
  const now = Date.now();
  const hit = memo.get(host);
  if (hit && hit.exp > now) return hit.value;

  const cache = typeof caches !== "undefined" && caches.default ? caches.default : null;
  const cacheKey = "https://wooow-router.internal/route/" + encodeURIComponent(host);
  if (cache) {
    const cached = await cache.match(cacheKey).catch(() => null);
    if (cached) {
      const value = await cached.json().catch(() => null);
      if (value) {
        memo.set(host, { value, exp: now + MISSING_TTL_MS });
        return value;
      }
    }
  }

  const value = await fetchRoute(host);
  if (!value) return hit ? hit.value : null;

  const ttl = value.found ? FOUND_TTL_MS : MISSING_TTL_MS;
  if (memo.size >= MEMO_LIMIT) memo.clear();
  memo.set(host, { value, exp: now + ttl });
  if (cache) {
    const put = cache
      .put(
        cacheKey,
        new Response(JSON.stringify(value), {
          headers: { "content-type": "application/json", "cache-control": "max-age=" + ttl / 1000 },
        }),
      )
      .catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(put);
  }
  return value;
}

function notice(status, message) {
  const html =
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Wooow Invites</title></head>' +
    '<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;background:#faf7f2;color:#3d3528;text-align:center;padding:24px">' +
    "<p>" + message + "</p></body></html>";
  return new Response(html, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    const path = url.pathname;

    const route = await loadRoute(hostname.toLowerCase(), ctx);
    if (!route) return notice(503, "This invitation is temporarily unavailable. Please try again in a moment.");
    if (!route.found) return notice(404, "This invitation link isn&#39;t set up yet.");

    const cfg = route.cfg;
    const SLUG = cfg.slug;
    const INVITE_PATH = "/invite/" + SLUG;
    const STD_PATH = "/save-the-date/" + SLUG;
    const LANG_SLUGS = cfg.langSlugs || {};
    const CATEGORY_KEYS = cfg.categories || {};
    const EXTRA_INVITE_ROUTES = cfg.extraRoutes || {};
    const SUPPORTED_LANGS = new Set([...BASE_LANGS, ...Object.keys(LANG_SLUGS)]);

    const getLangSlug = (lang) => own(LANG_SLUGS, lang) || (SUPPORTED_LANGS.has(lang) ? SLUG + "-" + lang : null);
    const categoryIdIn = async (keys, segment) => {
      if (!segment || !keys || Object.keys(keys).length === 0) return null;
      return own(keys, await categoryKey(segment)) || null;
    };
    const categoryId = (segment) => categoryIdIn(CATEGORY_KEYS, segment);

    const ua = (request.headers.get("user-agent") || "").toLowerCase();
    const crawlers = [
      "whatsapp",
      "facebookexternalhit",
      "facebot",
      "twitterbot",
      "linkedinbot",
      "slackbot",
      "telegrambot",
      "discordbot",
    ];

    if (crawlers.some((c) => ua.includes(c))) {
      const lowerCrawlerPath = path.toLowerCase().replace(/\\/+$/, "") || "/";
      const crawlerFirstSeg = lowerCrawlerPath.replace(/^\\/+/, "").split("/")[0] || "";
      const extraCrawlerRoute = own(EXTRA_INVITE_ROUTES, crawlerFirstSeg);
      const isStd =
        path === "/save-the-date" ||
        path.startsWith("/save-the-date/") ||
        path.startsWith("/save-the-date-") ||
        !!(extraCrawlerRoute && lowerCrawlerPath.includes("/save-the-date"));
      const ogType = isStd ? "std" : "invite";
      const ogSlug = extraCrawlerRoute ? extraCrawlerRoute.slug : SLUG;
      const ogUrl =
        \`\${OG_META_URL}?slug=\${ogSlug}&domain=\${encodeURIComponent(hostname)}&type=\${ogType}&path=\${encodeURIComponent(path)}\`;

      const ogResp = await fetch(ogUrl, {
        headers: { "user-agent": request.headers.get("user-agent") || "" },
      });
      const ogBody = await ogResp.text();
      const ogHeaders = new Headers(ogResp.headers);
      // Force correct content-type so iMessage/WhatsApp render a link preview
      // instead of treating the response as a text document attachment.
      ogHeaders.set("content-type", "text/html; charset=utf-8");
      ogHeaders.delete("x-content-type-options");
      ogHeaders.delete("content-length");
      return new Response(ogBody, {
        status: ogResp.status,
        statusText: ogResp.statusText,
        headers: ogHeaders,
      });
    }

    // Paths that must pass through unchanged (app routes, assets, APIs).
    const PASSTHROUGH_PREFIXES = [
      "/invite/",
      "/save-the-date/",
      "/memories",
      "/bets",
      "/rsvp",
      "/auth",
      "/api/",
      "/functions/",
      "/assets/",
      "/static/",
      "/_",
      "/favicon",
      "/robots.txt",
      "/sitemap",
      "/manifest",
      "/sw.js",
      "/service-worker",
    ];
    const PASSTHROUGH_EXT = /\\.[a-z0-9]{2,5}(\\?|$)/i;

    const mapPath = async (rawPath) => {
      const p = rawPath.replace(/\\/+$/, "") || "/";
      const lower = p.toLowerCase();

      if (p === "/" || p === "") return INVITE_PATH;
      if (lower === "/save-the-date") return STD_PATH;

      // /<extra-path>[/<lang>|/save-the-date[-<lang>]] -> second invitation on this domain
      const extraSegments = lower.replace(/^\\/+/, "").split("/").filter(Boolean);
      const extraRoute = extraSegments.length > 0 ? own(EXTRA_INVITE_ROUTES, extraSegments[0]) : null;
      if (extraRoute) {
        const extraLangs = extraRoute.langSlugs || {};
        const rest = extraSegments.slice(1).join("/");
        if (!rest) return "/invite/" + extraRoute.slug;
        if (rest === "save-the-date") return "/save-the-date/" + extraRoute.slug;
        const extraStdLang = rest.match(/^save-the-date-([a-z]{2})$/);
        if (extraStdLang && own(extraLangs, extraStdLang[1])) {
          return "/save-the-date/" + own(extraLangs, extraStdLang[1]);
        }
        if (/^[a-z]{2}$/.test(rest) && own(extraLangs, rest)) {
          return "/invite/" + own(extraLangs, rest);
        }
        const restParts = extraSegments.slice(1);
        if (restParts.length === 1) {
          const id = await categoryIdIn(extraRoute.categories, restParts[0]);
          if (id) return "/invite/" + extraRoute.slug + "?cat=" + id;
        }
        if (restParts.length === 2 && own(extraLangs, restParts[0])) {
          const id = await categoryIdIn(extraRoute.categories, restParts[1]);
          if (id) return "/invite/" + own(extraLangs, restParts[0]) + "?cat=" + id;
        }
        return "/invite/" + extraRoute.slug;
      }

      // /<lang>/CategoryName -> /invite/<translated-slug>?cat=<id>
      const nestedCatMatch = lower.match(/^\\/([a-z]{2})\\/([^/]+)$/);
      const nestedLangSlug = nestedCatMatch ? getLangSlug(nestedCatMatch[1]) : null;
      const nestedCatId = nestedCatMatch ? await categoryId(nestedCatMatch[2]) : null;
      if (nestedLangSlug && nestedCatId) {
        return "/invite/" + nestedLangSlug + "?cat=" + nestedCatId;
      }

      // /<lang> -> /invite/<slug>
      const langMatch = lower.match(/^\\/([a-z]{2})$/);
      const langSlug = langMatch ? getLangSlug(langMatch[1]) : null;
      if (langSlug) return "/invite/" + langSlug;

      // /save-the-date-<lang> -> /save-the-date/<slug>
      const stdLangMatch = lower.match(/^\\/save-the-date-([a-z]{2})$/);
      const stdLangSlug = stdLangMatch ? getLangSlug(stdLangMatch[1]) : null;
      if (stdLangSlug) return "/save-the-date/" + stdLangSlug;

      // /CategoryName -> /invite/<slug>?cat=<id>
      const catId = await categoryId(p.replace(/^\\//, "").toLowerCase());
      if (catId) return INVITE_PATH + "?cat=" + catId;

      // Known app routes & static assets pass through unchanged
      if (PASSTHROUGH_PREFIXES.some((pref) => lower.startsWith(pref))) return rawPath;
      if (PASSTHROUGH_EXT.test(rawPath)) return rawPath;

      // Safety net: unknown paths never show the marketing site.
      return INVITE_PATH;
    };

    const targetPath = await mapPath(path);
    const targetUrl = ORIGIN + targetPath + (targetPath.includes("?") ? "" : url.search);
    const cleanPath = path.replace(/\\/+$/, "") || "/";
    const cleanLowerPath = cleanPath.toLowerCase();
    const cleanSegments = cleanPath.replace(/^\\/+|\\/+$/g, "").split("/").filter(Boolean);
    const isCategoryPath = cleanSegments.length === 1 && !!(await categoryId(cleanSegments[0].toLowerCase()));
    const isNestedCategoryPath =
      cleanSegments.length === 2 &&
      !!getLangSlug(cleanSegments[0].toLowerCase()) &&
      !!(await categoryId(cleanSegments[1].toLowerCase()));
    const cleanLangMatch = cleanLowerPath.match(/^\\/([a-z]{2})$/);
    const cleanStdLangMatch = cleanLowerPath.match(/^\\/save-the-date-([a-z]{2})$/);
    const isLanguagePath = !!(cleanLangMatch && getLangSlug(cleanLangMatch[1]));
    const isStdLanguagePath = !!(cleanStdLangMatch && getLangSlug(cleanStdLangMatch[1]));
    const isExtraPath = cleanSegments.length > 0 && !!own(EXTRA_INVITE_ROUTES, cleanSegments[0].toLowerCase());

    const headers = new Headers(request.headers);
    headers.set("X-Forwarded-Host", hostname);
    headers.delete("host");

    const newRequest = new Request(targetUrl, {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
      redirect: "follow",
    });

    const response = await fetch(newRequest);

    const newHeaders = new Headers(response.headers);
    newHeaders.delete("x-frame-options");
    newHeaders.delete("content-security-policy");
    newHeaders.delete("content-length");

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      let body = await response.text();
      // For clean category/language paths, keep the branded URL in the browser
      // so links like /es do not collapse back to /invite/<main-slug>.
      const shouldKeepBrandedPath =
        cleanPath === "/" ||
        cleanLowerPath === "/save-the-date" ||
        isCategoryPath ||
        isNestedCategoryPath ||
        isLanguagePath ||
        isStdLanguagePath ||
        isExtraPath;
      const browserPath = shouldKeepBrandedPath ? cleanPath : targetPath;
      const routeScript =
        "<script>(function(){var p=" +
        JSON.stringify(browserPath) +
        ';if(location.pathname!==p)history.replaceState(null,"",p+location.search+location.hash);})();<\/script>';
      body = body.replace("</head>", routeScript + "</head>");

      return new Response(body, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders,
      });
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  },
};
`,u="wooow-router",d="https://kdcyugwruypwrmtllswt.supabase.co/functions/v1",g=`${d}/custom-domain-route`;function O({targetHost:a="wooowinvites.lovable.app",lookupUrl:r=g,ogMetaUrl:t=`${d}/og-meta`}={}){const s=T.replace("__WOOOW_TARGET_HOST__",a).replace("__WOOOW_LOOKUP_URL__",r).replace("__WOOOW_OG_META_URL__",t).replace('["__WOOOW_SUPPORTED_LANGS__"]',JSON.stringify([...f])).replace(/\/\/ The placeholders below are filled in[^\n]*\n\/\/ button — paste the copied code, not this template\.\n/,"");if(s.includes("__WOOOW_"))throw new Error("Router worker template has unfilled placeholders");return s}async function P(a){const r=a.trim().toLowerCase().replace(/^https?:\/\//,"").split("/")[0];if(!r)return{status:"invalid"};try{const t=await fetch(`${g}?host=${encodeURIComponent(r)}`);if(t.status===404)return{status:"not_found"};if(t.status===400)return{status:"invalid"};if(!t.ok)return{status:"error",message:`Lookup failed (${t.status})`};const s=await t.json();return{status:"ok",slug:s.slug,extraPaths:Object.keys(s.extraRoutes??{}),languages:Object.keys(s.langSlugs??{})}}catch(t){return{status:"error",message:t instanceof Error?t.message:"Lookup failed"}}}function E(){const[a,r]=c.useState(""),[t,s]=c.useState(!1),[n,p]=c.useState(null),m=async()=>{const o=O();try{await navigator.clipboard.writeText(o),h.success("Router worker code copied")}catch{h.error("Copy failed — check console"),console.log(o)}},i=async()=>{if(!a.trim())return;s(!0);const o=await P(a);p({host:a.trim().toLowerCase(),value:o}),s(!1)};return e.jsxs("div",{className:"p-3 rounded-lg border border-primary/30 bg-primary/5 space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3 flex-wrap",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsxs("p",{className:"text-sm font-semibold flex items-center gap-1.5",children:[e.jsx(R,{className:"h-4 w-4 text-primary"}),"New custom URLs: use the router worker"]}),e.jsx("p",{className:"text-xs text-muted-foreground mt-0.5",children:"No new Cloudflare worker per domain. Existing domains keep their own workers."})]}),e.jsxs(l,{size:"sm",variant:"outline",className:"h-8 text-xs",onClick:m,children:[e.jsx(y,{className:"h-3 w-3 mr-1"})," Copy router worker code"]})]}),e.jsxs("ol",{className:"text-xs text-muted-foreground list-decimal pl-4 space-y-1",children:[e.jsxs("li",{children:["One time only: in Cloudflare create a worker named"," ",e.jsx("code",{className:"bg-background px-1 rounded font-mono",children:u})," and paste the router code. Re-copy it only if we add new invitation languages."]}),e.jsxs("li",{children:["For each new order: click ",e.jsx("strong",{children:"Assign"})," below with the customer's domain."]}),e.jsxs("li",{children:["In Cloudflare open ",e.jsx("code",{className:"bg-background px-1 rounded font-mono",children:u})," → Settings → Domains & Routes → Add → Custom Domain. Add both"," ",e.jsx("code",{className:"bg-background px-1 rounded font-mono",children:"www.example.com"})," and"," ",e.jsx("code",{className:"bg-background px-1 rounded font-mono",children:"example.com"}),"."]}),e.jsx("li",{children:"Check the domain here, then open it in a browser. Changes show within about 5 minutes."})]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsx(x,{value:a,onChange:o=>r(o.target.value),onKeyDown:o=>o.key==="Enter"&&i(),placeholder:"www.example.com",className:"h-8 text-xs flex-1 min-w-[160px]"}),e.jsxs(l,{size:"sm",variant:"secondary",className:"h-8 text-xs",onClick:i,disabled:t||!a.trim(),children:[t?e.jsx(S,{className:"h-3 w-3 mr-1 animate-spin"}):e.jsx(_,{className:"h-3 w-3 mr-1"}),"Check routing"]})]}),n&&e.jsx("div",{className:"text-xs flex items-start gap-1.5",children:n.value.status==="ok"?e.jsxs(e.Fragment,{children:[e.jsx(L,{className:"h-3.5 w-3.5 text-primary mt-0.5 shrink-0"}),e.jsxs("span",{children:[n.host," → ",e.jsxs("code",{className:"font-mono",children:["/invite/",n.value.slug]}),n.value.languages.length>0&&e.jsxs(e.Fragment,{children:[" · languages: ",n.value.languages.join(", ")]}),n.value.extraPaths.length>0&&e.jsxs(e.Fragment,{children:[" · extra paths: /",n.value.extraPaths.join(", /")]})]})]}):e.jsxs(e.Fragment,{children:[e.jsx(v,{className:"h-3.5 w-3.5 text-destructive mt-0.5 shrink-0"}),e.jsxs("span",{children:[n.value.status==="not_found"&&`${n.host} isn't assigned to any invitation yet — click Assign first.`,n.value.status==="invalid"&&"That doesn't look like a domain.",n.value.status==="error"&&n.value.message]})]})})]})}export{E as C};
