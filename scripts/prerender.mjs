import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const routeMeta = {
  "/": {
    title: "NCRP — An Era Ends. The Code Lives On.",
    description: "The NCRP Legacy & Open Source Project preserves the New City Roleplay SA-MP ecosystem: Pawn gamemode, MERN UCP and Android launcher.",
    type: "website",
    section: "Home",
  },
  "/about": {
    title: "The Legacy — NCRP",
    description: "The story of New City Roleplay and the development ecosystem being preserved for the SA-MP community.",
    type: "article",
    section: "About",
  },
  "/projects": {
    title: "Projects — NCRP",
    description: "Explore the three NCRP projects: official SA-MP gamemode, User Control Panel and Android launcher.",
    type: "website",
    section: "Projects",
  },
  "/projects/gamemode": {
    title: "SA-MP Gamemode — NCRP",
    description: "Explore the documented Pawn-based New City Roleplay SA-MP gamemode.",
    type: "article",
    section: "Projects > Gamemode",
  },
  "/projects/ucp": {
    title: "User Control Panel — NCRP",
    description: "Explore the MERN-based New City Roleplay User Control Panel and integrated Admin Panel.",
    type: "article",
    section: "Projects > UCP",
  },
  "/projects/launcher": {
    title: "Android Launcher — NCRP",
    description: "Explore the dedicated New City Roleplay Android launcher and native client integrations.",
    type: "article",
    section: "Projects > Launcher",
  },
  "/docs": {
    title: "Documentation — NCRP",
    description: "Search the integrated NCRP project documentation, based on the supplied repository READMEs.",
    type: "website",
    section: "Documentation",
  },
  "/docs/gamemode": {
    title: "Gamemode Documentation — NCRP",
    description: "Technical reference for the NCRP Pawn gamemode.",
    type: "article",
    section: "Documentation > Gamemode",
  },
  "/docs/ucp": {
    title: "UCP Documentation — NCRP",
    description: "Technical reference for the NCRP MERN User Control Panel.",
    type: "article",
    section: "Documentation > UCP",
  },
  "/docs/launcher": {
    title: "Android Documentation — NCRP",
    description: "Technical reference for the NCRP Android launcher.",
    type: "article",
    section: "Documentation > Launcher",
  },
  "/releases": {
    title: "Public Releases — NCRP",
    description: "Release status and preparation notes for the NCRP legacy projects.",
    type: "website",
    section: "Releases",
  },
  "/license": {
    title: "Usage & Attribution — NCRP",
    description: "Intended usage, attribution and licensing status for the NCRP projects.",
    type: "article",
    section: "License",
  },
  "/developers": {
    title: "Development Team — NCRP",
    description: "Meet the developers and owners behind the NCRP Legacy Project and the CODROID DEVELOPERS team.",
    type: "article",
    section: "Team",
  },
  "/codroid": {
    title: "CODROID DEVELOPERS — NCRP",
    description: "Redirecting to the CODROID DEVELOPERS Discord server.",
    type: "website",
    section: "Team",
  },
};

const routes = [
  "/", "/about", "/projects", "/projects/gamemode", "/projects/ucp",
  "/projects/launcher", "/docs", "/docs/gamemode", "/docs/ucp",
  "/docs/launcher", "/releases", "/license",
  "/developers", "/codroid",
];

const siteUrl = "https://ncrp.rjryt.com";
const ogImage = "/og-image.png";

const jsonLdTemplates = {
  website: (route, meta) => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "NCRP Legacy Project",
    "url": siteUrl,
    "description": "A preserved roleplay ecosystem opened up for developers to explore, learn from and build upon.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${siteUrl}/docs?q={search_string}`,
      "query-input": "required name=search_string",
    },
  }),
  article: (route, meta) => ({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": meta.title,
    "description": meta.description,
    "url": `${siteUrl}${route}`,
    "section": meta.section,
    "publisher": {
      "@type": "Organization",
      "name": "NCRP Legacy Project",
      "url": siteUrl,
    },
  }),
};

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { render } = await server.ssrLoadModule("/src/entry-server.tsx");
  const template = await readFile("dist/index.html", "utf8");
  for (const route of routes) {
    const meta = routeMeta[route];
    if (!meta) {
      throw new Error(`Missing route metadata for ${route}`);
    }
    let html = template.replace("<!--app-html-->", render(route));

    // Inject JSON-LD structured data before closing </head>
    const jsonLd = JSON.stringify(jsonLdTemplates[meta.type](route, meta));
    html = html.replace(
      /<\/head>/,
      `<script type="application/ld+json">${jsonLd}</script></head>`
    );

    html = html.replace(/<title>.*?<\/title>/s, `<title>${meta.title}</title>`);
    html = html.replace(
      /(<meta name="description"\s+content=")[^"]*(")/,
      `$1${meta.description}$2`
    );
    html = html.replace(
      /(<meta property="og:title"\s+content=")[^"]*(")/,
      `$1${meta.title}$2`
    );
    html = html.replace(
      /(<meta property="og:description"\s+content=")[^"]*(")/,
      `$1${meta.description}$2`
    );
    html = html.replace(
      /(<meta property="og:type"\s+content=")[^"]*(")/,
      `$1${meta.type}$2`
    );
    html = html.replace(
      /(<meta property="og:url"\s+content=")[^"]*(")/,
      `$1${siteUrl}${route}$2`
    );
    html = html.replace(
      /(<meta property="og:image"\s+content=")[^"]*(")/,
      `$1${siteUrl}${ogImage}$2`
    );
    html = html.replace(
      /(<meta name="twitter:card"\s+content=")[^"]*(")/,
      `$1summary_large_image$2`
    );
    html = html.replace(
      /(<meta name="twitter:title"\s+content=")[^"]*(")/,
      `$1${meta.title}$2`
    );
    html = html.replace(
      /(<meta name="twitter:description"\s+content=")[^"]*(")/,
      `$1${meta.description}$2`
    );
    html = html.replace(
      /(<meta name="twitter:image"\s+content=")[^"]*(")/,
      `$1${siteUrl}${ogImage}$2`
    );
    html = html.replace(
      /(<link rel="canonical"\s+href=")[^"]*(")/,
      `$1${siteUrl}${route === "/" ? "/" : route + "/"}$2`
    );
    const output =
      route === "/"
        ? "dist/index.html"
        : path.join("dist", route.slice(1), "index.html");
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html);
    console.log(`prerendered ${route} -> ${output}`);
  }

  // GitHub Pages fallback: serve the SPA shell for unknown routes.
  const notFoundHtml = template
    .replace("<!--app-html-->", render("/"))
    .replace(/<title>.*?<\/title>/s, "<title>Lost in the city? — NCRP</title>");
  await writeFile("dist/404.html", notFoundHtml);
  console.log("prerendered 404 fallback -> dist/404.html");
} finally {
  await server.close();
}
