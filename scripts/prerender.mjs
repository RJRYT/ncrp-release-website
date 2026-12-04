import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const routeMeta = {
  "/": {
    title: "NCRP — An Era Ends. The Code Lives On.",
    description: "The NCRP Legacy & Open Source Project preserves the New City Roleplay SA-MP ecosystem: Pawn gamemode, MERN UCP and Android launcher.",
  },
  "/about": {
    title: "The Legacy — NCRP",
    description: "The story of New City Roleplay and the development ecosystem being preserved for the SA-MP community.",
  },
  "/projects": {
    title: "Projects — NCRP",
    description: "Explore the three NCRP projects: official SA-MP gamemode, User Control Panel and Android launcher.",
  },
  "/projects/gamemode": {
    title: "SA-MP Gamemode — NCRP",
    description: "Explore the documented Pawn-based New City Roleplay SA-MP gamemode.",
  },
  "/projects/ucp": {
    title: "User Control Panel — NCRP",
    description: "Explore the MERN-based New City Roleplay User Control Panel and integrated Admin Panel.",
  },
  "/projects/launcher": {
    title: "Android Launcher — NCRP",
    description: "Explore the dedicated New City Roleplay Android launcher and native client integrations.",
  },
  "/docs": {
    title: "Documentation — NCRP",
    description: "Search the integrated NCRP project documentation, based on the supplied repository READMEs.",
  },
  "/docs/gamemode": {
    title: "Gamemode Documentation — NCRP",
    description: "Technical reference for the NCRP Pawn gamemode.",
  },
  "/docs/ucp": {
    title: "UCP Documentation — NCRP",
    description: "Technical reference for the NCRP MERN User Control Panel.",
  },
  "/docs/launcher": {
    title: "Android Documentation — NCRP",
    description: "Technical reference for the NCRP Android launcher.",
  },
  "/releases": {
    title: "Public Releases — NCRP",
    description: "Release status and preparation notes for the NCRP legacy projects.",
  },
  "/license": {
    title: "Usage & Attribution — NCRP",
    description: "Intended usage, attribution and licensing status for the NCRP projects.",
  },
};

const routes = [
  "/", "/about", "/projects", "/projects/gamemode", "/projects/ucp",
  "/projects/launcher", "/docs", "/docs/gamemode", "/docs/ucp",
  "/docs/launcher", "/releases", "/license",
];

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
    html = html.replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${meta.description}" />`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${meta.title}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${meta.description}" />`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="https://ncrp.rjryt.com${route === "/" ? "/" : route}" />`
    );
    const output =
      route === "/"
        ? "dist/index.html"
        : path.join("dist", route.slice(1), "index.html");
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html);
    console.log(`prerendered ${route} -> ${output}`);
  }
} finally {
  await server.close();
}
