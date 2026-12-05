// Draws one 1200×630 share card per role into public/og/<slug>.png.
//
//   npm run og
//
// Run this on your own computer after adding or renaming a role, then commit
// the PNGs. It uses the Google Chrome / Edge already installed locally, so the
// GitHub build never needs a browser. The prerender step picks up each card
// automatically; a role without a card falls back to public/og.png.
import { createServer } from "vite";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, rmSync, mkdtempSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});
const { roles, DEFAULT_ROLE } = await vite.ssrLoadModule("/src/data/roles.js");
const { profile } = await vite.ssrLoadModule("/src/data/profile.js");
await vite.close();

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error("og: no Chrome or Edge found. Set CHROME_PATH to its executable.");
  process.exit(1);
}

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function cardHtml(role, url) {
  const cols = "ABCDEFGHIJKLM".split("").map((c) => `<span>${c}</span>`).join("");
  const chips = role.focusAreas.map((a) => `<li>${esc(a)}</li>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@500;600&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; background: #fff; }
  body { font-family: "IBM Plex Sans", sans-serif; color: #050b18; position: relative; }
  .ruler { display: flex; height: 32px; background: #f3f5f8; border-bottom: 1px solid #d3d9e2;
           font: 500 13px "IBM Plex Mono", monospace; color: #8b97a9; }
  .ruler span { flex: 0 0 96px; display: grid; place-items: center; border-right: 1px solid #e6eaf0; }
  .grid { position: absolute; inset: 32px 0 0 0;
          background-image: linear-gradient(to right, #e6eaf0 1px, transparent 1px),
                            linear-gradient(to bottom, #e6eaf0 1px, transparent 1px);
          background-size: 96px 32px; background-position: -1px -1px;
          -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,.9), rgba(0,0,0,.3) 55%, transparent 95%); }
  .content { position: absolute; left: 96px; right: 96px; top: 110px; }
  .eyebrow { display: flex; align-items: center; gap: 12px; font: 500 22px "IBM Plex Mono", monospace;
             letter-spacing: .04em; text-transform: uppercase; color: #2158e0; }
  .eyebrow::before { content: ""; width: 14px; height: 14px; background: #2158e0; }
  h1 { margin-top: 26px; font-weight: 600; font-size: 84px; line-height: 1.02; letter-spacing: -0.03em; }
  ul { margin-top: 34px; display: flex; flex-wrap: wrap; gap: 10px; list-style: none; }
  li { font: 400 19px "IBM Plex Mono", monospace; color: #3a4659; background: #f3f5f8;
       border: 1px solid #d3d9e2; border-radius: 3px; padding: 7px 12px; }
  .foot { position: absolute; left: 0; right: 0; bottom: 0; height: 64px; display: flex;
          align-items: center; justify-content: space-between; padding: 0 96px;
          background: #050b18; color: #fff; font: 400 20px "IBM Plex Mono", monospace; }
  .foot b { font-weight: 500; color: #9cc3fd; }
</style></head><body>
  <div class="ruler">${cols}</div>
  <div class="grid"></div>
  <div class="content">
    <p class="eyebrow">${esc(role.title)}</p>
    <h1>${esc(profile.name)}</h1>
    <ul>${chips}</ul>
  </div>
  <div class="foot"><span>${esc(profile.location)}</span><b>${esc(url)}</b></div>
</body></html>`;
}

const outDir = resolve(root, "public/og");
mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "og-cards-"));

try {
  for (const [id, role] of Object.entries(roles)) {
    // The card shows the link you would actually send for this role.
    const url = `pethupraveen.github.io/${role.slug}`;
    const htmlPath = join(work, `${role.slug}.html`);
    writeFileSync(htmlPath, cardHtml(role, url), "utf8");
    const out = join(outDir, `${role.slug}.png`);
    execFileSync(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1200,630",
      "--virtual-time-budget=6000",
      `--screenshot=${out}`,
      pathToFileURL(htmlPath).href,
    ], { stdio: "ignore" });
    console.log(`og: public/og/${role.slug}.png${id === DEFAULT_ROLE ? "  (default role)" : ""}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
