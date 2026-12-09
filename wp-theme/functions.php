<?php
/**
 * Fizyoterapist Yiğit Gökce teması
 *
 * Sayfa içerikleri parts/ klasöründeki HTML dosyalarından gelir (tasarım birebir korunur).
 * İletişim bilgileri: Görünüm › Özelleştir › Fizyoterapist Ayarları
 * Randevu talepleri: Yönetim paneli › Randevu Talepleri
 */
if (!defined('ABSPATH')) exit;

define('FZT_DIR', get_template_directory());
define('FZT_URI', get_template_directory_uri());

/* -------------------------------------------------------------
 * Varsayılan bilgiler (Özelleştir panelinden değiştirilebilir)
 * ----------------------------------------------------------- */
function fzt_defaults() {
    return [
        'phone_display' => '0507 119 02 76',
        'phone_e164'    => '+905071190276',
        'address'       => "Fatih Mahallesi, Ova Caddesi, No:\u{00A0}92",
        'hours_open'    => '08:00',
        'hours_close'   => '21:00',
        'instagram'     => 'fztyigitgokce',
        'mail_to'       => '',
    ];
}
function fzt_opt($key) {
    $d = fzt_defaults();
    $v = get_theme_mod('fzt_' . $key, $d[$key]);
    return ($v === '' && $key !== 'mail_to') ? $d[$key] : $v;
}

/* -------------------------------------------------------------
 * Tema kurulumu
 * ----------------------------------------------------------- */
add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('html5', ['script', 'style']);
});

/* Başlık: her sayfanın kendi SEO başlığı */
add_filter('pre_get_document_title', function ($t) {
    $key = fzt_current_key();
    $meta = fzt_meta($key);
    return $meta['title'] ?? $t;
});

/* Gereksiz WordPress çıktıları (hız) */
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
remove_action('wp_head', 'rel_canonical');
remove_action('wp_head', 'wp_generator');
add_action('wp_enqueue_scripts', function () {
    wp_dequeue_style('wp-block-library');
    wp_dequeue_style('wp-block-library-theme');
    wp_dequeue_style('global-styles');
    wp_dequeue_style('classic-theme-styles');
}, 100);

/* -------------------------------------------------------------
 * Hangi sayfa gösteriliyor? (parts/<anahtar>.body.html)
 * ----------------------------------------------------------- */
function fzt_routes() {
    static $r = null;
    if ($r === null) {
        $r = json_decode(file_get_contents(FZT_DIR . '/parts/routes.json'), true) ?: [];
    }
    return $r;
}
function fzt_current_key() {
    if (is_front_page()) return 'home';
    if (is_404()) return '404';
    if (is_page()) {
        $uri = get_page_uri(get_queried_object_id());
        $routes = fzt_routes();
        if (isset($routes[$uri])) return $uri;
    }
    return null;
}
function fzt_meta($key) {
    if (!$key) return [];
    $routes = fzt_routes();
    return $routes[$key] ?? [];
}

/* -------------------------------------------------------------
 * HTML parçalarını işleme: adresler ve iletişim bilgileri
 * ----------------------------------------------------------- */
function fzt_fill($html) {
    $d = fzt_defaults();
    $home = untrailingslashit(home_url());
    $map = [
        '{{THEME}}' => FZT_URI,
        '{{HOME}}'  => $home,
        '{{REST}}'  => esc_url(rest_url('fzt/v1/randevu')),
    ];
    $html = strtr($html, $map);
    // İletişim bilgileri (Özelleştir panelinde değiştirildiyse)
    $pairs = [
        $d['phone_display'] => fzt_opt('phone_display'),
        $d['phone_e164']    => fzt_opt('phone_e164'),
        ltrim($d['phone_e164'], '+') => preg_replace('/\D/', '', fzt_opt('phone_e164')),
        $d['address']       => fzt_opt('address'),
        $d['hours_open']    => fzt_opt('hours_open'),
        $d['hours_close']   => fzt_opt('hours_close'),
        $d['instagram']     => fzt_opt('instagram'),
    ];
    foreach ($pairs as $from => $to) {
        if ($from !== $to && $to !== '') $html = str_replace($from, $to, $html);
    }
    return $html;
}
function fzt_part($key, $kind) {
    $file = FZT_DIR . '/parts/' . str_replace('/', '__', $key) . '.' . $kind . '.html';
    if (!is_readable($file)) return '';
    return fzt_fill(file_get_contents($file));
}

