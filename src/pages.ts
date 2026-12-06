import { existsSync } from "node:fs";
import path from "node:path";
import { site, fullAddress, mapsLink, mapsEmbed, waLink } from "./data/site";
import { services, Service } from "./data/services";
import { layout, pic, btn, sectionHead, pageHero, PageMeta, esc, telHref } from "./lib/html";
import { icon } from "./lib/icons";

const hasPortrait = ["jpg", "jpeg", "png", "webp"].some((x) =>
  existsSync(path.resolve(__dirname, "..", "photos", `yigit-gokce.${x}`)),
);

/* ---------------- Yapılandırılmış veri ---------------- */
const orgId = `${site.url}/#isletme`;
export const orgSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  "@id": orgId,
  name: site.name,
  url: site.url + "/",
  logo: site.url + "/assets/images/logo.png",
  image: site.url + "/assets/images/og-image.jpg",
  telephone: site.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street.replace(" ", " "),
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressRegion: site.address.city,
    addressCountry: site.address.countryCode,
  },
  areaServed: { "@type": "City", name: "Uşak" },
  hasMap: mapsLink(),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: site.hours.days, opens: site.hours.open, closes: site.hours.close },
  ],
  founder: { "@type": "Person", name: site.person, jobTitle: site.title, telephone: site.phoneE164, sameAs: [site.instagram.url] },
  sameAs: [site.instagram.url],
  availableService: services.map((s) => ({ "@type": "MedicalTherapy", name: s.title })),
  amenityFeature: ["Otopark", "Tekerlekli sandalye erişimine uygun giriş", "Erişilebilir otopark", "Erişilebilir tuvalet", "Erişilebilir oturma alanları"].map(
    (n) => ({ "@type": "LocationFeatureSpecification", name: n, value: true }),
  ),
});

const crumbSchema = (items: { href: string; label: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ href: "/", label: "Ana Sayfa" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.label,
    item: site.url + it.href,
  })),
});

const serviceHref = (s: Service) => (s.slug === "evde-fizik-tedavi" ? "/evde-fizik-tedavi/" : `/hizmetlerimiz/${s.slug}/`);

/* ---------------- Ortak bölümler ---------------- */
const facilities = [
  { icon: "parking", title: "Otopark", text: "Klinik ziyaretinizde araç park etme kolaylığı." },
  { icon: "wheelchair", title: "Tekerlekli sandalye erişimi", text: "Tekerlekli sandalye ile kullanıma uygun giriş." },
  { icon: "parking", title: "Erişilebilir otopark", text: "Hareket kısıtlılığı olan danışanlar için uygun park alanı." },
  { icon: "wc", title: "Erişilebilir tuvalet", text: "Erişilebilirlik gözetilerek düzenlenmiş tuvalet." },
  { icon: "seat", title: "Erişilebilir oturma alanları", text: "Bekleme sırasında rahat ve uygun oturma alanları." },
  { icon: "clinic", title: "Klinikte fizyoterapi", text: "Ova Caddesi'ndeki kliniğimizde seanslar." },
  { icon: "home", title: "Evde fizyoterapi", text: "Kliniğe gelemeyen danışanlar için ev ziyaretleri." },
];

const facilitiesSection = () => `
<section class="section" id="erisilebilirlik" aria-labelledby="tesis-baslik">
  <div class="container">
    ${sectionHead("Tesis ve Erişilebilirlik", '<span id="tesis-baslik">Herkes İçin Ulaşılabilir</span>', "Kliniğe ulaşımın ve klinik içinde hareketin herkes için kolay olmasını önemsiyoruz.")}
    <ul class="facility-grid">
      ${facilities.map((f) => `<li class="facility"><span class="facility__ico">${icon(f.icon)}</span><div><h3>${f.title}</h3><p>${f.text}</p></div></li>`).join("")}
    </ul>
    <div class="note-card">
      <span class="note-card__ico">${icon("family")}</span>
      <div>
        <h3>Çocuklar ve aileler için indirim seçenekleri</h3>
        <p>Çocuklar ve aileler için sunulan indirim seçenekleri hakkında telefonla bilgi alabilirsiniz.</p>
      </div>
      <a class="btn btn--light btn--sm" href="${telHref()}">${icon("phone")}<span>Bilgi Al</span></a>
    </div>
  </div>
</section>`;

const ctaBand = (
  title = "Size uygun bir randevu zamanı planlayalım.",
  text = `Formu doldurun, WhatsApp'tan yazın veya doğrudan arayın. ${site.hours.label} ${site.hours.open} – ${site.hours.close}.`,
) => `
<section class="cta-band" aria-label="Randevu">
  <div class="container cta-band__inner">
    <div>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-band__actions">
      ${btn("/iletisim/#randevu", "Randevu Al", "light", "calendar")}
      ${btn(waLink(), "WhatsApp", "outline-light", "whatsapp", 'target="_blank" rel="noopener"')}
    </div>
  </div>
</section>`;

const portrait = () =>
  hasPortrait
    ? pic("yigit-gokce", "Fizyoterapist Yiğit Gökce", { ratio: "4/5", sizes: "(min-width:900px) 380px, 100vw" })
    : `<div class="portrait-ph"><img src="/assets/images/logo-mark.png" alt="" width="375" height="375" loading="lazy"></div>`;

