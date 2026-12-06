<?php
/**
 * Randevu talepleri yönetim sayfası.
 * Adres: https://alanadiniz.com/api/talepler.php
 * Şifre: config.php içindeki ADMIN_PASSWORD
 */
declare(strict_types=1);

$cfg = require __DIR__ . '/config.php';
require __DIR__ . '/lib.php';

session_set_cookie_params(['httponly' => true, 'samesite' => 'Strict', 'secure' => !empty($_SERVER['HTTPS'])]);
session_start();
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header('Cache-Control: no-store');

$h = static fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
$configured = $cfg['ADMIN_PASSWORD'] !== '' && $cfg['ADMIN_PASSWORD'] !== 'DEGISTIRIN';
$error = '';

if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16));

if ($configured && ($_POST['action'] ?? '') === 'login') {
    usleep(400000);
    if (hash_equals($cfg['ADMIN_PASSWORD'], (string)($_POST['password'] ?? ''))) {
        session_regenerate_id(true);
        $_SESSION['admin'] = true;
        header('Location: talepler.php');
        exit;
    }
    $error = 'Şifre hatalı.';
}
if (($_GET['cikis'] ?? '') === '1') {
    $_SESSION = [];
    session_destroy();
    header('Location: talepler.php');
    exit;
}

$authed = $configured && !empty($_SESSION['admin']);

if ($authed && $_SERVER['REQUEST_METHOD'] === 'POST' && hash_equals($_SESSION['csrf'], (string)($_POST['csrf'] ?? ''))) {
    $id = (string)($_POST['id'] ?? '');
    $act = (string)($_POST['action'] ?? '');
    $rows = read_requests();
    foreach ($rows as $i => $r) {
        if (($r['id'] ?? '') !== $id) continue;
        if ($act === 'done') $rows[$i]['durum'] = 'arandı';
        if ($act === 'new') $rows[$i]['durum'] = 'yeni';
        if ($act === 'delete') unset($rows[$i]);
    }
    write_requests(array_values($rows));
    header('Location: talepler.php');
    exit;
}
?><!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Randevu Talepleri</title>
<style>
  :root{--p:#245c59;--n:#193342;--g:#e9eeea;--l:#d5ddd8;--m:#55656c}
  *{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#f8f9f6;color:#263238}
  .w{max-width:980px;margin:0 auto;padding:16px}
  header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px}
  h1{font-size:1.3rem;color:var(--n);margin:0}
  a{color:var(--p)}
  .card{background:#fff;border:1px solid var(--l);border-radius:14px;padding:14px 16px;margin-bottom:10px}
  .card.new{border-left:5px solid var(--p)}
  .top{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
  .name{font-weight:700;color:var(--n);font-size:1.05rem}
  .badge{font-size:.78rem;padding:2px 10px;border-radius:99px;background:var(--g);color:var(--m)}
  .new .badge{background:var(--p);color:#fff}
  dl{display:grid;grid-template-columns:120px 1fr;gap:4px 12px;margin:10px 0}
  dt{color:var(--m)}dd{margin:0;overflow-wrap:anywhere}
  .act{display:flex;gap:8px;flex-wrap:wrap}
  button,.btn{font:inherit;border:1.5px solid var(--l);background:#fff;border-radius:10px;padding:8px 14px;min-height:44px;cursor:pointer;text-decoration:none;color:var(--n);display:inline-flex;align-items:center}
  .pri{background:var(--p);border-color:var(--p);color:#fff}
  .del{color:#a3332b}
  form.login{max-width:360px;margin:12vh auto;background:#fff;padding:24px;border-radius:16px;border:1px solid var(--l)}
  input{width:100%;font:inherit;padding:12px;border:1.5px solid var(--l);border-radius:10px;margin:8px 0 12px;min-height:48px}
  .err{color:#a3332b}
  .empty{color:var(--m);text-align:center;padding:40px 0}
  @media(max-width:480px){dl{grid-template-columns:1fr}dt{font-size:.85rem}}
</style>
</head>
<body>
<?php if (!$configured): ?>
  <div class="w"><div class="card"><h1>Yönetim sayfası kapalı</h1><p>Lütfen <code>api/config.php</code> dosyasındaki <code>ADMIN_PASSWORD</code> değerini güçlü bir şifreyle değiştirin.</p></div></div>
<?php elseif (!$authed): ?>
  <form class="login" method="post">
    <h1>Randevu Talepleri</h1>
    <?php if ($error): ?><p class="err"><?= $h($error) ?></p><?php endif; ?>
    <label for="pw">Şifre</label>
    <input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
    <input type="hidden" name="action" value="login">
    <button class="pri" type="submit" style="width:100%">Giriş Yap</button>
  </form>
<?php else:
    $rows = array_reverse(read_requests()); ?>
  <div class="w">
    <header><h1>Randevu Talepleri (<?= count($rows) ?>)</h1><a href="?cikis=1">Çıkış</a></header>
    <?php if (!$rows): ?><p class="empty">Henüz talep yok.</p><?php endif; ?>
    <?php foreach ($rows as $r):
        $d = DateTime::createFromFormat('!Y-m-d', $r['gun'] ?? '');
        $new = ($r['durum'] ?? '') === 'yeni'; ?>
      <div class="card<?= $new ? ' new' : '' ?>">
        <div class="top"><span class="name"><?= $h($r['ad_soyad']) ?></span><span class="badge"><?= $new ? 'Yeni' : 'Arandı' ?></span></div>
        <dl>
          <dt>Telefon</dt><dd><a href="tel:<?= $h($r['telefon']) ?>"><?= $h(format_phone($r['telefon'])) ?></a></dd>
          <dt>Hizmet</dt><dd><?= $h(SERVICES[$r['hizmet']] ?? $r['hizmet']) ?></dd>
          <dt>Tercih</dt><dd><?= $d ? $h($d->format('d.m.Y') . ' ' . TR_DAYS[(int)$d->format('w')]) : '-' ?> · <?= $h(TIMES[$r['saat']] ?? '') ?></dd>
          <?php if (($r['mesaj'] ?? '') !== ''): ?><dt>Mesaj</dt><dd><?= nl2br($h($r['mesaj'])) ?></dd><?php endif; ?>
          <dt>Gönderim</dt><dd><?= $h($r['zaman']) ?></dd>
        </dl>
        <div class="act">
          <a class="btn pri" href="tel:<?= $h($r['telefon']) ?>">Ara</a>
          <form method="post"><input type="hidden" name="csrf" value="<?= $h($_SESSION['csrf']) ?>"><input type="hidden" name="id" value="<?= $h($r['id']) ?>">
            <button name="action" value="<?= $new ? 'done' : 'new' ?>"><?= $new ? 'Arandı olarak işaretle' : 'Yeniye al' ?></button>
            <button class="del" name="action" value="delete" onclick="return confirm('Bu talep silinsin mi?')">Sil</button>
          </form>
        </div>
      </div>
    <?php endforeach; ?>
  </div>
<?php endif; ?>
</body>
</html>