/* Her sayfanın meta etiketleri, yapılandırılmış verisi, stil ve font önyüklemesi */
add_action('wp_head', function () {
    $key = fzt_current_key() ?: 'home';
    echo fzt_part($key, 'head'), "\n";
}, 1);

/* -------------------------------------------------------------
 * Özelleştir paneli
 * ----------------------------------------------------------- */
add_action('customize_register', function ($c) {
    $c->add_section('fzt_ayarlar', ['title' => 'Fizyoterapist Ayarları', 'priority' => 30]);
    $fields = [
        'phone_display' => ['Telefon (görünen)', 'Örn. 0507 119 02 76'],
        'phone_e164'    => ['Telefon (uluslararası, arama ve WhatsApp için)', 'Örn. +905071190276'],
        'address'       => ['Adres (sokak / cadde / no)', ''],
        'hours_open'    => ['Açılış saati', 'Örn. 08:00'],
        'hours_close'   => ['Kapanış saati', 'Örn. 21:00'],
        'instagram'     => ['Instagram kullanıcı adı', '@ olmadan'],
        'mail_to'       => ['Randevu taleplerinin gönderileceği e-posta', 'Boş bırakılırsa site yöneticisinin e-postası kullanılır'],
    ];
    $d = fzt_defaults();
    foreach ($fields as $k => [$label, $desc]) {
        $c->add_setting('fzt_' . $k, ['default' => $d[$k], 'sanitize_callback' => 'sanitize_text_field']);
        $c->add_control('fzt_' . $k, ['label' => $label, 'description' => $desc, 'section' => 'fzt_ayarlar', 'type' => $k === 'mail_to' ? 'email' : 'text']);
    }
});

/* -------------------------------------------------------------
 * Randevu talepleri (yönetim panelinde liste)
 * ----------------------------------------------------------- */
add_action('init', function () {
    register_post_type('fzt_randevu', [
        'labels' => [
            'name' => 'Randevu Talepleri', 'singular_name' => 'Randevu Talebi',
            'menu_name' => 'Randevu Talepleri', 'all_items' => 'Tüm Talepler',
            'edit_item' => 'Talebi Görüntüle', 'search_items' => 'Talep Ara', 'not_found' => 'Henüz talep yok.',
        ],
        'public' => false, 'show_ui' => true, 'show_in_menu' => true, 'menu_position' => 3,
        'menu_icon' => 'dashicons-calendar-alt', 'supports' => ['title'],
        'capability_type' => 'post', 'capabilities' => ['create_posts' => 'do_not_allow'], 'map_meta_cap' => true,
    ]);
});
function fzt_labels() {
    return [
        'services' => [
            'ortopedik-fizyoterapi' => 'Ortopedik Fizyoterapi',
            'sporcu-fizyoterapi' => 'Sporcu Fizyoterapi',
            'manuel-terapi' => 'Manuel Terapi',
            'postur-ve-egzersiz-programlari' => 'Postür ve Egzersiz Programları',
            'norolojik-rehabilitasyon' => 'Nörolojik Rehabilitasyon',
            'evde-fizik-tedavi' => 'Evde Fizik Tedavi',
            'bilgi' => 'Genel bilgi',
        ],
        'times' => [
            'sabah' => 'Sabah (08:00 – 12:00)', 'ogle' => 'Öğleden sonra (12:00 – 17:00)',
            'aksam' => 'Akşam (17:00 – 21:00)', 'farketmez' => 'Fark etmez',
        ],
        'days' => ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
    ];
}
add_filter('manage_fzt_randevu_posts_columns', function () {
    return ['cb' => '<input type="checkbox">', 'title' => 'Ad Soyad', 'fzt_tel' => 'Telefon', 'fzt_hizmet' => 'Hizmet', 'fzt_tercih' => 'Tercih', 'date' => 'Gönderim'];
});
add_action('manage_fzt_randevu_posts_custom_column', function ($col, $id) {
    $L = fzt_labels();
    if ($col === 'fzt_tel') {
        $t = get_post_meta($id, 'telefon', true);
        echo '<a href="tel:' . esc_attr($t) . '">' . esc_html($t) . '</a>';
    }
    if ($col === 'fzt_hizmet') echo esc_html($L['services'][get_post_meta($id, 'hizmet', true)] ?? '');
    if ($col === 'fzt_tercih') {
        $g = get_post_meta($id, 'gun', true);
        $dt = DateTime::createFromFormat('!Y-m-d', $g);
        echo esc_html(($dt ? $dt->format('d.m.Y') . ' ' . $L['days'][(int)$dt->format('w')] : '') . ' · ' . ($L['times'][get_post_meta($id, 'saat', true)] ?? ''));
    }
}, 10, 2);
add_action('add_meta_boxes', function () {
    add_meta_box('fzt_detay', 'Talep Ayrıntıları', function ($post) {
        $L = fzt_labels();
        $m = fn($k) => get_post_meta($post->ID, $k, true);
        $dt = DateTime::createFromFormat('!Y-m-d', $m('gun'));
        $rows = [
            'Ad Soyad' => esc_html($post->post_title),
            'Telefon' => '<a href="tel:' . esc_attr($m('telefon')) . '">' . esc_html($m('telefon')) . '</a>',
            'Hizmet' => esc_html($L['services'][$m('hizmet')] ?? ''),
            'Tercih edilen gün' => esc_html($dt ? $dt->format('d.m.Y') . ' ' . $L['days'][(int)$dt->format('w')] : ''),
            'Tercih edilen saat' => esc_html($L['times'][$m('saat')] ?? ''),
            'Mesaj' => nl2br(esc_html($m('mesaj') ?: '-')),
        ];
        echo '<table class="widefat striped"><tbody>';
        foreach ($rows as $k => $v) echo '<tr><th style="width:180px">' . esc_html($k) . '</th><td>' . $v . '</td></tr>';
        echo '</tbody></table>';
    }, 'fzt_randevu', 'normal', 'high');
});

