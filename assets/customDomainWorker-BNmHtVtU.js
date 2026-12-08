import{ah as f}from"./main-Y6plfeu4.js";const v=[...f];function n(a){return a.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"").replace(/^[\s\-]+|[\s\-]+$/g,"")}function C({eventSlug:a,customDomain:y,languages:l,languageSlugs:s,categories:g,extraRoutes:i,targetHost:h="wooowinvites.lovable.app"}){const r=Array.from(new Set([...l??[],...Object.keys(s??{})].filter(Boolean))),o=r[0],u=e=>(s==null?void 0:s[e])||`${a}-${e}`,d=r.map(e=>`      "${e}": "${u(e)}"`).join(`,
`),p=Array.from(new Set([...v,...r])),w=(g??[]).filter(e=>n(e.name)).map(e=>`      "${n(e.name).toLowerCase()}": "${e.id}"`).join(`,
`),S=(i??[]).filter(e=>e.path&&e.slug).map(e=>{const P=Array.from(new Set([...e.languages??[],...Object.keys(e.languageSlugs??{})].filter(Boolean))),L=t=>{var c;return((c=e.languageSlugs)==null?void 0:c[t])||`${e.slug}-${t}`},R=P.map(t=>`        "${t}": "${L(t)}"`).join(`,
`),T=(e.categories??[]).filter(t=>n(t.name)).map(t=>`        "${n(t.name).toLowerCase()}": "${t.id}"`).join(`,
`);return`    "${e.path.toLowerCase()}": {
      slug: "${e.slug}",
      langSlugs: {
${R}
      },
      categories: {
${T}
      },
    }`}).join(`,
`),m=o?`      // Primary language: ${o}`:"";return`const ORIGIN = "https://${h}";
const INVITE_PATH = "/invite/${a}";
const STD_PATH = "/save-the-date/${a}";
const SLUG = "${a}";
const SUPPORTED_LANGS = new Set(${JSON.stringify(p)});

// Language code -> invitation slug. Keep this in sync with events.language_slugs.
const LANG_SLUGS = {
${d}
};

// Category path -> category ID. Clean category names (lowercased, spaces/special chars removed).
const CATEGORY_PATHS = {
${w}
};

// Extra invitations served at a path on this domain (second event, same domain).
// e.g. /wedding -> /invite/<slug>, /wedding/es -> /invite/<slug>-es,
// /wedding/save-the-date -> /save-the-date/<slug>.
const EXTRA_INVITE_ROUTES = {
${S}
};

const getLangSlug = (lang) => LANG_SLUGS[lang] || (SUPPORTED_LANGS.has(lang) ? SLUG + "-" + lang : null);

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    const path = url.pathname;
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
      const extraCrawlerRoute = EXTRA_INVITE_ROUTES[crawlerFirstSeg];
      const isStd =
        path === "/save-the-date" ||
        path.startsWith("/save-the-date/") ||
        path.startsWith("/save-the-date-") ||
        !!(extraCrawlerRoute && lowerCrawlerPath.includes("/save-the-date"));
      const ogType = isStd ? "std" : "invite";
      const ogSlug = extraCrawlerRoute ? extraCrawlerRoute.slug : SLUG;
      const ogUrl =
        \`https://kdcyugwruypwrmtllswt.supabase.co/functions/v1/og-meta?slug=\${ogSlug}&domain=\${encodeURIComponent(hostname)}&type=\${ogType}&path=\${encodeURIComponent(path)}\`;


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
    // Anything not matched here AND not a known language route will fall
    // back to the primary invite path so unknown URLs never leak to the
    // Lovable homepage.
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

    const mapPath = (rawPath) => {
${m}
      // Normalise trailing slash + case for matching
      let p = rawPath.replace(/\\/+$/, "") || "/";
      const lower = p.toLowerCase();

      if (p === "/" || p === "") return INVITE_PATH;
      if (lower === "/save-the-date") return STD_PATH;

      // /<extra-path>[/<lang>|/save-the-date[-<lang>]] -> second invitation on this domain
      const extraSegments = lower.replace(/^\\/+/, "").split("/").filter(Boolean);
      const extraRoute = extraSegments.length > 0 ? EXTRA_INVITE_ROUTES[extraSegments[0]] : null;
      if (extraRoute) {
        const rest = extraSegments.slice(1).join("/");
        if (!rest) return "/invite/" + extraRoute.slug;
        if (rest === "save-the-date") return "/save-the-date/" + extraRoute.slug;
        const extraStdLang = rest.match(/^save-the-date-([a-z]{2})$/);
        if (extraStdLang && extraRoute.langSlugs[extraStdLang[1]]) {
          return "/save-the-date/" + extraRoute.langSlugs[extraStdLang[1]];
        }
        if (/^[a-z]{2}$/.test(rest) && extraRoute.langSlugs[rest]) {
          return "/invite/" + extraRoute.langSlugs[rest];
        }
        // /<extra-path>/CategoryName and /<extra-path>/<lang>/CategoryName
        const restParts = extraSegments.slice(1);
        if (restParts.length === 1 && extraRoute.categories[restParts[0]]) {
          return "/invite/" + extraRoute.slug + "?cat=" + extraRoute.categories[restParts[0]];
        }
        if (restParts.length === 2 && extraRoute.langSlugs[restParts[0]] && extraRoute.categories[restParts[1]]) {
          return "/invite/" + extraRoute.langSlugs[restParts[0]] + "?cat=" + extraRoute.categories[restParts[1]];
        }
        return "/invite/" + extraRoute.slug;
      }

      // /<lang>/CategoryName -> /invite/<translated-slug>?cat=<id>
      const nestedCatMatch = lower.match(/^\\/([a-z]{2})\\/([^/]+)$/);
      const nestedLangSlug = nestedCatMatch ? getLangSlug(nestedCatMatch[1]) : null;
      const nestedCatId = nestedCatMatch ? CATEGORY_PATHS[nestedCatMatch[2].toLowerCase()] : null;
      if (nestedLangSlug && nestedCatId) {
        return "/invite/" + nestedLangSlug + "?cat=" + nestedCatId;
      }

      // /<lang> -> /invite/<slug>
      const langMatch = lower.match(/^\\/([a-z]{2})$/);
      const langSlug = langMatch ? getLangSlug(langMatch[1]) : null;
      if (langSlug) {
        return "/invite/" + langSlug;
      }

      // /save-the-date-<lang> -> /save-the-date/<slug>
      const stdLangMatch = lower.match(/^\\/save-the-date-([a-z]{2})$/);
      const stdLangSlug = stdLangMatch ? getLangSlug(stdLangMatch[1]) : null;
      if (stdLangSlug) {
        return "/save-the-date/" + stdLangSlug;
      }

      // /CategoryName -> /invite/<slug>?cat=<id>
      const catPath = p.replace(/^\\//, "").toLowerCase();
      if (CATEGORY_PATHS[catPath]) {
        return INVITE_PATH + "?cat=" + CATEGORY_PATHS[catPath];
      }

      // Known app routes & static assets pass through unchanged
      if (PASSTHROUGH_PREFIXES.some((pref) => lower.startsWith(pref))) return rawPath;
      if (PASSTHROUGH_EXT.test(rawPath)) return rawPath;

      // Safety net: unknown path on a custom domain should never show the
      // Lovable marketing site — send it to the invitation instead.
      return INVITE_PATH;
    };


    const targetPath = mapPath(path);
    const targetUrl = ORIGIN + targetPath + (targetPath.includes("?") ? "" : url.search);
    const cleanPath = path.replace(/\\/+$/, "") || "/";
    const cleanLowerPath = cleanPath.toLowerCase();
    const cleanSegments = cleanPath.replace(/^\\/+|\\/+$/g, "").split("/").filter(Boolean);
    const categoryPath = cleanSegments.length === 1 ? cleanSegments[0].toLowerCase() : "";
    const isCategoryPath = !!CATEGORY_PATHS[categoryPath];
    const isNestedCategoryPath = cleanSegments.length === 2 && !!getLangSlug(cleanSegments[0].toLowerCase()) && !!CATEGORY_PATHS[cleanSegments[1].toLowerCase()];
    const cleanLangMatch = cleanLowerPath.match(/^\\/([a-z]{2})$/);
    const cleanStdLangMatch = cleanLowerPath.match(/^\\/save-the-date-([a-z]{2})$/);
    const isLanguagePath = !!(cleanLangMatch && getLangSlug(cleanLangMatch[1]));
    const isStdLanguagePath = !!(cleanStdLangMatch && getLangSlug(cleanStdLangMatch[1]));
    const isExtraPath = cleanSegments.length > 0 && !!EXTRA_INVITE_ROUTES[cleanSegments[0].toLowerCase()];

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
      const routeScript = '<script>(function(){var p=' + JSON.stringify(browserPath) + ';if(location.pathname!==p)history.replaceState(null,"",p+location.search+location.hash);})();<\/script>';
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
`}export{C as g};
