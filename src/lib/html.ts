import { site, nav, fullAddress, mapsLink, waLink } from "../data/site";
import { services } from "../data/services";
import { photoPos } from "../data/photos";
import { icon } from "./icons";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Logo: public/assets/images/logo.png (açık zemin) ve logo-light.png (koyu zemin) */
export const brand = (variant: "dark" | "light" = "dark", tag: "a" | "div" = "a") => `
<${tag} class="brand"${tag === "a" ? ' href="/" aria-label="Fizyoterapist Yiğit Gökce – Ana sayfa"' : ""}>
  <img src="/assets/images/${variant === "light" ? "logo-light" : "logo"}.png" alt="Fizyoterapist Yiğit Gökce logosu" width="1044" height="375" class="brand__logo"${tag === "a" ? ' fetchpriority="high"' : ' loading="lazy"'}>
</${tag}>`;

/** Optimize edilmiş fotoğraf. Kaynak: photos/<name>.jpg → /assets/images/photos/<name>-{640,1200,1920}.{webp,jpg} */
export const pic = (
  name: string,
  alt: string,
  opts: { sizes?: string; eager?: boolean; cls?: string; ratio?: string; big?: boolean } = {},
) => {
  const sizes = opts.sizes ?? "(min-width: 1024px) 50vw, 100vw";
  const b = `/assets/images/photos/${name}`;
  const big = opts.big ? `, ${b}-1920.webp 1920w` : "";
  const bigJ = opts.big ? `, ${b}-1920.jpg 1920w` : "";
  return `<picture class="photo ${opts.cls ?? ""}"${opts.ratio ? ` style="--ratio:${opts.ratio}"` : ""}>
  <source type="image/webp" srcset="${b}-640.webp 640w, ${b}-1200.webp 1200w${big}" sizes="${sizes}">
  <img src="${b}-1200.jpg" srcset="${b}-640.jpg 640w, ${b}-1200.jpg 1200w${bigJ}" sizes="${sizes}" alt="${esc(alt)}" style="object-position:${photoPos(name)}" ${
    opts.eager ? 'fetchpriority="high"' : 'loading="lazy"'
  } decoding="async" width="1200" height="800">
</picture>`;
};

export const btn = (href: string, label: string, variant = "primary", ico = "", extra = "") =>
  `<a class="btn btn--${variant}" href="${href}" ${extra}>${ico ? icon(ico) : ""}<span>${label}</span></a>`;

export const telHref = () => `tel:${site.phoneE164}`;

export const sectionHead = (kicker: string, title: string, lead = "", center = false) => `
<header class="sec-head${center ? " sec-head--center" : ""}">
  ${kicker ? `<p class="kicker">${kicker}</p>` : ""}
  <h2>${title}</h2>
  ${lead ? `<p class="lead">${lead}</p>` : ""}
</header>`;

export const breadcrumbs = (items: { href: string; label: string }[]) => `
<nav class="crumbs" aria-label="Sayfa yolu"><ol>
  <li><a href="/">Ana Sayfa</a></li>
  ${items
    .map((it, i) =>
      i === items.length - 1 ? `<li aria-current="page">${it.label}</li>` : `<li><a href="${it.href}">${it.label}</a></li>`,
    )
    .join("")}
</ol></nav>`;

/** İç sayfa başlığı: kenardan kenara fotoğraf bandı */
export const pageHero = (opts: {
  kicker: string;
  title: string;
  lead: string;
  crumbs: { href: string; label: string }[];
  photo?: { name: string; alt: string };
}) => `
<section class="page-hero${opts.photo ? " page-hero--photo" : ""}">
  ${opts.photo ? `<div class="page-hero__media">${pic(opts.photo.name, opts.photo.alt, { eager: true, sizes: "100vw", big: true })}</div>` : ""}
  <div class="container page-hero__inner">
    <div class="page-hero__text">
      ${breadcrumbs(opts.crumbs)}
      <p class="kicker">${opts.kicker}</p>
      <h1>${opts.title}</h1>
      <p class="lead">${opts.lead}</p>
    </div>
  </div>
</section>`;

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

