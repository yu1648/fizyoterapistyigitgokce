/* Fizyoterapist Yiğit Gökce | Site etkileşimleri (bağımlılıksız) */
(function () {
  "use strict";
  var body = document.body;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header gölgesi ---------- */
  var header = $("[data-header]");
  var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobil menü ---------- */
  var toggle = $("[data-menu-toggle]");
  var menu = $("#mobile-menu");
  var actionBar = $(".action-bar");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    $(".sr-only", toggle).textContent = open ? "Menüyü kapat" : "Menüyü aç";
    body.classList.toggle("is-locked", open);
    if (actionBar) actionBar.classList.toggle("is-hidden", open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
    } else {
      menu.classList.remove("is-open");
      setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 260);
    }
  }
  if (toggle) toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  if (menu) menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1100) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Harita (tıklayınca yüklenir: hız + gizlilik) ---------- */
  $$("[data-map-load]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wrap = btn.closest("[data-map-src]");
      var f = document.createElement("iframe");
      f.src = wrap.getAttribute("data-map-src");
      f.title = "Klinik konumu – Google Haritalar";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.allowFullscreen = true;
      wrap.appendChild(f);
      btn.remove();
    });
  });

  /* ---------- Randevu formu ---------- */
  var form = $("#appointment-form");
  if (!form) return;
  var waNum = form.getAttribute("data-wa");

  var pre = new URLSearchParams(location.search).get("hizmet");
  if (pre && form.hizmet.querySelector('option[value="' + pre + '"]')) form.hizmet.value = pre;

  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var iso = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  var today = new Date();
  var max = new Date(); max.setDate(max.getDate() + 60);
  form.gun.min = iso(today);
  form.gun.max = iso(max);

  var normalizePhone = function (v) {
    var d = String(v).replace(/\D/g, "");
    if (d.indexOf("90") === 0 && d.length === 12) d = d.slice(2);
    if (d.charAt(0) !== "0") d = "0" + d;
    return d;
  };

  var rules = {
    ad_soyad: function (v) { return v.trim().length >= 3 ? "" : "Lütfen adınızı ve soyadınızı yazınız."; },
    telefon: function (v) { return /^0[2-58]\d{9}$/.test(normalizePhone(v)) ? "" : "Lütfen geçerli bir telefon numarası giriniz (örn. 0532 123 45 67)."; },
    hizmet: function (v) { return v ? "" : "Lütfen bir hizmet seçiniz."; },
    gun: function (v) {
      if (!v) return "Lütfen tercih ettiğiniz günü seçiniz.";
      var p = v.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]);
      var t = new Date(); t.setHours(0, 0, 0, 0);
      if (d < t) return "Lütfen bugünden sonraki bir gün seçiniz.";
      if (d.getDay() === 0) return "Pazar günleri kapalıdır; lütfen başka bir gün seçiniz.";
      return "";
    },
    saat: function (v) { return v ? "" : "Lütfen tercih ettiğiniz saat aralığını seçiniz."; },
    kvkk: function (_, el) { return el.checked ? "" : "Devam etmek için aydınlatma metnini onaylayınız."; },
  };
  var errId = { ad_soyad: "f-name-err", telefon: "f-phone-err", hizmet: "f-service-err", gun: "f-day-err", saat: "f-time-err", kvkk: "f-kvkk-err" };

  function check(name) {
    var el = form.elements[name];
    var msg = rules[name](el.value, el);
    var err = document.getElementById(errId[name]);
    if (err) err.textContent = msg;
    if (msg) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", errId[name]); }
    else { el.removeAttribute("aria-invalid"); }
    return !msg;
  }
  Object.keys(rules).forEach(function (n) {
    var el = form.elements[n];
    el.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" || el.type === "date" ? "change" : "blur", function () { check(n); });
  });
  function validateAll() {
    var firstBad = null;
    Object.keys(rules).forEach(function (n) { if (!check(n) && !firstBad) firstBad = form.elements[n]; });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  var status = $(".form-status", form);
  var submit = $("[data-submit]", form);
  var submitHTML = submit.innerHTML;

  function summaryText() {
    var opt = function (s) { return s.options[s.selectedIndex] ? s.options[s.selectedIndex].text : ""; };
    var p = form.gun.value.split("-");
    return "Merhaba, randevu talebim:\n" +
      "Ad Soyad: " + form.ad_soyad.value.trim() + "\n" +
      "Telefon: " + form.telefon.value.trim() + "\n" +
      "Hizmet: " + opt(form.hizmet) + "\n" +
      "Tercih edilen gün: " + (p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : "") + "\n" +
      "Tercih edilen saat: " + opt(form.saat) +
      (form.mesaj.value.trim() ? "\nMesaj: " + form.mesaj.value.trim() : "");
  }
  var waUrl = function () { return "https://wa.me/" + waNum + "?text=" + encodeURIComponent(summaryText()); };

  function showStatus(kind, html) {
    status.hidden = false;
    status.className = "form-status form-status--" + kind;
    status.innerHTML = html;
    status.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* WhatsApp ile tek tıkla gönder */
  var waBtn = $("[data-wa-send]", form);
  if (waBtn) waBtn.addEventListener("click", function () {
    if (!validateAll()) return;
    window.open(waUrl(), "_blank", "noopener");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateAll()) return;

    submit.disabled = true;
    submit.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Gönderiliyor…</span>';
    var data = new FormData(form);
    data.set("telefon", normalizePhone(form.telefon.value));

    fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || !res.j.ok) throw new Error(res.j && res.j.message ? res.j.message : "Gönderim başarısız");
        var name = form.ad_soyad.value.trim().split(" ")[0];
        form.reset();
        form.gun.min = iso(today);
        showStatus("ok", "<h3>Teşekkürler" + (name ? ", " + name.replace(/[<>&"]/g, "") : "") + ".</h3><p>Randevu talebiniz alındı. Uygun gün ve saati teyit etmek için en kısa sürede sizi arayacağız.</p>");
      })
      .catch(function (err) {
        var msg = err && err.message && err.message !== "Failed to fetch" && err.message.indexOf("JSON") === -1 ? err.message : "Talebiniz şu anda sunucuya iletilemedi.";
        showStatus("err",
          "<h3>" + msg.replace(/[<>&"]/g, "") + "</h3><p>Bilgileriniz kaybolmasın diye talebinizi WhatsApp üzerinden gönderebilir veya bizi arayabilirsiniz.</p>" +
          '<div class="btn-row"><a class="btn btn--wa btn--sm" target="_blank" rel="noopener" href="' + waUrl() + '">WhatsApp ile Gönder</a>' +
          '<a class="btn btn--ghost btn--sm" href="tel:+' + waNum + '">Hemen Ara</a></div>');
      })
      .then(function () { submit.disabled = false; submit.innerHTML = submitHTML; });
  });
})();