const expertCard = (h = "h3") => `
<article class="expert">
  <div class="expert__photo">${portrait()}</div>
  <div class="expert__body">
    <p class="kicker">${site.title}</p>
    <${h} class="expert__name">${site.person}</${h}>
    <p class="expert__text">Uşak'ta klinikte ve evde fizyoterapi hizmeti veriyor. Randevu, bilgi ve evde fizik tedavi talepleriniz için doğrudan ulaşabilirsiniz.</p>
    <ul class="expert__links">
      <li><a class="link-row" href="${telHref()}">${icon("phone")}<span>${site.phoneDisplay}</span></a></li>
      <li><a class="link-row" href="${waLink()}" target="_blank" rel="noopener">${icon("whatsapp")}<span>WhatsApp ile yazın</span></a></li>
      <li><a class="link-row" href="${site.instagram.url}" target="_blank" rel="noopener">${icon("instagram")}<span>@${site.instagram.handle}</span></a></li>
    </ul>
    <div class="btn-row">
      ${btn("/iletisim/#randevu", "Randevu Al", "primary", "calendar")}
      ${btn(telHref(), "Hemen Ara", "ghost", "phone")}
    </div>
  </div>
</article>`;

const faqs = [
  { q: "Randevu almak için ne yapmalıyım?", a: "Sitedeki randevu formunu doldurabilir, WhatsApp üzerinden mesaj gönderebilir veya 0507 119 02 76 numarasını arayabilirsiniz. Talebiniz alındıktan sonra uygun gün ve saat birlikte planlanır." },
  { q: "Çalışma saatleriniz nedir?", a: `${site.hours.label} ${site.hours.open} – ${site.hours.close} saatleri arasında hizmet verilmektedir. Pazar günü kapalıdır.` },
  { q: "Evde fizik tedavi hizmeti var mı?", a: "Evet. Kliniğe gelmekte zorlanan danışanlar için fizyoterapi hizmeti ev ortamında da sunulmaktadır. Hizmet bölgesi ve planlama için telefonla bilgi alabilirsiniz." },
  { q: "İlk görüşmeye gelirken yanımda ne getirmeliyim?", a: "Varsa doktor raporunuzu, görüntüleme sonuçlarınızı (MR, röntgen vb.) ve kullandığınız ilaçların listesini getirmeniz değerlendirmeyi kolaylaştırır. Rahat hareket edebileceğiniz kıyafetler tercih etmenizi öneririz." },
  { q: "Klinik engelli erişimine uygun mu?", a: "Klinikte tekerlekli sandalye erişimine uygun giriş, erişilebilir otopark, erişilebilir tuvalet ve erişilebilir oturma alanları bulunmaktadır." },
  { q: "Ücretler ve indirimler hakkında nasıl bilgi alabilirim?", a: "Ücretlendirme, değerlendirme sonrasında belirlenen uygulama planına göre değişebilir. Ücretler ile çocuklar ve aileler için indirim seçenekleri hakkında telefonla bilgi alabilirsiniz." },
];

const faqSection = () => `
<section class="section section--tint" aria-labelledby="sss-baslik">
  <div class="container narrow">
    ${sectionHead("Sık Sorulan Sorular", '<span id="sss-baslik">Merak Ettikleriniz</span>', "", true)}
    <div class="faq">
      ${faqs.map((f) => `<details class="faq__item"><summary><span>${f.q}</span><i aria-hidden="true"></i></summary><div class="faq__a"><p>${f.a}</p></div></details>`).join("")}
    </div>
  </div>
</section>`;

const faqSchema = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const serviceCards = () => `
<ul class="service-grid">
  ${services
    .map(
      (s) => `
  <li>
    <a class="service-card" href="${serviceHref(s)}">
      <div class="service-card__media">${pic(s.photo, s.photoAlt, { ratio: "3/2", sizes: "(min-width:1024px) 31vw, (min-width:640px) 46vw, 34vw" })}</div>
      <div class="service-card__body">
        <span class="service-card__ico">${icon(s.icon)}</span>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
        <span class="service-card__more" aria-hidden="true">${icon("arrow")}</span>
      </div>
    </a>
  </li>`,
    )
    .join("")}
</ul>`;

const contactSummary = () => `
<section class="section" aria-labelledby="iletisim-ozet">
  <div class="container contact-summary">
    <div class="contact-summary__info">
      ${sectionHead("İletişim", '<span id="iletisim-ozet">Kliniğe Ulaşın</span>')}
      <ul class="info-list">
        <li><span class="info-list__ico">${icon("pin")}</span><div><h3>Adres</h3><p>${fullAddress()}</p><a href="${mapsLink()}" target="_blank" rel="noopener" class="text-link">Yol tarifi al ${icon("arrow")}</a></div></li>
        <li><span class="info-list__ico">${icon("clock")}</span><div><h3>Çalışma Saatleri</h3><p>${site.hours.label}: <strong>${site.hours.open} – ${site.hours.close}</strong><br>${site.hours.closedLabel}</p></div></li>
        <li><span class="info-list__ico">${icon("phone")}</span><div><h3>Telefon</h3><p><a href="${telHref()}" class="phone-link">${site.phoneDisplay}</a></p></div></li>
      </ul>
      <div class="btn-row">${btn("/iletisim/#randevu", "Randevu Al", "primary", "calendar")}${btn(waLink(), "WhatsApp", "ghost", "whatsapp", 'target="_blank" rel="noopener"')}</div>
    </div>
    <div class="map-embed" data-map-src="${mapsEmbed()}">
      <button type="button" class="map-embed__load" data-map-load>${icon("pin")}<span>Haritayı Göster</span><small>Google Haritalar yüklenecektir</small></button>
    </div>
  </div>
</section>`;

