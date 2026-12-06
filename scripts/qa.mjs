// Otomatik responsive kontrol: yatay taşma, küçük dokunma alanları, kırık görseller
import { chromium, devices } from "playwright";
const BASE = process.env.BASE || "http://127.0.0.1:8080";
const routes = ["/", "/hakkimda/", "/hizmetlerimiz/", "/hizmetlerimiz/manuel-terapi/", "/hizmetlerimiz/norolojik-rehabilitasyon/", "/evde-fizik-tedavi/", "/iletisim/", "/kvkk/", "/404.html"];
const widths = [[320,640],[360,740],[375,667],[390,844],[414,896],[430,932],[667,375],[768,1024],[1024,768],[1280,800],[1440,900]];
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
let problems = 0;
for (const [w,h] of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768 });
  const page = await ctx.newPage();
  const bad = [];
  page.on("pageerror", e => bad.push("JS hata: " + e.message));
  for (const r of routes) {
    await page.goto(BASE + r, { waitUntil: "load" });
    const res = await page.evaluate((vw) => {
      const out = [];
      const de = document.documentElement;
      if (de.scrollWidth > vw) out.push(`scrollWidth ${de.scrollWidth} > ${vw}`);
      for (const el of document.querySelectorAll("body *")) {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || el.closest("[hidden]") || el.closest(".hp") || el.closest(".sr-only") || el.classList.contains("skip")) continue;
        const b = el.getBoundingClientRect();
        if (b.width === 0) continue;
        if (b.right > vw + 0.5 && !el.closest(".hero::before")) {
          // ana kapsayıcı overflow:hidden ise görünmez
          let p = el.parentElement, clipped = false;
          while (p && p !== document.body) { const s = getComputedStyle(p); if (s.overflowX !== "visible" && p.getBoundingClientRect().right <= vw + 0.5) { clipped = true; break; } p = p.parentElement; }
          if (!clipped) out.push(`taşma: <${el.tagName.toLowerCase()} class="${el.className}"> right=${Math.round(b.right)}`);
        }
        if (el.scrollWidth > el.clientWidth + 1 && cs.overflowX === "visible" && ["P","H1","H2","H3","A","SPAN","LI","STRONG"].includes(el.tagName) && el.clientWidth>0) out.push(`metin taşması: ${el.tagName} "${el.textContent.trim().slice(0,40)}"`);
      }
      if (vw < 768) for (const a of document.querySelectorAll("a[href], button, summary, input, select")) {
        const cs = getComputedStyle(a); if (cs.display==="none"||a.closest("[hidden]")||a.closest(".hp")||a.classList.contains("skip")||a.closest(".crumbs")||a.closest(".prose p")||a.closest(".field--check label")) continue;
        const b = a.getBoundingClientRect(); if (!b.width) continue;
        if (b.height < 40 && !a.closest(".site-footer__bottom") && a.type!=="checkbox") out.push(`küçük dokunma alanı ${Math.round(b.width)}x${Math.round(b.height)}: "${(a.textContent||a.name||'').trim().slice(0,30)}"`);
      }
      for (const img of document.images) if (img.complete && img.naturalWidth === 0 && img.loading !== "lazy") out.push("kırık görsel " + img.src);
      return [...new Set(out)];
    }, w);
    if (res.length) { bad.push(`${r}: ` + res.slice(0,6).join(" | ")); }
  }
  console.log(`${w}x${h}: ${bad.length ? "✗\n   " + bad.join("\n   ") : "✓ sorun yok"}`);
  problems += bad.length;
  await ctx.close();
}
await browser.close();
process.exit(problems ? 1 : 0);
