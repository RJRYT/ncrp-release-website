import { access } from "node:fs/promises";
const routes=["index.html","about/index.html","projects/index.html","projects/gamemode/index.html","projects/ucp/index.html","projects/launcher/index.html","docs/index.html","docs/gamemode/index.html","docs/ucp/index.html","docs/launcher/index.html","releases/index.html","license/index.html","developers/index.html","codroid/index.html"];
for(const route of routes){await access(`dist/${route}`);console.log("OK",route)}