/* ---------------- ANA SAYFA ---------------- */
export const home = () => {
  const meta: PageMeta = {
    path: "/",
    title: "Uşak Fizyoterapist Yiğit Gökce | Fizik Tedavi ve Rehabilitasyon",
    description:
      "Uşak'ta fizyoterapi ve rehabilitasyon: manuel terapi, bel-boyun ve eklem ağrıları, sporcu ve nörolojik rehabilitasyon, evde fizik tedavi. Fzt. Yiğit Gökce · 0507 119 02 76",
    jsonLd: [orgSchema(), faqSchema()],
    preload: "hero",
  };
  const ages = [
    { photo: "hizmet-postur", label: "Genç yetişkinler", alt: "Genç bir danışanın fizyoterapist eşliğinde egzersiz yapması" },
    { photo: "orta-yas", label: "Orta yaş", alt: "Orta yaşlı bir erkeğin direnç bandıyla fizyoterapi egzersizi yapması" },
    { photo: "hizmet-sporcu", label: "Sporcular", alt: "Sporcu bir danışanın rehabilitasyon egzersizi" },
    { photo: "hizmet-norolojik", label: "İleri yaş", alt: "Yaşlı bir kadının yürüteçle yürüme çalışması" },
  ];
  const body = `
<section class="hero">
  <div class="hero__media">${pic("hero", "Fizyoterapi eşliğinde esneme egzersizi yapan orta yaşlı bir erkek", { eager: true, sizes: "100vw", big: true })}</div>
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__eyebrow"><span class="dot" aria-hidden="true"></span>Uşak · Fizyoterapi ve Rehabilitasyon</p>
      <h1>Sağlıklı Hareket, Daha Güçlü Bir Yaşam.</h1>
      <p class="hero__lead">Uşak'ta kişiye özel fizyoterapi ve rehabilitasyon uygulamalarıyla hareket kabiliyetinizi destekliyor, yaşam kalitenizi artırmaya yönelik profesyonel çözümler sunuyoruz.</p>
      <div class="hero__actions">
        ${btn("/iletisim/#randevu", "Randevu Al", "primary", "calendar")}
        ${btn("/hizmetlerimiz/", "Hizmetlerimizi Keşfedin", "ghost", "arrow")}
      </div>
      <ul class="hero__facts">
        <li>${icon("clock")}<span><strong>Pzt – Cmt</strong> 08:00 – 21:00</span></li>
        <li>${icon("home")}<span><strong>Klinikte</strong> ve evde</span></li>
        <li>${icon("wheelchair")}<span><strong>Erişilebilir</strong> klinik</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section section--mint" aria-labelledby="hizmet-baslik">
  <div class="container">
    <div class="sec-head-row">
      ${sectionHead("Hizmetlerimiz", '<span id="hizmet-baslik">Her İhtiyaca Yönelik Fizyoterapi</span>', "Değerlendirme sonrasında ihtiyacınıza en uygun uygulamalar bir araya getirilir.")}
      <a class="btn btn--ghost hide-sm" href="/hizmetlerimiz/"><span>Tüm Hizmetler</span>${icon("arrow")}</a>
    </div>
    ${serviceCards()}
  </div>
</section>

<section class="section" aria-labelledby="tanitim-baslik">
  <div class="container split">
    <div class="split__media">${pic("hakkimizda", "Fizyoterapistin bir danışana omurga modeli üzerinden bilgi vermesi", { ratio: "4/5", sizes: "(min-width:1024px) 42vw, 100vw" })}</div>
    <div class="split__text">
      <p class="kicker">Hakkımda</p>
      <h2 id="tanitim-baslik">Hareket Özgürlüğünüz İçin Yanınızdayız.</h2>
      <p class="lead">Fizyoterapist Yiğit Gökce, Uşak'ta her danışanı kendi ihtiyaçları ve hedefleriyle birlikte ele alan bir fizyoterapi anlayışıyla çalışır.</p>
      <p>Süreç ayrıntılı bir değerlendirmeyle başlar. Şikâyetleriniz, günlük yaşam alışkanlıklarınız ve hedefleriniz dinlendikten sonra size özel bir uygulama ve egzersiz planı hazırlanır. Her aşamada ne yapıldığı ve neden yapıldığı açıkça paylaşılır.</p>
      <ul class="checklist">
        <li>${icon("check")}<span>Ayrıntılı ilk değerlendirme ve kişiye özel planlama</span></li>
        <li>${icon("check")}<span>Danışan odaklı, açık ve anlaşılır iletişim</span></li>
        <li>${icon("check")}<span>Klinikte ve ev ortamında fizyoterapi imkânı</span></li>
      </ul>
      ${btn("/hakkimda/", "Daha Fazla Bilgi", "text", "arrow")}
    </div>
  </div>
</section>

<section class="ages" aria-labelledby="yas-baslik">
  <div class="container ages__head">
    ${sectionHead("Her Yaşa Uygun", '<span id="yas-baslik">Gençten Yaşlıya, Herkes İçin Fizyoterapi</span>', "Fizyoterapi; masa başı çalışan gençlerden sporculara, orta yaştan ileri yaştaki büyüklerimize kadar herkesin hareket kalitesini desteklemeyi amaçlar.")}
  </div>
  <ul class="ages__grid">
    ${ages.map((a) => `<li class="age">${pic(a.photo, a.alt, { sizes: "(min-width:900px) 25vw, 50vw" })}<span class="age__label">${a.label}</span></li>`).join("")}
  </ul>
</section>

<section class="section" aria-labelledby="surec-baslik">
  <div class="container">
    ${sectionHead("Süreç Nasıl İşler?", '<span id="surec-baslik">İlk Görüşmeden Takibe, Adım Adım</span>', "", true)}
    <ol class="steps">
      <li class="step"><span class="step__n">1</span><h3>İletişim</h3><p>Formu doldurun, WhatsApp'tan yazın veya arayın; uygun gün ve saat birlikte belirlenir.</p></li>
      <li class="step"><span class="step__n">2</span><h3>Değerlendirme</h3><p>Şikâyetleriniz, hareketleriniz ve günlük yaşam ihtiyaçlarınız ayrıntılı olarak değerlendirilir.</p></li>
      <li class="step"><span class="step__n">3</span><h3>Kişiye Özel Plan</h3><p>Uygulama ve egzersiz planınız hedeflerinize göre hazırlanır ve sizinle paylaşılır.</p></li>
      <li class="step"><span class="step__n">4</span><h3>Takip</h3><p>Süreç boyunca ilerlemeniz izlenir, program ihtiyaçlarınıza göre güncellenir.</p></li>
    </ol>
  </div>
</section>

<section class="section section--deep" aria-labelledby="yaklasim-baslik">
  <div class="container split split--reverse">
    <div class="split__media">${pic("yaklasim", "Yaşlı bir kadın danışanın el ele tutularak dinlendiği samimi bir an", { ratio: "4/5", sizes: "(min-width:1024px) 42vw, 100vw" })}</div>
    <div class="split__text">
      <p class="kicker kicker--light">Danışan Odaklı Yaklaşım</p>
      <h2 id="yaklasim-baslik">Her Danışanımız, Kendine Özel Bir Yaklaşımı Hak Eder.</h2>
      <p class="lead">Fizyoterapi sürecinde her bireyin ihtiyaçları ve hedefleri farklıdır. Bu nedenle değerlendirme, uygulama ve egzersiz planlamasını kişiye özel olarak ele alıyoruz.</p>
      <p>Süreç boyunca danışanlarımızın ihtiyaçlarını anlamaya, doğru bilgilendirme yapmaya ve güvene dayalı bir iletişim kurmaya önem veriyoruz.</p>
      <ul class="value-list">
        <li><span>${icon("chat")}</span><div><h3>Dinleyen bir yaklaşım</h3><p>Şikâyetleriniz ve beklentileriniz acele edilmeden dinlenir.</p></div></li>
        <li><span>${icon("info")}</span><div><h3>Açık bilgilendirme</h3><p>Uygulamaların amacı ve süreç anlaşılır şekilde anlatılır.</p></div></li>
        <li><span>${icon("heart")}</span><div><h3>Güvene dayalı iletişim</h3><p>Süreç boyunca sorularınıza ulaşılabilir olmak önemsenir.</p></div></li>
      </ul>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="uzman-baslik">
  <div class="container">
    ${sectionHead("Fizyoterapistiniz", '<span id="uzman-baslik">Fzt. Yiğit Gökce</span>', "", true)}
    ${expertCard()}
  </div>
</section>

<section class="feature-banner" aria-labelledby="evde-baslik">
  <div class="feature-banner__media">${pic("evde-fizik-tedavi", "Ev ortamında yaşlı bir kadınla sohbet eden bir sağlık çalışanı", { sizes: "100vw", big: true })}</div>
  <div class="container feature-banner__inner">
    <div class="feature-banner__text">
      <p class="kicker kicker--light">Evde Fizik Tedavi</p>
      <h2 id="evde-baslik">Fizyoterapi Hizmeti Bulunduğunuz Yerde.</h2>
      <p>Yaşlı bireyler, hareket etmekte zorlanan ve kliniğe ulaşmakta güçlük yaşayan danışanlar için fizyoterapi hizmeti ev ortamında sunulur.</p>
      <div class="btn-row">
        ${btn("/evde-fizik-tedavi/", "Detaylı Bilgi", "light", "arrow")}
        ${btn(telHref(), "Bilgi Al", "outline-light", "phone")}
      </div>
    </div>
  </div>
</section>

${facilitiesSection()}
${faqSection()}
${contactSummary()}
`;
  return layout(meta, body);
};

