/**
 * Hizmet içerikleri. Metinler genel bilgilendirme amaçlıdır;
 * sonuç vaadi veya tanı ifadesi içermeyecek şekilde yazılmıştır.
 */
export type Service = {
  slug: string;
  title: string;
  short: string;
  photo: string;
  photoAlt: string;
  icon: string;
  seoTitle: string;
  seoDesc: string;
  intro: string;
  forWhom: string[];
  approach: { title: string; text: string }[];
  note?: string;
  detailPhoto?: { name: string; alt: string };
};

export const services: Service[] = [
  {
    slug: "ortopedik-fizyoterapi",
    detailPhoto: { name: "yigit-yasli", alt: "Fizyoterapist Yiğit Gökce'nin yaşlı bir kadın danışanın omuz hareketini değerlendirmesi" },
    title: "Ortopedik Fizyoterapi",
    short: "Kas-iskelet sistemi rahatsızlıkları; bel, boyun, omuz ve diz ağrıları için kişiye özel fizyoterapi programları.",
    photo: "hizmet-omurga",
    photoAlt: "Fizyoterapistin bel ağrısı yaşayan bir danışanın sırt bölgesini değerlendirmesi",
    icon: "spine",
    seoTitle: "Uşak Ortopedik Fizyoterapi | Bel, Boyun ve Eklem Ağrıları – Fzt. Yiğit Gökce",
    seoDesc:
      "Uşak'ta bel, boyun, sırt, omuz ve diz ağrılarına yönelik kişiye özel fizyoterapi ve egzersiz programları. Randevu için arayın.",
    intro:
      "Bel, boyun ve sırt ağrıları; omuz, diz ve kalça gibi eklemlerde yaşanan hareket kısıtlılıkları günlük yaşamı doğrudan etkiler. Fizyoterapi sürecinde ağrının yaşandığı bölgeyi tek başına değil, duruşunuz, hareket alışkanlıklarınız ve günlük yaşam ihtiyaçlarınızla birlikte ele alırız.",
    forWhom: [
      "Bel ve boyun bölgesinde ağrı ya da hareket kısıtlılığı yaşayanlar",
      "Bel ve boyun fıtığı ile ilişkili şikâyetleri olanlar",
      "Omuz, diz ve kalça eklemlerinde hareket güçlüğü yaşayanlar",
      "Uzun süre masa başında çalışan ve sırt ağrısı yaşayanlar",
      "Ameliyat sonrası rehabilitasyon sürecindeki danışanlar",
    ],
    approach: [
      { title: "Değerlendirme", text: "Şikâyetlerinizi, hareket açıklığınızı, kas kuvvetinizi ve duruşunuzu ayrıntılı olarak değerlendiririz." },
      { title: "Kişiye özel plan", text: "Değerlendirme sonucuna göre manuel teknikler, egzersiz ve uygun fizyoterapi uygulamalarından oluşan bir plan hazırlarız." },
      { title: "Ev egzersizleri", text: "Seanslar arasında uygulayabileceğiniz, anlaşılır ve güvenli egzersizleri birlikte öğreniriz." },
    ],
  },
  {
    slug: "manuel-terapi",
    detailPhoto: { name: "yigit-manuel", alt: "Fizyoterapist Yiğit Gökce'nin genç bir danışana omuz bölgesinde manuel terapi uygulaması" },
    title: "Manuel Terapi",
    short: "Ağrı yönetimi, eklem hareketliliği ve fonksiyonel iyileşme için el ile uygulanan teknikler.",
    photo: "hizmet-manuel",
    photoAlt: "Fizyoterapistin danışanın boyun ve omuz bölgesine manuel uygulama yapması",
    icon: "hands",
    seoTitle: "Uşak Manuel Terapi | Fizyoterapist Yiğit Gökce",
    seoDesc:
      "Uşak'ta manuel terapi: eklem ve yumuşak doku odaklı, el ile uygulanan fizyoterapi teknikleri. Kişiye özel değerlendirme ile planlanır.",
    intro:
      "Manuel terapi, fizyoterapistin elleriyle eklem, kas ve yumuşak dokulara yönelik uyguladığı teknikleri kapsar. Amaç; hareketi kolaylaştırmak, dokuların esnekliğini desteklemek ve egzersiz programına daha rahat katılımınızı sağlamaktır.",
    forWhom: [
      "Eklem hareketlerinde kısıtlılık hissedenler",
      "Kas gerginliği ve tutukluğu yaşayanlar",
      "Boyun, sırt ve bel bölgesinde hareket güçlüğü olanlar",
      "Egzersiz programına destek olarak manuel uygulama gereken danışanlar",
    ],
    approach: [
      { title: "Uygunluk değerlendirmesi", text: "Manuel terapinin sizin için uygun olup olmadığını değerlendirme sonrasında belirleriz." },
      { title: "Kontrollü uygulama", text: "Teknikler, konforunuz gözetilerek ve süreç boyunca sizinle iletişim halinde uygulanır." },
      { title: "Egzersizle bütünleşme", text: "Manuel uygulamaları, kalıcı alışkanlıklar kazandıracak egzersizlerle destekleriz." },
    ],
  },
  {
    slug: "postur-ve-egzersiz-programlari",
    title: "Postür ve Egzersiz Programları",
    short: "Duruş bozukluklarına yönelik analiz ve kişiye özel, ölçülebilir egzersiz programları.",
    photo: "hizmet-postur",
    photoAlt: "Genç bir danışanın fizyoterapist eşliğinde dambılla omuz egzersizi yapması",
    icon: "posture",
    seoTitle: "Uşak Postür Analizi ve Egzersiz Programları | Fizyoterapi",
    seoDesc:
      "Uşak'ta postür değerlendirmesi ve kişiye özel egzersiz programları. Duruş alışkanlıkları, esneklik ve kuvvet odaklı fizyoterapi.",
    intro:
      "Uzun süre oturmak, telefon ve bilgisayar kullanımı, tek taraflı yük taşıma gibi alışkanlıklar zamanla duruşu etkileyebilir. Postür değerlendirmesiyle duruş alışkanlıklarınızı inceler; esneklik, kuvvet ve farkındalık odaklı bir egzersiz programı hazırlarız.",
    forWhom: [
      "Öne eğik baş, yuvarlak omuz gibi duruş alışkanlıkları olanlar",
      "Masa başında uzun süre çalışanlar",
      "Düzenli egzersize güvenli şekilde başlamak isteyenler",
      "Gençler ve yetişkinlerde duruş farkındalığı kazanmak isteyenler",
    ],
    approach: [
      { title: "Postür analizi", text: "Duruşunuzu farklı açılardan değerlendirir, kas dengesizliklerini belirleriz." },
      { title: "Hedefe yönelik program", text: "Esneklik, kuvvet ve denge çalışmalarını sizin seviyenize göre planlarız." },
      { title: "Düzenli takip", text: "Programı ilerlemenize göre güncelleyerek sürdürülebilir hâle getiririz." },
    ],
  },
  {
    slug: "sporcu-fizyoterapi",
    title: "Sporcu Fizyoterapi",
    short: "Spor yaralanmaları sonrası rehabilitasyon ve performansı destekleyen kişiye özel çalışmalar.",
    photo: "hizmet-sporcu",
    photoAlt: "Fizyoterapistin sporcu bir danışanla bacak rehabilitasyon egzersizi yapması",
    icon: "sport",
    seoTitle: "Uşak Sporcu Fizyoterapi | Spor Yaralanmaları Rehabilitasyonu – Fzt. Yiğit Gökce",
    seoDesc:
      "Uşak'ta sporcu sağlığı ve rehabilitasyonu: spor yaralanmaları sonrası fizyoterapi, kuvvet, denge ve sahaya dönüş hazırlığı.",
    intro:
      "Amatör ya da profesyonel fark etmeksizin spor yapan bireylerde burkulmalar, kas zorlanmaları, bağ yaralanmaları ve ameliyat sonrası süreçler özel bir rehabilitasyon planı gerektirir. Sporunuzun gereksinimlerini dikkate alarak kademeli bir program hazırlarız.",
    forWhom: [
      "Ayak bileği burkulması, kas zorlanması gibi spor yaralanması yaşayanlar",
      "Ön çapraz bağ, menisküs gibi ameliyatlar sonrası rehabilitasyon sürecindekiler",
      "Spora güvenli dönüş için hazırlanan sporcular",
      "Performans ve yaralanma önleme odaklı çalışmak isteyenler",
    ],
    approach: [
      { title: "Fonksiyonel değerlendirme", text: "Hareket kalitesi, kuvvet ve denge düzeyinizi sporunuzun gereksinimlerine göre değerlendiririz." },
      { title: "Kademeli rehabilitasyon", text: "Programı aşamalı olarak yoğunlaştırır, her aşamada kontrollü ilerleriz." },
      { title: "Spora dönüş hazırlığı", text: "Sporunuza özgü hareketleri programa dâhil ederek dönüş sürecini planlarız." },
    ],
  },
  {
    slug: "norolojik-rehabilitasyon",
    title: "Nörolojik Rehabilitasyon",
    short: "İnme, Parkinson, MS gibi nörolojik durumlarda hareket, denge ve günlük yaşam bağımsızlığına yönelik çalışmalar.",
    photo: "hizmet-norolojik",
    photoAlt: "Yaşlı bir kadının yürüteçle yürüme çalışması sırasında destek alması",
    icon: "neuro",
    seoTitle: "Uşak Nörolojik Rehabilitasyon | İnme, Parkinson, MS Fizyoterapi",
    seoDesc:
      "Uşak'ta nörolojik rehabilitasyon: inme sonrası, Parkinson ve MS gibi durumlarda denge, yürüme ve günlük yaşam aktivitelerine yönelik fizyoterapi.",
    intro:
      "Nörolojik rehabilitasyon; inme (felç), Parkinson hastalığı, multipl skleroz (MS) ve benzeri nörolojik durumlarda hareket, denge, yürüme ve günlük yaşam aktivitelerine yönelik fizyoterapi uygulamalarını kapsar. Süreci danışanımız ve ailesiyle birlikte planlarız.",
    forWhom: [
      "İnme (felç) sonrası rehabilitasyon sürecindeki bireyler",
      "Parkinson hastalığı olan ve hareket, denge desteğine ihtiyaç duyanlar",
      "Multipl skleroz (MS) tanısı olan bireyler",
      "Denge kaybı ve düşme riski yaşayan yaşlı bireyler",
    ],
    approach: [
      { title: "Kapsamlı değerlendirme", text: "Hareket, denge, yürüme ve günlük yaşam aktivitelerindeki ihtiyaçlarınızı değerlendiririz." },
      { title: "Aileyle iş birliği", text: "Gerektiğinde aile bireylerini ve bakım verenleri sürece dâhil eder, bilgilendiririz." },
      { title: "Klinikte veya evde", text: "Kliniğe gelmekte zorlananlar için uygulamaları ev ortamında da planlayabiliriz." },
    ],
  },
  {
    slug: "evde-fizik-tedavi",
    title: "Evde Fizik Tedavi",
    short: "Kliniğe gelmekte zorlanan danışanlar için fizyoterapi hizmetinin ev ortamında sunulması.",
    photo: "hizmet-evde",
    photoAlt: "Ev ortamında koltuk değnekli yaşlı bir kadına destek verilmesi",
    icon: "home",
    seoTitle: "Uşak Evde Fizik Tedavi | Evde Fizyoterapi Hizmeti",
    seoDesc:
      "Uşak'ta evde fizik tedavi ve fizyoterapi hizmeti. Yaşlı, hareket etmekte zorlanan ve kliniğe ulaşamayan danışanlar için. Bilgi için arayın.",
    intro:
      "Yaşlı bireyler, ameliyat sonrası dönemdeki danışanlar ve kliniğe ulaşmakta güçlük çeken kişiler için fizyoterapi hizmetini ev ortamında sunuyoruz.",
    forWhom: [],
    approach: [],
  },
];

const ORDER = ["ortopedik-fizyoterapi", "sporcu-fizyoterapi", "manuel-terapi", "postur-ve-egzersiz-programlari", "norolojik-rehabilitasyon", "evde-fizik-tedavi"];
services.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
