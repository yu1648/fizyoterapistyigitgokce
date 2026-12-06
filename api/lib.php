<?php
declare(strict_types=1);

const DATA_DIR = __DIR__ . '/data';
const DATA_FILE = DATA_DIR . '/talepler.data.php';
// Dosya doğrudan istense bile PHP olarak çalışır ve hiçbir veri göstermez.
const GUARD = "<?php http_response_code(404); exit; ?>\n";

const SERVICES = [
    'omurga-ve-eklem-agrilari'          => 'Omurga ve Eklem Ağrıları',
    'manuel-terapi'                     => 'Manuel Terapi',
    'postur-ve-egzersiz-programlari'    => 'Postür ve Egzersiz Programları',
    'sporcu-sagligi-ve-rehabilitasyonu' => 'Sporcu Sağlığı ve Rehabilitasyonu',
    'norolojik-rehabilitasyon'          => 'Nörolojik Rehabilitasyon',
    'evde-fizik-tedavi'                 => 'Evde Fizik Tedavi',
    'bilgi'                             => 'Genel bilgi',
];
const TIMES = [
    'sabah'     => 'Sabah (08:00 – 12:00)',
    'ogle'      => 'Öğleden sonra (12:00 – 17:00)',
    'aksam'     => 'Akşam (17:00 – 21:00)',
    'farketmez' => 'Fark etmez',
];
const TR_DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

function ensure_data_dir(): void
{
    if (!is_dir(DATA_DIR)) {
        @mkdir(DATA_DIR, 0750, true);
    }
    $ht = DATA_DIR . '/.htaccess';
    if (!file_exists($ht)) {
        @file_put_contents($ht, "Require all denied\nDeny from all\n");
    }
    $idx = DATA_DIR . '/index.html';
    if (!file_exists($idx)) {
        @file_put_contents($idx, '');
    }
}

function format_phone(string $p): string
{
    return preg_replace('/^(\d{4})(\d{3})(\d{2})(\d{2})$/', '$1 $2 $3 $4', $p) ?? $p;
}

function rate_ok(string $ip, int $limit): bool
{
    ensure_data_dir();
    $file = DATA_DIR . '/rate.data.php';
    $fh = @fopen($file, 'c+');
    if (!$fh) return true;
    flock($fh, LOCK_EX);
    $raw = (string)stream_get_contents($fh);
    $raw = str_starts_with($raw, '<?php') ? substr($raw, strlen(GUARD)) : $raw;
    $all = json_decode($raw ?: '{}', true) ?: [];
    $now = time();
    $key = hash('sha256', $ip);
    foreach ($all as $k => $times) {
        $all[$k] = array_values(array_filter($times, static fn($t) => $t > $now - 600));
        if (!$all[$k]) unset($all[$k]);
    }
    $count = count($all[$key] ?? []);
    $ok = $count < $limit;
    if ($ok) $all[$key][] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, GUARD . json_encode($all));
    flock($fh, LOCK_UN);
    fclose($fh);
    return $ok;
}

/** @return array<int, array<string, string>> */
function read_requests(): array
{
    if (!file_exists(DATA_FILE)) return [];
    $out = [];
    foreach (file(DATA_FILE, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        if (str_starts_with($line, '<?php')) continue;
        $r = json_decode($line, true);
        if (is_array($r)) $out[] = $r;
    }
    return $out;
}

/** @param array<int, array<string, string>> $rows */
function write_requests(array $rows): bool
{
    ensure_data_dir();
    $tmp = DATA_FILE . '.tmp';
    $body = GUARD;
    foreach ($rows as $r) $body .= json_encode($r, JSON_UNESCAPED_UNICODE) . "\n";
    if (file_put_contents($tmp, $body, LOCK_EX) === false) return false;
    return rename($tmp, DATA_FILE);
}

function store_request(array $record, int $retentionDays): bool
{
    ensure_data_dir();
    $fh = @fopen(DATA_DIR . '/.lock', 'c');
    if ($fh) flock($fh, LOCK_EX);
    $cut = (new DateTime("-{$retentionDays} days", new DateTimeZone('Europe/Istanbul')))->format('Y-m-d H:i:s');
    $rows = array_values(array_filter(read_requests(), static fn($r) => ($r['zaman'] ?? '') >= $cut));
    $rows[] = $record;
    $ok = write_requests($rows);
    if ($fh) { flock($fh, LOCK_UN); fclose($fh); }
    return $ok;
}