/* ---------------- HAKKIMDA ---------------- */
export const about = () => {
  const crumbs = [{ href: "/hakkimda/", label: "Hakkımda" }];
  const meta: PageMeta = {
    path: "/hakkimda/",
    title: "Hakkımda | Fizyoterapist Yiğit Gökce – Uşak",
    description: "Fizyoterapist Yiğit Gökce: Uşak'ta kişiye özel değerlendirme ve danışan odaklı yaklaşımla klinikte ve evde fizyoterapi ve rehabilitasyon.",
    jsonLd: [crumbSchema(crumbs), { "@context": "https://schema.org", "@type": "Person", name: site.person, jobTitle: site.title, telephone: site.phoneE164, sameAs: [site.instagram.url], worksFor: { "@id": orgId } }],
    preload: "hakkimizda",
  };
  const body = `
${pageHero({
  kicker: "Hakkımda",
  title: "Hareket Özgürlüğünüz İçin Yanınızdayız.",
  lead: "Uşak'ta her danışanı kendi ihtiyaçları ve hedefleriyle ele alan, güvene dayalı bir fizyoterapi anlayışı.",
  crumbs,
  photo: { name: "hakkimizda", alt: "Fizyoterapistin bir danışana omurga modeli üzerinden bilgi vermesi" },
})}
<section class="section">
  <div class="container prose-grid">
    <div class="prose">
      <h2>Fizyoterapist Yiğit Gökce</h2>
      <p>Fizyoterapist Yiğit Gökce, Uşak Merkez'de Ova Caddesi üzerindeki kliniğinde ve danışanlarının evlerinde fizyoterapi ve rehabilitasyon hizmeti vermektedir.</p>
      <h2>Nasıl Çalışırım?</h2>
      <p>Her fizyoterapi süreci, ayrıntılı bir değerlendirmeyle başlar. Şikâyetleriniz, hareket kabiliyetiniz, günlük yaşam alışkanlıklarınız ve hedefleriniz birlikte ele alınır. Bu değerlendirmenin ardından size özel bir uygulama ve egzersiz planı hazırlanır ve süreç boyunca ilerlemenize göre güncellenir.</p>
      <p>Uygulamaların amacını ve sürecin nasıl ilerleyeceğini açıkça paylaşmak, sorularınıza zaman ayırmak önemlidir. Seanslar arasında evde uygulayabileceğiniz egzersizler de sizinle birlikte planlanır.</p>
      <h2>Kimlere Hizmet Veriyorum?</h2>
      <p>Gençlerden yaşlılara, masa başında çalışanlardan sporculara kadar farklı yaş ve ihtiyaçtaki danışanlara hizmet verilir. Kliniğe gelmekte zorlanan danışanlar için hizmet ev ortamına da taşınır.</p>
    </div>
    <aside>${expertCard("h2")}</aside>
  </div>
</section>
${facilitiesSection()}
${ctaBand()}`;
  return layout(meta, body);
};