/* Form uç noktası: /wp-json/fzt/v1/randevu */
add_action('rest_api_init', function () {
    register_rest_route('fzt/v1', '/randevu', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => 'fzt_randevu_handler',
    ]);
});
function fzt_randevu_handler(WP_REST_Request $req) {
    $out = fn($code, $ok, $msg) => new WP_REST_Response(['ok' => $ok, 'message' => $msg], $code);
    $p = $req->get_body_params();
    if (trim((string)($p['website'] ?? '')) !== '') return $out(200, true, 'Talebiniz alındı.'); // bal tuzağı

    $L = fzt_labels();
    $str = fn($k, $max) => mb_substr(sanitize_text_field((string)($p[$k] ?? '')), 0, $max);
    $d = [
        'ad_soyad' => $str('ad_soyad', 80),
        'telefon'  => preg_replace('/\D/', '', $str('telefon', 20)),
        'hizmet'   => $str('hizmet', 60),
        'gun'      => $str('gun', 10),
        'saat'     => $str('saat', 20),
        'mesaj'    => mb_substr(sanitize_textarea_field((string)($p['mesaj'] ?? '')), 0, 500),
    ];
    if (strlen($d['telefon']) === 12 && strpos($d['telefon'], '90') === 0) $d['telefon'] = substr($d['telefon'], 2);
    if ($d['telefon'] !== '' && $d['telefon'][0] !== '0') $d['telefon'] = '0' . $d['telefon'];

    $err = [];
    if (mb_strlen($d['ad_soyad']) < 3) $err[] = 'Ad soyad';
    if (!preg_match('/^0[2-58]\d{9}$/', $d['telefon'])) $err[] = 'Telefon';
    if (!isset($L['services'][$d['hizmet']])) $err[] = 'Hizmet';
    if (!isset($L['times'][$d['saat']])) $err[] = 'Saat';
    $tz = new DateTimeZone('Europe/Istanbul');
    $day = DateTime::createFromFormat('!Y-m-d', $d['gun'], $tz);
    if (!$day || $day->format('Y-m-d') !== $d['gun'] || $day < new DateTime('today', $tz) || $day->format('w') === '0') $err[] = 'Gün';
    if (($p['kvkk'] ?? '') !== '1') $err[] = 'KVKK onayı';
    if ($err) return $out(422, false, 'Lütfen şu alanları kontrol ediniz: ' . implode(', ', $err) . '.');

    // Hız sınırı: aynı IP'den 10 dakikada en fazla 5 talep
    $ipkey = 'fzt_rl_' . md5($_SERVER['REMOTE_ADDR'] ?? '');
    $n = (int)get_transient($ipkey);
    if ($n >= 5) return $out(429, false, 'Kısa sürede çok fazla talep gönderildi. Lütfen bizi telefonla arayınız.');
    set_transient($ipkey, $n + 1, 10 * MINUTE_IN_SECONDS);

    $id = wp_insert_post([
        'post_type' => 'fzt_randevu', 'post_status' => 'publish', 'post_title' => $d['ad_soyad'],
        'meta_input' => ['telefon' => $d['telefon'], 'hizmet' => $d['hizmet'], 'gun' => $d['gun'], 'saat' => $d['saat'], 'mesaj' => $d['mesaj']],
    ], true);
    if (is_wp_error($id)) return $out(500, false, 'Talebiniz kaydedilemedi.');

    $to = fzt_opt('mail_to') ?: get_option('admin_email');
    $tel = preg_replace('/^(\d{4})(\d{3})(\d{2})(\d{2})$/', '$1 $2 $3 $4', $d['telefon']);
    $body = implode("\n", [
        'Web sitesinden yeni bir randevu talebi alındı.', '',
        'Ad Soyad     : ' . $d['ad_soyad'],
        'Telefon      : ' . $tel,
        'Hizmet       : ' . $L['services'][$d['hizmet']],
        'Tercih gün   : ' . $day->format('d.m.Y') . ' (' . $L['days'][(int)$day->format('w')] . ')',
        'Tercih saat  : ' . $L['times'][$d['saat']],
        'Mesaj        : ' . ($d['mesaj'] !== '' ? $d['mesaj'] : '-'), '',
        'Tüm talepler: ' . admin_url('edit.php?post_type=fzt_randevu'),
    ]);
    wp_mail($to, 'Yeni randevu talebi – ' . $d['ad_soyad'], $body);

    return $out(200, true, 'Talebiniz alındı.');
}

