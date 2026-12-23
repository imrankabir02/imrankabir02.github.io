/**
 * Renders public/og.png (1200x630), the picture shown when the site is shared.
 *
 * It is a screenshot of the top of the built home page with the styles in
 * scripts/og-card.html added, so the card always matches the site. Run after
 * the home page is built, when its look, the name or the headline changes:
 *
 *   npm run build && npm run og
 *
 * Needs a local Chrome or Chromium (or its path in CHROME). The PNG is
 * committed; CI does not run this.
 */
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const BROWSERS = process.env.CHROME
  ? [process.env.CHROME]
  : ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"];
const TYPES = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const home = await readFile(path.join(ROOT, "out/index.html"), "utf8").catch(() => {
  console.error("out/index.html not found. Run `npm run build` first.");
  process.exit(1);
});
const card = await readFile(path.join(ROOT, "scripts/og-card.html"), "utf8");
const page = home.replace("</head>", `${card}</head>`);

const server = createServer(async (req, res) => {
  const rel = decodeURIComponent(req.url.split("?")[0]);
  if (rel === "/") return res.writeHead(200, { "content-type": "text/html" }).end(page);
  const file = path.join(PUBLIC, rel);
  try {
    if (!file.startsWith(PUBLIC + path.sep)) throw new Error("outside public/");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));

const shoot = (bin) =>
  new Promise((resolve, reject) => {
    const proc = spawn(bin, [
      "--headless",
      "--disable-gpu",
      "--no-sandbox",
      "--no-proxy-server",
      "--hide-scrollbars",
      "--window-size=1200,630",
      "--virtual-time-budget=4000",
      `--screenshot=${path.join(PUBLIC, "og.png")}`,
      `http://127.0.0.1:${server.address().port}/`,
    ]);
    proc.on("error", reject);
    proc.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`${bin} exited ${code}`))));
  });

let done = false;
for (const bin of BROWSERS) {
  try {
    await shoot(bin);
    done = true;
    break;
  } catch (err) {
    if (err.code !== "ENOENT") throw err; // a real failure, not a missing browser
  }
}
server.close();
if (!done) throw new Error(`No browser found. Tried: ${BROWSERS.join(", ")}`);
console.log("public/og.png written");