/* ---------------- HİZMETLER ---------------- */
export const servicesIndex = () => {
  const crumbs = [{ href: "/hizmetlerimiz/", label: "Hizmetlerimiz" }];
  const meta: PageMeta = {
    path: "/hizmetlerimiz/",
    title: "Hizmetlerimiz | Uşak Fizik Tedavi ve Rehabilitasyon – Fzt. Yiğit Gökce",
    description: "Uşak'ta omurga ve eklem ağrıları, manuel terapi, postür ve egzersiz programları, sporcu rehabilitasyonu, nörolojik rehabilitasyon ve evde fizik tedavi.",
    jsonLd: [crumbSchema(crumbs)],
  };
  const body = `
${pageHero({
  kicker: "Hizmetlerimiz",
  title: "Fizyoterapi ve Rehabilitasyon Hizmetleri",
  lead: "Tüm hizmetler ayrıntılı bir değerlendirmeyle başlar; uygulama planı ihtiyaçlarınıza göre kişiye özel olarak hazırlanır.",
  crumbs,
})}
<section class="section section--mint section--tight-top">
  <div class="container">${serviceCards()}</div>
</section>
${ctaBand()}`;
  return layout(meta, body);
};

export const serviceDetail = (s: Service) => {
  const crumbs = [
    { href: "/hizmetlerimiz/", label: "Hizmetlerimiz" },
    { href: `/hizmetlerimiz/${s.slug}/`, label: s.title },
  ];
  const meta: PageMeta = {
    path: `/hizmetlerimiz/${s.slug}/`,
    title: s.seoTitle,
    description: s.seoDesc,
    jsonLd: [
      crumbSchema(crumbs),
      { "@context": "https://schema.org", "@type": "MedicalTherapy", name: s.title, description: s.seoDesc, url: `${site.url}/hizmetlerimiz/${s.slug}/`, provider: { "@id": orgId } },
    ],
    preload: s.photo,
  };
  const others = services.filter((o) => o.slug !== s.slug);
  const body = `
${pageHero({ kicker: "Hizmetlerimiz", title: s.title, lead: s.short, crumbs, photo: { name: s.photo, alt: s.photoAlt } })}
<section class="section">
  <div class="container detail-grid">
    <div class="prose">
      <h2>Bu hizmet nedir?</h2>
      <p>${s.intro}</p>
      <h2>Kimler için uygundur?</h2>
      <ul class="checklist">${s.forWhom.map((f) => `<li>${icon("check")}<span>${f}</span></li>`).join("")}</ul>
      <h2>Süreç nasıl planlanır?</h2>
      <ol class="mini-steps">${s.approach.map((a, i) => `<li><span class="mini-steps__n">${i + 1}</span><div><h3>${a.title}</h3><p>${a.text}</p></div></li>`).join("")}</ol>
      <p class="disclaimer">${icon("info")}<span>Uygulamaların türü, sıklığı ve süresi değerlendirme sonrasında kişiye özel olarak belirlenir. Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır.</span></p>
    </div>
    <aside class="side-card">
      <h2>Randevu ve Bilgi</h2>
      <p>${s.title} hakkında bilgi almak veya randevu talep etmek için ulaşın.</p>
      ${btn("/iletisim/#randevu", "Randevu Al", "primary", "calendar", "data-block")}
      <div class="side-card__row">
        <a href="${telHref()}">${icon("phone")}<span><small>Telefon</small>${site.phoneDisplay}</span></a>
        <a href="${waLink(`Merhaba, ${s.title} hakkında bilgi almak istiyorum.`)}" target="_blank" rel="noopener">${icon("whatsapp")}<span><small>Mesaj</small>WhatsApp</span></a>
      </div>
      <p class="side-card__hours">${icon("clock")} ${site.hours.label} ${site.hours.open} – ${site.hours.close}</p>
    </aside>
  </div>
</section>
<section class="section section--mint">
  <div class="container">
    ${sectionHead("Diğer Hizmetler", "İlginizi Çekebilir")}
    <ul class="chip-links">
      ${others.map((o) => `<li><a href="${serviceHref(o)}">${icon(o.icon)}<span>${o.title}</span>${icon("chevron")}</a></li>`).join("")}
    </ul>
  </div>
</section>
${ctaBand()}`;
  return layout(meta, body);
};

