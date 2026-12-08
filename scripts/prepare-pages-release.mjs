import { access, rm, writeFile } from "node:fs/promises";

const output = new URL("../dist/", import.meta.url);
await access(new URL("index.html", output));
await access(new URL("404.html", output));

// The intermediate export is used by sync:asksid, not by the public site.
await rm(new URL("assistant-knowledge.json", output), { force: true });
// The source uses the optimized Astro image rather than this older copy.
await rm(new URL("images/pvy-drone.jpg", output), { force: true });
await writeFile(new URL(".nojekyll", output), "");
console.log("GitHub Pages release ready in dist/.");
