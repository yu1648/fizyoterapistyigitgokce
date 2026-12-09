<?php
/* Tüm sayfalar: içerik parts/<sayfa>.body.html dosyasından gelir. */
if (!defined('ABSPATH')) exit;
$key = fzt_current_key();
if ($key === null) {
    // Temaya ait olmayan bir sayfa: WordPress içeriğini tema düzeninde göster
    get_header();
    echo fzt_part('kvkk', 'chrome-top');
    echo '<main id="icerik"><section class="section"><div class="container narrow prose">';
    while (have_posts()) { the_post(); echo '<h1>' . esc_html(get_the_title()) . '</h1>'; the_content(); }
    echo '</div></section></main>';
    echo fzt_part('kvkk', 'chrome-bottom');
    get_footer();
    return;
}
if ($key === '404') status_header(404);
get_header();
echo fzt_part($key, 'body');
get_footer();