/* ---------------- EVDE FİZİK TEDAVİ ---------------- */
export const homeCare = () => {
  const s = services.find((x) => x.slug === "evde-fizik-tedavi")!;
  const crumbs = [{ href: "/evde-fizik-tedavi/", label: "Evde Fizik Tedavi" }];
  const meta: PageMeta = {
    path: "/evde-fizik-tedavi/",
    title: s.seoTitle + " – Fzt. Yiğit Gökce",
    description: s.seoDesc,
    jsonLd: [crumbSchema(crumbs), { "@context": "https://schema.org", "@type": "MedicalTherapy", name: "Evde Fizik Tedavi", description: s.seoDesc, url: `${site.url}/evde-fizik-tedavi/`, provider: { "@id": orgId } }],
    preload: "evde-fizik-tedavi",
  };
  const body = `
${pageHero({
  kicker: "Evde Fizik Tedavi",
  title: "Fizyoterapi Hizmeti Bulunduğunuz Yerde.",
  lead: "Kliniğe ulaşmakta güçlük yaşayan danışanlar için değerlendirme ve fizyoterapi uygulamaları ev ortamında sunulur.",
  crumbs,
  photo: { name: "evde-fizik-tedavi", alt: "Ev ortamında yaşlı bir kadınla sohbet eden bir sağlık çalışanı" },
})}
<section class="section">
  <div class="container">
    ${sectionHead("Kimler İçin?", "Evde Fizyoterapi Kimlere Uygundur?")}
    <ul class="audience-grid">
      <li class="audience">${icon("user")}<h3>Yaşlı bireyler</h3><p>Denge, yürüme ve günlük yaşam aktivitelerinde desteğe ihtiyaç duyan büyüklerimiz.</p></li>
      <li class="audience">${icon("wheelchair")}<h3>Hareket etmekte zorlananlar</h3><p>Yatağa ya da tekerlekli sandalyeye bağlı olan veya hareketi kısıtlı danışanlar.</p></li>
      <li class="audience">${icon("clinic")}<h3>Ameliyat sonrası dönem</h3><p>Ameliyat sonrası erken dönemde evden çıkması güç olan danışanlar.</p></li>
      <li class="audience">${icon("neuro")}<h3>Nörolojik rehabilitasyon</h3><p>İnme, Parkinson, MS gibi durumlarda ev ortamında desteğe ihtiyaç duyanlar.</p></li>
    </ul>
  </div>
</section>
<section class="section section--mint">
  <div class="container split">
    <div class="split__media">${pic("hizmet-evde", "Ev ortamında koltuk değnekli yaşlı bir kadına destek verilmesi", { ratio: "4/5", sizes: "(min-width:1024px) 42vw, 100vw" })}</div>
    <div class="split__text">
      <p class="kicker">Hizmet Kapsamı</p>
      <h2>Evde Fizyoterapi Süreci</h2>
      <ul class="checklist">
        <li>${icon("check")}<span><strong>Ön görüşme:</strong> Telefonda ihtiyaçlarınız ve adresiniz dinlenir, ziyaret planı oluşturulur.</span></li>
        <li>${icon("check")}<span><strong>Ev ortamında değerlendirme:</strong> Hareket, denge ve günlük yaşam aktiviteleri kendi ortamınızda değerlendirilir.</span></li>
        <li>${icon("check")}<span><strong>Kişiye özel program:</strong> Evdeki imkânlarla uygulanabilir egzersiz ve fizyoterapi planı hazırlanır.</span></li>
        <li>${icon("check")}<span><strong>Aile ve bakım veren bilgilendirmesi:</strong> Gerektiğinde yakınlarınıza güvenli transfer ve egzersiz desteği konusunda bilgi verilir.</span></li>
        <li>${icon("check")}<span><strong>Ev düzeni önerileri:</strong> Düşme riskini azaltmaya yönelik pratik öneriler paylaşılır.</span></li>
      </ul>
    </div>
  </div>
</section>
<section class="section">
  <div class="container narrow">
    ${sectionHead("Nasıl Talep Edilir?", "Evde Fizik Tedavi İçin İletişim", "Hizmet bölgesi, uygun gün ve saatler ile ücretlendirme hakkında bilgi almak için arayabilir, WhatsApp'tan yazabilir veya randevu formunda “Evde Fizik Tedavi” seçeneğini işaretleyebilirsiniz.", true)}
    <div class="contact-options">
      <a class="contact-option" href="${telHref()}">${icon("phone")}<span><small>Telefon</small><strong>${site.phoneDisplay}</strong></span></a>
      <a class="contact-option" href="${waLink("Merhaba, evde fizik tedavi hakkında bilgi almak istiyorum.")}" target="_blank" rel="noopener">${icon("whatsapp")}<span><small>Mesaj</small><strong>WhatsApp</strong></span></a>
      <a class="contact-option contact-option--primary" href="/iletisim/?hizmet=evde-fizik-tedavi#randevu">${icon("calendar")}<span><small>Online form</small><strong>Talep Oluştur</strong></span></a>
    </div>
  </div>
</section>
${ctaBand("Evde fizyoterapi için bilgi alın.", `Ziyaret planlaması için ${site.hours.label} ${site.hours.open} – ${site.hours.close} arasında ulaşabilirsiniz.`)}`;
  return layout(meta, body);
};

