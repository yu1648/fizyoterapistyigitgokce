/**
 * ============================================================
 *  İŞLETME BİLGİLERİ — TEK DÜZENLEME NOKTASI
 * ============================================================
 *  Telefon, adres, çalışma saatleri ve Instagram bilgilerini
 *  yalnızca bu dosyadan değiştirin, ardından `npm run build`.
 * ============================================================
 */

export const site = {
  /** Alan adı (sonunda / olmadan). */
  url: "https://fizyoterapistyigitgokce.com",

  name: "Fizyoterapist Yiğit Gökce",
  person: "Yiğit Gökce",
  title: "Fizyoterapist",

  phoneDisplay: "0507 119 02 76",
  phoneE164: "+905071190276",

  address: {
    street: "Fatih Mahallesi, Ova Caddesi, No: 92",
    postalCode: "64300",
    district: "Merkez",
    city: "Uşak",
    country: "Türkiye",
    countryCode: "TR",
  },

  /** Google Haritalar'da işletme kaydınız varsa bağlantısını buraya yazın. */
  mapsUrl: "",

  hours: {
    label: "Pazartesi – Cumartesi",
    open: "08:00",
    close: "21:00",
    closedLabel: "Pazar: Kapalı",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },

  instagram: { handle: "fztyigitgokce", url: "https://www.instagram.com/fztyigitgokce/" },
};

export const fullAddress = () =>
  `${site.address.street}, ${site.address.postalCode} ${site.address.district}/${site.address.city}`;

export const mapsLink = () =>
  site.mapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.address.street}, ${site.address.postalCode} ${site.address.district} ${site.address.city}`,
  )}`;

export const mapsEmbed = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(
    `${site.address.street}, ${site.address.postalCode} ${site.address.district}, ${site.address.city}`,
  )}&output=embed&hl=tr`;

export const waNumber = () => site.phoneE164.replace(/\D/g, "");
export const waLink = (text = "Merhaba, randevu hakkında bilgi almak istiyorum.") =>
  `https://wa.me/${waNumber()}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hizmetlerimiz/", label: "Hizmetlerimiz" },
  { href: "/hakkimda/", label: "Hakkımda" },
  { href: "/evde-fizik-tedavi/", label: "Evde Fizik Tedavi" },
  { href: "/iletisim/", label: "İletişim" },
];
