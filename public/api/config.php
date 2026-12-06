<?php
/**
 * ================================================================
 *  >>> E-POSTA AYARI BURADA <<<
 * ================================================================
 * RANDEVU FORMU AYARLARI (Hostinger)
 * --------------------------------------------------------------
 * 1) MAIL_TO: Randevu taleplerinin gönderileceği e-posta adres(ler)i.
 *    Birden fazla adres için virgülle ayırın. Boş bırakılırsa e-posta
 *    gönderilmez; talepler yalnızca yönetim sayfasında saklanır.
 * 2) MAIL_FROM: Hostinger hPanel > E-postalar bölümünden alan adınızda
 *    oluşturduğunuz bir adres olmalıdır (ör. info@fizyoterapistyigitgokce.com).
 *    Aksi hâlde e-postalar gönderilmeyebilir veya spam'e düşebilir.
 * 3) ADMIN_PASSWORD: /api/talepler.php sayfasının şifresi.
 *    Varsayılan değer değiştirilmeden yönetim sayfası açılmaz.
 */
return [
    'MAIL_TO'        => '',   // <-- Taleplerin geleceği e-posta adresini yazın
    'MAIL_FROM'      => 'info@fizyoterapistyigitgokce.com',
    'MAIL_SUBJECT'   => 'Yeni randevu talebi – Web sitesi',
    'ADMIN_PASSWORD' => 'DEGISTIRIN',
    // Aynı IP'den 10 dakikada izin verilen en fazla talep sayısı
    'RATE_LIMIT'     => 5,
    // Talepler kaç gün saklansın (KVKK: gerekli süreden fazla saklamayın)
    'RETENTION_DAYS' => 90,
];