/* ---------------- İLETİŞİM ---------------- */
export const contact = () => {
  const crumbs = [{ href: "/iletisim/", label: "İletişim" }];
  const meta: PageMeta = {
    path: "/iletisim/",
    title: "İletişim ve Randevu | Fizyoterapist Yiğit Gökce – Uşak",
    description: `Uşak fizyoterapi randevu: ${fullAddress()}. Tel: ${site.phoneDisplay}. ${site.hours.label} ${site.hours.open}–${site.hours.close}.`,
    jsonLd: [crumbSchema(crumbs), orgSchema()],
  };
  const svcOptions = services.map((s) => `<option value="${s.slug}">${s.title}</option>`).join("");
  const body = `
${pageHero({
  kicker: "İletişim",
  title: "İletişim ve Randevu",
  lead: "Randevu talebinizi formdan iletebilir, WhatsApp'tan yazabilir veya doğrudan arayabilirsiniz.",
  crumbs,
})}
<section class="section section--tight-top">
  <div class="container contact-grid">
    <div class="form-card" id="randevu">
      <h2>Randevu Talep Formu</h2>
      <p class="form-card__lead">Formu gönderdikten sonra uygun gün ve saati teyit etmek için sizi arayacağız. Kesin randevu telefon teyidiyle oluşur.</p>
      <form class="form" id="appointment-form" action="/api/randevu.php" method="post" novalidate data-wa="${site.phoneE164.replace(/\D/g, "")}">
        <div class="field">
          <label for="f-name">Ad Soyad <span aria-hidden="true">*</span></label>
          <input id="f-name" name="ad_soyad" type="text" autocomplete="name" required minlength="3" maxlength="80" enterkeyhint="next">
          <p class="field__err" id="f-name-err" aria-live="polite"></p>
        </div>
        <div class="field">
          <label for="f-phone">Telefon <span aria-hidden="true">*</span></label>
          <input id="f-phone" name="telefon" type="tel" inputmode="tel" autocomplete="tel" required placeholder="05XX XXX XX XX" maxlength="20" enterkeyhint="next">
          <p class="field__err" id="f-phone-err" aria-live="polite"></p>
        </div>
        <div class="field">
          <label for="f-service">İlgilenilen hizmet <span aria-hidden="true">*</span></label>
          <div class="select"><select id="f-service" name="hizmet" required>
            <option value="">Seçiniz</option>
            ${svcOptions}
            <option value="bilgi">Genel bilgi almak istiyorum</option>
          </select></div>
          <p class="field__err" id="f-service-err" aria-live="polite"></p>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="f-day">Tercih edilen gün <span aria-hidden="true">*</span></label>
            <input id="f-day" name="gun" type="date" required>
            <p class="field__hint">Pazar günleri kapalıdır.</p>
            <p class="field__err" id="f-day-err" aria-live="polite"></p>
          </div>
          <div class="field">
            <label for="f-time">Tercih edilen saat <span aria-hidden="true">*</span></label>
            <div class="select"><select id="f-time" name="saat" required>
              <option value="">Seçiniz</option>
              <option value="sabah">Sabah (08:00 – 12:00)</option>
              <option value="ogle">Öğleden sonra (12:00 – 17:00)</option>
              <option value="aksam">Akşam (17:00 – 21:00)</option>
              <option value="farketmez">Fark etmez</option>
            </select></div>
            <p class="field__err" id="f-time-err" aria-live="polite"></p>
          </div>
        </div>
        <div class="field">
          <label for="f-msg">Kısa mesaj <span class="optional">(isteğe bağlı)</span></label>
          <textarea id="f-msg" name="mesaj" rows="4" maxlength="500" aria-describedby="f-msg-hint"></textarea>
          <p class="field__hint" id="f-msg-hint">Lütfen bu alana sağlık durumunuza ilişkin ayrıntılı bilgi yazmayınız; değerlendirme görüşmede yapılır.</p>
        </div>
        <div class="hp" aria-hidden="true"><label for="f-web">Web sitesi</label><input id="f-web" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <div class="field field--check">
          <input id="f-kvkk" name="kvkk" type="checkbox" value="1" required>
          <label for="f-kvkk"><a href="/kvkk/" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a>'ni okudum; iletişim bilgilerimin randevu talebim için kullanılmasını kabul ediyorum.</label>
        </div>
        <p class="field__err" id="f-kvkk-err" aria-live="polite"></p>
        <div class="form__actions">
          <button class="btn btn--primary btn--block btn--lg" type="submit" data-submit>${icon("calendar")}<span>Randevu Talebi Gönder</span></button>
          <button class="btn btn--wa btn--block btn--lg" type="button" data-wa-send>${icon("whatsapp")}<span>WhatsApp ile Gönder</span></button>
        </div>
        <div class="form-status" role="status" aria-live="polite" hidden></div>
      </form>
    </div>
    <div class="contact-cards">
      <div class="info-card">
        <span class="info-card__ico">${icon("phone")}</span>
        <h2>Telefon</h2>
        <a class="phone-big" href="${telHref()}"><small>Fzt. ${site.person}</small><span>${site.phoneDisplay}</span></a>
        <a class="text-link" href="${waLink()}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp ile yazın</a>
      </div>
      <div class="info-card">
        <span class="info-card__ico">${icon("pin")}</span>
        <h2>Adres</h2>
        <address>${site.address.street}<br>${site.address.postalCode} ${site.address.district}/${site.address.city}, ${site.address.country}</address>
        <a href="${mapsLink()}" target="_blank" rel="noopener" class="text-link">Google Haritalar'da aç ${icon("arrow")}</a>
      </div>
      <div class="info-card">
        <span class="info-card__ico">${icon("clock")}</span>
        <h2>Çalışma Saatleri</h2>
        <dl class="hours">
          <div><dt>${site.hours.label}</dt><dd>${site.hours.open} – ${site.hours.close}</dd></div>
          <div><dt>Pazar</dt><dd>Kapalı</dd></div>
        </dl>
      </div>
      <div class="info-card">
        <span class="info-card__ico">${icon("instagram")}</span>
        <h2>Instagram</h2>
        <a class="text-link" href="${site.instagram.url}" target="_blank" rel="noopener">@${site.instagram.handle}</a>
      </div>
    </div>
  </div>
</section>
<section class="section section--mint" aria-labelledby="harita-baslik">
  <div class="container">
    ${sectionHead("Konum", '<span id="harita-baslik">Haritada Biz</span>', fullAddress())}
    <div class="map-embed map-embed--wide" data-map-src="${mapsEmbed()}">
      <button type="button" class="map-embed__load" data-map-load>${icon("pin")}<span>Haritayı Göster</span><small>Google Haritalar yüklenecektir</small></button>
    </div>
    <div class="btn-row" style="margin-top:1rem">${btn(mapsLink(), "Yol Tarifi Al", "ghost", "pin", 'target="_blank" rel="noopener"')}</div>
  </div>
</section>`;
  return layout(meta, body);
};

