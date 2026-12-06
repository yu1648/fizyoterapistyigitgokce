# Fizyoterapist Yiğit Gökce · Web Sitesi

Alan adı: **fizyoterapistyigitgokce.com**. Site mobil öncelikli tasarlandı ve statik HTML olarak üretiliyor. Randevu formu PHP ile çalışıyor; Hostinger'da ek kurulum gerekmez.

## Hostinger'a yükleme (adım adım)

1. **hPanel → Web Siteleri → Yönet → Dosya Yöneticisi**'ni açın ve `public_html` klasörüne girin.
2. Klasörde Hostinger'ın varsayılan `default.php` veya `index.php` dosyası varsa silin.
3. **`public_html-yukle.zip`** dosyasını bu klasöre yükleyin.
4. Zip dosyasına sağ tıklayıp **Extract / Çıkart** seçin. Hedef olarak `public_html` klasörünü bırakın (alt klasör oluşturmayın). `index.html`, `assets`, `api` ve `.htaccess` doğrudan `public_html` içinde olmalıdır.
5. Zip dosyasını silin.
6. **hPanel → Güvenlik → SSL** bölümünden ücretsiz SSL'i etkinleştirin. `.htaccess` dosyası siteyi otomatik olarak `https://` ve www'suz adrese yönlendirir.
7. **E-posta ayarı:** hPanel → E-postalar bölümünden `info@fizyoterapistyigitgokce.com` adresini oluşturun. Ardından Dosya Yöneticisi'nde **`public_html/api/config.php`** dosyasını açın:
   - `MAIL_TO` → taleplerin geleceği e-posta adresi (ör. kişisel Gmail adresiniz)
   - `MAIL_FROM` → az önce oluşturduğunuz `info@...` adresi
   - `ADMIN_PASSWORD` → güçlü bir şifre
8. Siteden bir test randevusu gönderin. Gelen talepleri **https://fizyoterapistyigitgokce.com/api/talepler.php** adresinden şifrenizle görebilirsiniz.

> Not: `.htaccess` ile `.` ile başlayan diğer dosyalar Dosya Yöneticisi'nde gizli görünebilir. Sağ üstteki ayarlardan "gizli dosyaları göster" seçeneğini açabilirsiniz.

## Randevu formu

- Formdaki **"Randevu Talebi Gönder"** düğmesi talebi sunucuya kaydeder ve `MAIL_TO` doluysa e-postayla da iletir.
- **"WhatsApp ile Gönder"** düğmesi formdaki bilgileri hazır bir mesaj olarak 0507 119 02 76 numarasına WhatsApp'ta açar.
- Spam koruması (gizli alan ve hız sınırı) ile sunucu tarafında yeniden doğrulama vardır: telefon biçimi, Pazar günü ve geçmiş tarih kontrolü.
- Talepler 90 gün sonra otomatik silinir. Formda sağlık verisi istenmez.

## Bilgileri düzenleme

Değişiklikten sonra `npm install` (yalnızca ilk sefer) ve `npm run build` çalıştırın. `dist/` klasörünün içeriğini yeniden yükleyin.

| Ne değişecek? | Dosya |
|---|---|
| Telefon, adres, saatler, Instagram, alan adı | `src/data/site.ts` |
| Hizmet metinleri, SEO başlıkları | `src/data/services.ts` |
| Sayfa içerikleri ve SSS | `src/pages.ts` |
| Renkler, yazı tipleri, yerleşim | `public/assets/css/main.css` |
| Logo | `public/assets/images/logo.png`, `logo-light.png` (koyu zemin), `logo-mark.png` (simge) |
| Fotoğraflar | `photos/` klasörü |

## Fotoğraflar

- Sitedeki fotoğraflar **Pexels**'ten seçildi. Pexels Lisansı ticari kullanıma izin verir ve kaynak gösterme zorunlu değildir. Kaynak listesi: `assets/images/photos/KAYNAKLAR.txt`.
- Bu fotoğraflar temsilidir; kliniğin kendi mekânını göstermez. Alt metinler de bu nedenle genel ifadelerle yazıldı.
- **Yiğit Bey'in portresi:** Gerçek bir portre fotoğrafını `photos/yigit-gokce.jpg` adıyla ekleyip `npm run build` çalıştırın. Fotoğraf "Fizyoterapistiniz" kartında otomatik olarak logonun yerine geçer. En uygunu dikey (4:5), omuz hizasından ve doğal ışıkta çekilmiş bir fotoğraftır.
- Herhangi bir fotoğrafı değiştirmek için aynı adla yeni bir dosya koymanız yeterlidir. Site, 640/1200/1920 px genişliğinde WebP ve JPG sürümlerini kendisi üretir.

## Teknik yapı

- TypeScript tabanlı derleme (`src/`) ile bileşenlerden statik HTML üretilir. Sunucuda Node.js gerekmez. JavaScript yaklaşık 8 KB'tır.
- SEO: Her sayfaya özel başlık ve açıklama, canonical, Open Graph paylaşım görseli, `sitemap.xml`, `robots.txt` ve schema.org verileri (Physiotherapy, FAQPage, BreadcrumbList, MedicalTherapy, Person).
- `.htaccess`: HTTPS ve www'suz adrese yönlendirme, temiz URL, eski adreslerin yönlendirilmesi, önbellekleme, GZIP ve form verilerinin korunması.
- Test: `npm run preview` ile yerel sunucu açıkken `node scripts/qa.mjs`, 320–1440 px arasındaki 11 ekran boyutunda yatay taşma ve dokunma alanı kontrolü yapar.

## Yayından önce

- [ ] Adres ve çalışma saatlerinin güncel olduğunu kontrol edin (`src/data/site.ts`)
- [ ] `api/config.php` → `MAIL_TO`, `MAIL_FROM`, `ADMIN_PASSWORD`
- [ ] SSL etkin
- [ ] Test randevusu gönderildi ve e-posta geldi
- [ ] Google Search Console'a `https://fizyoterapistyigitgokce.com/sitemap.xml` gönderildi
- [ ] Google İşletme Profili'ne web sitesi adresi eklendi
- [ ] KVKK metni bir hukukçuya gösterildi
