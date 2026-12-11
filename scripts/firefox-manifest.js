const fs = require("node:fs");
const path = require("node:path");

const dir = process.argv[2];
if (!dir) {
  console.error("usage: node scripts/firefox-manifest.js <extension-dir>");
  process.exit(1);
}

const file = path.join(path.resolve(dir), "manifest.json");
const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
const worker = manifest.background && manifest.background.service_worker;
if (!worker) {
  console.error("manifest has no background.service_worker to convert");
  process.exit(1);
}

const background = Object.assign({}, manifest.background);
delete background.service_worker;
background.scripts = [worker];
manifest.background = background;
delete manifest.update_url;

fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
console.log("firefox manifest: background.scripts = " + background.scripts.join(", "));