/* ---------------- KVKK ---------------- */
export const kvkk = () => {
  const crumbs = [{ href: "/kvkk/", label: "KVKK Aydınlatma Metni" }];
  const meta: PageMeta = {
    path: "/kvkk/",
    title: "KVKK Aydınlatma Metni | " + site.name,
    description: "Randevu ve iletişim formu aracılığıyla işlenen kişisel verilere ilişkin aydınlatma metni.",
    jsonLd: [crumbSchema(crumbs)],
  };
  const body = `
${pageHero({ kicker: "Yasal Bilgilendirme", title: "KVKK Aydınlatma Metni", lead: "Randevu ve iletişim formu aracılığıyla paylaştığınız kişisel verilere ilişkin bilgilendirme.", crumbs })}
<section class="section section--tight-top"><div class="container narrow prose">
  <p><strong>Veri sorumlusu:</strong> ${site.name}, ${fullAddress()}.</p>
  <h2>İşlenen kişisel veriler</h2>
  <p>Randevu formu aracılığıyla ad soyad, telefon numarası, ilgilenilen hizmet, tercih edilen gün ve saat ile isteğe bağlı olarak yazdığınız kısa mesaj işlenir. Formda sağlık verisi talep edilmez; lütfen mesaj alanına sağlık durumunuza ilişkin ayrıntılı bilgi yazmayınız.</p>
  <h2>İşleme amacı ve hukuki sebep</h2>
  <p>Verileriniz yalnızca randevu talebinizi değerlendirmek ve sizinle iletişime geçmek amacıyla, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 5. maddesi kapsamında bir sözleşmenin kurulmasıyla doğrudan ilgili olması hukuki sebebine dayanılarak işlenir.</p>
  <h2>Aktarım</h2>
  <p>Verileriniz üçüncü kişilerle paylaşılmaz; yalnızca web sitesinin barındırma ve e-posta hizmetlerinin teknik altyapısı üzerinde saklanır. "WhatsApp ile Gönder" seçeneğini kullanmanız hâlinde mesajınız WhatsApp uygulaması üzerinden iletilir.</p>
  <h2>Saklama süresi</h2>
  <p>Randevu talebine ilişkin veriler, talebin sonuçlandırılması için gerekli süre boyunca saklanır ve ardından silinir.</p>
  <h2>Haklarınız</h2>
  <p>KVKK'nın 11. maddesi kapsamında verilerinize ilişkin bilgi talep etme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Başvurularınızı yukarıdaki adrese yazılı olarak veya ${site.phoneDisplay} numarası üzerinden iletebilirsiniz.</p>
  <p class="disclaimer">${icon("info")}<span>Bu metin genel bir şablondur; yayına almadan önce bir hukuk danışmanı tarafından gözden geçirilmesi önerilir.</span></p>
</div></section>`;
  return layout(meta, body);
};

export const notFound = () =>
  layout(
    { path: "/404.html", title: "Sayfa Bulunamadı | " + site.name, description: "Aradığınız sayfa bulunamadı.", noindex: true },
    `<section class="section"><div class="container narrow center-block">
      <p class="kicker">404</p>
      <h1>Aradığınız sayfa bulunamadı.</h1>
      <p class="lead">Sayfa taşınmış veya kaldırılmış olabilir. Ana sayfaya dönebilir ya da doğrudan arayabilirsiniz.</p>
      <div class="btn-row btn-row--center">${btn("/", "Ana Sayfa", "primary", "arrow")}${btn(telHref(), site.phoneDisplay, "ghost", "phone")}</div>
    </div></section>`,
  );

export { esc };
