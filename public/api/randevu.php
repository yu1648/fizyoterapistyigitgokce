<?php
/**
 * Randevu talep uç noktası.
 * POST alanları: ad_soyad, telefon, hizmet, gun, saat, mesaj, kvkk, website (bal tuzağı)
 * Yanıt: JSON { ok: bool, message: string }
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$cfg = require __DIR__ . '/config.php';
require __DIR__ . '/lib.php';

function out(int $code, bool $ok, string $msg): void
{
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'message' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    out(405, false, 'Geçersiz istek.');
}

// Aynı site kontrolü (tarayıcı Origin başlığı gönderiyorsa)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $host)) {
    out(403, false, 'Geçersiz istek kaynağı.');
}

// Bal tuzağı: botlar bu gizli alanı doldurur. Sessizce başarı döndür.
if (trim((string)($_POST['website'] ?? '')) !== '') {
    out(200, true, 'Talebiniz alındı.');
}

$str = static function (string $k, int $max) {
    $v = trim((string)($_POST[$k] ?? ''));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr($v, 0, $max, 'UTF-8');
};

$data = [
    'ad_soyad' => $str('ad_soyad', 80),
    'telefon'  => preg_replace('/\D/', '', $str('telefon', 20)) ?? '',
    'hizmet'   => $str('hizmet', 60),
    'gun'      => $str('gun', 10),
    'saat'     => $str('saat', 20),
    'mesaj'    => $str('mesaj', 500),
];

$errors = [];
if (mb_strlen($data['ad_soyad'], 'UTF-8') < 3) $errors[] = 'Ad soyad';
if (str_starts_with($data['telefon'], '90') && strlen($data['telefon']) === 12) $data['telefon'] = substr($data['telefon'], 2);
if ($data['telefon'] !== '' && $data['telefon'][0] !== '0') $data['telefon'] = '0' . $data['telefon'];
if (!preg_match('/^0[2-58]\d{9}$/', $data['telefon'])) $errors[] = 'Telefon';
if (!isset(SERVICES[$data['hizmet']])) $errors[] = 'Hizmet';
if (!isset(TIMES[$data['saat']])) $errors[] = 'Saat';
$d = DateTime::createFromFormat('!Y-m-d', $data['gun'], new DateTimeZone('Europe/Istanbul'));
$todayTr = new DateTime('today', new DateTimeZone('Europe/Istanbul'));
if (!$d || $d->format('Y-m-d') !== $data['gun'] || $d < $todayTr || $d->format('w') === '0') $errors[] = 'Gün';
if (($_POST['kvkk'] ?? '') !== '1') $errors[] = 'KVKK onayı';

if ($errors) {
    out(422, false, 'Lütfen şu alanları kontrol ediniz: ' . implode(', ', $errors) . '.');
}

// Basit hız sınırı (IP başına)
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
if (!rate_ok($ip, (int)$cfg['RATE_LIMIT'])) {
    out(429, false, 'Kısa sürede çok fazla talep gönderildi. Lütfen bizi telefonla arayınız.');
}

$record = $data + [
    'id'      => bin2hex(random_bytes(6)),
    'zaman'   => (new DateTime('now', new DateTimeZone('Europe/Istanbul')))->format('Y-m-d H:i:s'),
    'durum'   => 'yeni',
];

if (!store_request($record, (int)$cfg['RETENTION_DAYS'])) {
    out(500, false, 'Talebiniz kaydedilemedi.');
}

// E-posta bildirimi (yapılandırılmışsa)
if (trim($cfg['MAIL_TO']) !== '') {
    $lines = [
        'Web sitesinden yeni bir randevu talebi alındı.',
        '',
        'Ad Soyad       : ' . $record['ad_soyad'],
        'Telefon        : ' . format_phone($record['telefon']),
        'Hizmet         : ' . SERVICES[$record['hizmet']],
        'Tercih gün     : ' . $d->format('d.m.Y') . ' (' . TR_DAYS[(int)$d->format('w')] . ')',
        'Tercih saat    : ' . TIMES[$record['saat']],
        'Mesaj          : ' . ($record['mesaj'] !== '' ? $record['mesaj'] : '-'),
        '',
        'Gönderim zamanı: ' . $record['zaman'],
        '',
        'Lütfen danışanı arayarak randevuyu teyit ediniz.',
    ];
    $subject = '=?UTF-8?B?' . base64_encode($cfg['MAIL_SUBJECT'] . ' – ' . $record['ad_soyad']) . '?=';
    $headers = [
        'From: =?UTF-8?B?' . base64_encode('Web Sitesi Randevu') . '?= <' . $cfg['MAIL_FROM'] . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    @mail($cfg['MAIL_TO'], $subject, implode("\r\n", $lines), implode("\r\n", $headers), '-f' . $cfg['MAIL_FROM']);
}

out(200, true, 'Talebiniz alındı.');