/* Eski talepleri 90 gün sonra sil (KVKK) */
add_action('fzt_temizlik', function () {
    $old = get_posts(['post_type' => 'fzt_randevu', 'numberposts' => 200, 'fields' => 'ids', 'date_query' => [['before' => '90 days ago']]]);
    foreach ($old as $id) wp_delete_post($id, true);
});
add_action('init', function () {
    if (!wp_next_scheduled('fzt_temizlik')) wp_schedule_event(time() + 3600, 'daily', 'fzt_temizlik');
});

/* -------------------------------------------------------------
 * Tema etkinleştirilince: sayfaları oluştur, ana sayfayı ve kalıcı bağlantıları ayarla
 * ----------------------------------------------------------- */
add_action('after_switch_theme', 'fzt_setup_pages');
function fzt_setup_pages() {
    $routes = fzt_routes();
    $ids = [];
    // Önce üst sayfalar, sonra alt sayfalar
    uksort($routes, fn($a, $b) => substr_count($a, '/') <=> substr_count($b, '/'));
    foreach ($routes as $key => $r) {
        if ($key === 'home' || $key === '404') continue;
        $parts = explode('/', $key);
        $slug = array_pop($parts);
        $parent = $parts ? ($ids[implode('/', $parts)] ?? 0) : 0;
        $existing = get_page_by_path($key);
        if ($existing) { $ids[$key] = $existing->ID; continue; }
        $ids[$key] = wp_insert_post([
            'post_type' => 'page', 'post_status' => 'publish', 'post_name' => $slug, 'post_parent' => $parent,
            'post_title' => $r['menu'] ?? $slug,
            'post_content' => '<!-- Bu sayfanın içeriği "Fizyoterapist Yiğit Gökce" temasından gelir. -->',
        ]);
    }
    $front = get_page_by_path('anasayfa');
    if (!$front) {
        $fid = wp_insert_post(['post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'anasayfa', 'post_title' => 'Anasayfa', 'post_content' => '<!-- Tema içeriği -->']);
    } else {
        $fid = $front->ID;
    }
    update_option('show_on_front', 'page');
    update_option('page_on_front', $fid);
    update_option('permalink_structure', '/%postname%/');
    update_option('blogname', 'Fizyoterapist Yiğit Gökce');
    update_option('blogdescription', 'Uşak Fizyoterapi ve Rehabilitasyon');
    update_option('timezone_string', 'Europe/Istanbul');
    flush_rewrite_rules();
}

/* Bakım: tema sayfaları silinirse veya kalıcı bağlantılar bozulursa yeniden kur (yönetici girişinde) */
add_action('admin_init', function () {
    if (get_option('permalink_structure') === '' || !get_page_by_path('iletisim')) fzt_setup_pages();
});
