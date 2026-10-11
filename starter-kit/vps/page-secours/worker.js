// Page de secours : passe chaque requête au VPS ; si le VPS ne répond pas,
// affiche une page de maintenance propre au lieu de l'erreur brute de Cloudflare.
// Seules les pages HTML sont remplacées : les API et webhooks gardent leur vraie erreur
// (Chariow, Google, etc. réessaient alors d'eux-mêmes).

const DOWN = new Set([502, 503, 504, 520, 521, 522, 523, 524, 525, 526, 530]);

const SITES = {
  "certifstudio.terravidhal.me": { name: "Certifstudio", lang: "fr" },
  "cvmalin.terravidhal.me": { name: "CVMalin", lang: "fr" },
  "blockforge.terravidhal.me": { name: "Blockforge", lang: "en" },
};

const TEXT = {
  fr: {
    title: "Maintenance en cours",
    body: "Le site est momentanément indisponible. Nous sommes prévenus et il revient dans quelques minutes.",
    retry: "Réessayer",
    note: "Vos données ne sont pas affectées.",
  },
  en: {
    title: "Back in a few minutes",
    body: "The site is temporarily unavailable. We have been alerted and it will be back shortly.",
    retry: "Try again",
    note: "Your data is safe.",
  },
};

function page(host) {
  const site = SITES[host] ?? { name: host, lang: "fr" };
  const t = TEXT[site.lang];
  return `<!doctype html><html lang="${site.lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${site.name} · ${t.title}</title>
<style>
:root{color-scheme:light dark;--bg:#f5f6f8;--fg:#17202a;--muted:#5d6a78;--accent:#0b6b86}
@media (prefers-color-scheme:dark){:root{--bg:#11171d;--fg:#e4eaf0;--muted:#98a6b3;--accent:#5cb8d3}}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--fg);
font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;padding:24px;box-sizing:border-box}
main{max-width:30rem;text-align:center}
.brand{font-weight:700;letter-spacing:.02em;color:var(--accent)}
h1{font-size:1.6rem;margin:.6rem 0}
p{color:var(--muted);margin:.4rem 0}
a{display:inline-block;margin-top:1.4rem;padding:.6rem 1.2rem;border-radius:8px;background:var(--accent);
color:var(--bg);text-decoration:none;font-weight:600}
</style></head><body><main>
<div class="brand">${site.name}</div><h1>${t.title}</h1><p>${t.body}</p><p>${t.note}</p>
<a href="">${t.retry}</a></main></body></html>`;
}

export default {
  async fetch(request) {
    const wantsHtml = request.method === "GET" && (request.headers.get("accept") || "").includes("text/html");
    let response;
    try {
      response = await fetch(request);
    } catch (err) {
      if (!wantsHtml) throw err;
    }
    if (response && !(wantsHtml && DOWN.has(response.status))) return response;
    return new Response(page(new URL(request.url).hostname), {
      status: 503,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "120" },
    });
  },
};
