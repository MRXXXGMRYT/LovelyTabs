const { spawnSync } = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const KEY = process.env.CRX_KEY || path.join(ROOT, "updates", "key.pem");
const DIST = path.join(ROOT, "dist");
const CRX_NAME = "lovelytabs.crx";
const REPO = process.env.UPDATE_REPO || "MRXXXGMRYT/LovelyTabs";

function findChrome() {
  if (process.env.CHROME_BIN && fs.existsSync(process.env.CHROME_BIN)) return process.env.CHROME_BIN;
  const candidates = process.platform === "win32"
    ? [
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
        path.join(process.env.LOCALAPPDATA || "", "Google\\Chrome\\Application\\chrome.exe")
      ]
    : process.platform === "darwin"
      ? ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
      : ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser"];
  for (const c of candidates) if (c && fs.existsSync(c)) return c;
  throw new Error("chrome not found; set CHROME_BIN");
}

function extensionId(pem) {
  const der = crypto.createPublicKey(pem).export({ type: "spki", format: "der" });
  const hash = crypto.createHash("sha256").update(der).digest().subarray(0, 16);
  let id = "";
  for (const byte of hash) id += "abcdefghijklmnop"[byte >> 4] + "abcdefghijklmnop"[byte & 15];
  return id;
}

const SKIP_DIRS = new Set([".git", ".github", "dist", "updates", "node_modules", "docs", "scripts"]);

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    if (entry.isDirectory() && SKIP_DIRS.has(entry.name)) continue;
    if (entry.isFile() && /\.zip$/i.test(entry.name)) continue;
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else if (entry.isFile()) fs.copyFileSync(src, dst);
  }
}

function main() {
  if (!fs.existsSync(KEY)) throw new Error("missing private key: " + KEY);
  const pem = fs.readFileSync(KEY, "utf8");
  const id = extensionId(pem);

  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"));
  const version = manifest.version;
  if (!version) throw new Error("manifest.json has no version");

  const stage = fs.mkdtempSync(path.join(os.tmpdir(), "lt-pack-"));
  const ext = path.join(stage, "ext");
  copyDir(ROOT, ext);
  fs.writeFileSync(path.join(ext, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

  const chrome = findChrome();
  const run = spawnSync(chrome, ["--headless=new", "--no-sandbox", "--pack-extension=" + ext, "--pack-extension-key=" + KEY], { encoding: "utf8" });
  const built = ext + ".crx";
  if (!fs.existsSync(built)) {
    throw new Error("pack failed: " + (run.stderr || run.stdout || "no crx produced"));
  }

  fs.mkdirSync(DIST, { recursive: true });
  fs.copyFileSync(built, path.join(DIST, CRX_NAME));

  const base = "https://github.com/" + REPO + "/releases/latest/download/";
  const xml = "<?xml version='1.0' encoding='UTF-8'?>\n" +
    "<gupdate xmlns='http://www.google.com/update2/response' protocol='2.0'>\n" +
    "  <app appid='" + id + "'>\n" +
    "    <updatecheck codebase='" + base + CRX_NAME + "' version='" + version + "' />\n" +
    "  </app>\n" +
    "</gupdate>\n";
  fs.writeFileSync(path.join(DIST, "update.xml"), xml);

  const size = fs.statSync(path.join(DIST, CRX_NAME)).size;
  console.log("id      " + id);
  console.log("version " + version);
  console.log("crx     dist/" + CRX_NAME + " (" + size + " bytes)");
  console.log("feed    dist/update.xml");
  fs.rmSync(stage, { recursive: true, force: true });
}

main();