const header = (path: string) => `
<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="site-header" data-header>
  <div class="container site-header__bar">
    ${brand()}
    <nav class="main-nav" aria-label="Ana menü">
      <ul>
        ${nav.map((n) => `<li><a href="${n.href}"${isActive(path, n.href) ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}
      </ul>
    </nav>
    <div class="site-header__actions">
      <a class="btn btn--ghost btn--sm hide-md" href="${telHref()}">${icon("phone")}<span>${site.phoneDisplay}</span></a>
      <a class="btn btn--primary btn--sm hide-xs" href="/iletisim/#randevu"><span>Randevu Al</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
        <span class="menu-toggle__lines" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="sr-only">Menüyü aç</span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" hidden>
  <nav aria-label="Mobil menü">
    <ul class="mobile-menu__list">
      ${nav
        .map(
          (n, i) =>
            `<li style="--i:${i}"><a href="${n.href}"${isActive(path, n.href) ? ' aria-current="page"' : ""}><span>${n.label}</span>${icon("chevron")}</a></li>`,
        )
        .join("")}
    </ul>
  </nav>
  <div class="mobile-menu__foot">
    ${btn("/iletisim/#randevu", "Randevu Al", "primary", "calendar", "data-block")}
    <div class="mobile-menu__row">
      <a class="mm-chip" href="${telHref()}">${icon("phone")}<span><small>Telefon</small>${site.phoneDisplay}</span></a>
      <a class="mm-chip" href="${waLink()}" target="_blank" rel="noopener">${icon("whatsapp")}<span><small>Mesaj</small>WhatsApp</span></a>
    </div>
    <p class="mobile-menu__hours">${icon("clock")} ${site.hours.label}: ${site.hours.open} – ${site.hours.close} · ${site.hours.closedLabel}</p>
  </div>
</div>`;

const footer = () => `
<footer class="site-footer">
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      ${brand("light", "div")}
      <p>Uşak'ta klinikte ve evde kişiye özel fizyoterapi ve rehabilitasyon hizmeti.</p>
      <a class="social" href="${site.instagram.url}" target="_blank" rel="noopener" aria-label="Instagram: @${site.instagram.handle}">${icon("instagram")}<span>@${site.instagram.handle}</span></a>
    </div>
    <div>
      <h2 class="footer-title">Hizmetlerimiz</h2>
      <ul class="footer-links">
        ${services.map((s) => `<li><a href="${s.slug === "evde-fizik-tedavi" ? "/evde-fizik-tedavi/" : `/hizmetlerimiz/${s.slug}/`}">${s.title}</a></li>`).join("")}
      </ul>
    </div>
    <div>
      <h2 class="footer-title">Sayfalar</h2>
      <ul class="footer-links">
        ${nav.filter((n) => n.href !== "/").map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}
        <li><a href="/kvkk/">KVKK Aydınlatma Metni</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">İletişim</h2>
      <ul class="footer-contact">
        <li>${icon("pin")}<a href="${mapsLink()}" target="_blank" rel="noopener">${fullAddress()}</a></li>
        <li>${icon("phone")}<a href="${telHref()}"><strong>${site.phoneDisplay}</strong></a></li>
        <li>${icon("whatsapp")}<a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ile yazın</a></li>
        <li>${icon("clock")}<span>${site.hours.label}<br><strong>${site.hours.open} – ${site.hours.close}</strong><br>${site.hours.closedLabel}</span></li>
      </ul>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>© ${new Date().getFullYear()} ${site.name}. Tüm hakları saklıdır.</p>
    <p>Sitedeki bilgiler genel bilgilendirme amaçlıdır; kişisel değerlendirmenin yerini tutmaz. Fotoğraflar temsilidir.</p>
  </div>
</footer>
<div class="action-bar" aria-label="Hızlı iletişim">
  <a class="action-bar__btn" href="${telHref()}">${icon("phone")}<span>Ara</span></a>
  <a class="action-bar__btn action-bar__btn--wa" href="${waLink()}" target="_blank" rel="noopener">${icon("whatsapp")}<span>WhatsApp</span></a>
  <a class="action-bar__btn action-bar__btn--primary" href="/iletisim/#randevu">${icon("calendar")}<span>Randevu Al</span></a>
</div>`;

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  jsonLd?: object[];
  noindex?: boolean;
  preload?: string;
};

export const layout = (meta: PageMeta, body: string) => {
  const canonical = site.url + meta.path;
  const og = site.url + "/assets/images/og-image.jpg";
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
${meta.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#ffffff">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="TR-64">
<meta name="geo.placename" content="Uşak">
<link rel="icon" href="/favicon.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/montserrat.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/assets/fonts/sourcesans3.woff" as="font" type="font/woff" crossorigin>
${meta.preload ? `<link rel="preload" as="image" type="image/webp" imagesrcset="/assets/images/photos/${meta.preload}-640.webp 640w, /assets/images/photos/${meta.preload}-1200.webp 1200w, /assets/images/photos/${meta.preload}-1920.webp 1920w" imagesizes="100vw">` : ""}
<link rel="stylesheet" href="/assets/css/main.css?v=__V__">
${(meta.jsonLd ?? []).map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>
<body>
${header(meta.path)}
<main id="icerik">
${body}
</main>
${footer()}
<script src="/assets/js/main.js?v=__V__" defer></script>
</body>
</html>`;
};
