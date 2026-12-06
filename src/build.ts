/**
 * Derleme betiği: `npm run build`
 * Çıktı: dist/ klasörü — içeriği doğrudan Hostinger'da public_html klasörüne yüklenir.
 */
import { promises as fs, existsSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { site } from "./data/site";
import { services } from "./data/services";
import { photoSlots } from "./data/photos";
import * as pages from "./pages";

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");
const PHOTOS = path.join(ROOT, "photos");
const IMG = path.join(PUBLIC, "assets/images");

async function copyDir(src: string, dst: string) {
  await fs.mkdir(dst, { recursive: true });
  for (const e of await fs.readdir(src, { withFileTypes: true })) {
    if (e.name === "data" && src.endsWith("api")) continue; // form verileri asla kopyalanmaz
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) await copyDir(s, d);
    else await fs.copyFile(s, d);
  }
}

async function write(rel: string, content: string | Buffer) {
  const file = path.join(DIST, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
}

/* ---------- Fotoğraflar: 640 / 1200 / 1920 px, WebP + JPG ---------- */
async function buildPhotos() {
  const out = path.join(DIST, "assets/images/photos");
  await fs.mkdir(out, { recursive: true });
  const report: string[] = [];
  const credits: string[] = ["Fotoğraf kaynakları (Pexels Lisansı — https://www.pexels.com/license/)", ""];
  for (const slot of photoSlots) {
    const src = ["jpg", "jpeg", "png", "webp"].map((x) => path.join(PHOTOS, `${slot.name}.${x}`)).find(existsSync);
    if (!src) {
      report.push(`–  ${slot.name} (yok, isteğe bağlı)`);
      continue;
    }
    const base = await sharp(src).rotate().toBuffer();
    for (const w of [640, 1200, 1920]) {
      const img = sharp(base).resize({ width: w, withoutEnlargement: true });
      await img.clone().webp({ quality: w >= 1920 ? 72 : 76 }).toFile(path.join(out, `${slot.name}-${w}.webp`));
      await img.clone().jpeg({ quality: 78, mozjpeg: true, progressive: true }).toFile(path.join(out, `${slot.name}-${w}.jpg`));
    }
    report.push(`✔  ${slot.name}`);
    if (slot.source) credits.push(`${slot.name}: ${slot.credit} — ${slot.source}`);
  }
  await fs.writeFile(path.join(out, "KAYNAKLAR.txt"), credits.join("\n") + "\n");
  console.log("Fotoğraflar:\n  " + report.join("\n  "));
}

/* ---------- Favicon, paylaşım görseli, manifest ---------- */
async function buildBrandAssets() {
  const mark = path.join(IMG, "logo-mark.png");
  const logo = path.join(IMG, "logo.png");
  const onWhite = async (size: number, pad: number) =>
    sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
      .composite([{ input: await sharp(mark).resize(size - pad * 2, size - pad * 2).toBuffer(), left: pad, top: pad }])
      .png();
  await sharp(mark).resize(64, 64).png().toFile(path.join(DIST, "favicon.png"));
  await (await onWhite(180, 18)).toFile(path.join(DIST, "apple-touch-icon.png"));
  await (await onWhite(192, 16)).toFile(path.join(DIST, "icon-192.png"));
  await (await onWhite(512, 44)).toFile(path.join(DIST, "icon-512.png"));

  // Paylaşım görseli 1200x630: solda logo ve iletişim, sağda fotoğraf
  const heroSrc = path.join(PHOTOS, "hero.jpg");
  const photo = await sharp(heroSrc).resize(620, 630, { fit: "cover", position: "right" }).toBuffer();
  const panel = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#F8F9F6"/>
    <rect x="0" y="600" width="580" height="30" fill="#245C59"/>
    <text x="60" y="420" font-family="Montserrat" font-weight="600" font-size="30" fill="#263238">Uşak · Fizyoterapi ve Rehabilitasyon</text>
    <text x="60" y="465" font-family="Montserrat" font-weight="500" font-size="26" fill="#55656c">Klinikte ve evde fizik tedavi</text>
    <text x="60" y="540" font-family="Montserrat" font-weight="700" font-size="34" fill="#245C59">${site.phoneDisplay}</text>
  </svg>`);
  await sharp(panel)
    .composite([
      { input: await sharp(logo).resize(470).toBuffer(), left: 55, top: 110 },
      { input: photo, left: 580, top: 0 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(DIST, "assets/images/og-image.jpg"));

  await write(
    "site.webmanifest",
    JSON.stringify(
      {
        name: site.name,
        short_name: "Fzt. Yiğit Gökce",
        lang: "tr",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#245C59",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      null,
      2,
    ),
  );
}

/* ---------- Sayfalar ---------- */
async function buildPages(version: string) {
  const list: { route: string; html: string; priority: string }[] = [
    { route: "/", html: pages.home(), priority: "1.0" },
    { route: "/hizmetlerimiz/", html: pages.servicesIndex(), priority: "0.9" },
    ...services
      .filter((s) => s.slug !== "evde-fizik-tedavi")
      .map((s) => ({ route: `/hizmetlerimiz/${s.slug}/`, html: pages.serviceDetail(s), priority: "0.8" })),
    { route: "/hakkimda/", html: pages.about(), priority: "0.7" },
    { route: "/evde-fizik-tedavi/", html: pages.homeCare(), priority: "0.9" },
    { route: "/iletisim/", html: pages.contact(), priority: "0.9" },
    { route: "/kvkk/", html: pages.kvkk(), priority: "0.2" },
  ];
  for (const p of list) await write(path.join(p.route, "index.html"), p.html.replace(/__V__/g, version));
  await write("404.html", pages.notFound().replace(/__V__/g, version));

  const today = new Date().toISOString().slice(0, 10);
  await write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list
      .map((p) => `  <url><loc>${site.url}${p.route}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
      .join("\n")}\n</urlset>\n`,
  );
  await write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);
  return list.length + 1;
}

(async () => {
  const t = Date.now();
  await fs.rm(DIST, { recursive: true, force: true });
  await copyDir(PUBLIC, DIST);
  const css = await fs.readFile(path.join(PUBLIC, "assets/css/main.css"));
  const js = await fs.readFile(path.join(PUBLIC, "assets/js/main.js"));
  const version = createHash("md5").update(css).update(js).digest("hex").slice(0, 8);
  await buildBrandAssets();
  await buildPhotos();
  const n = await buildPages(version);
  console.log(`\n${n} sayfa üretildi → dist/  (${Date.now() - t} ms)`);
})();
