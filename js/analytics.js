/* ============================================================
   Google Analytics (GA4), loaded only after the visitor accepts cookies.
   Paste the Measurement ID from Google Analytics below to switch it on.
   While it is empty, nothing loads and no cookie notice is shown.
   ============================================================ */
(function () {
  var GA_ID = ""; // e.g. "G-AB12CD34EF"
  if (!GA_ID) return;

  var KEY = "naath-cookie-choice"; // "yes" or "no"
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}

  function load() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function track(name, params) {
    if (window.gtag) window.gtag("event", name, params || {});
  }

  function remember(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  /* ---------- the labels (events) we count ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    var where = { link_page: location.pathname };
    if (href.indexOf("mailto:") === 0) track("email_click", where);
    else if (href.indexOf("tel:") === 0) track("phone_click", where);
    else if (href.indexOf("wa.me/") !== -1) track("whatsapp_click", where);
  });
  document.addEventListener("naath:enquiry-start", function (e) { track("enquiry_start", e.detail); });
  document.addEventListener("naath:enquiry-sent", function (e) { track("enquiry_submitted", e.detail); });

  /* ---------- cookie notice ---------- */
  var banner;
  function hide() {
    if (banner) banner.hidden = true;
    document.body.classList.remove("has-cookie-notice");
  }
  function show() {
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "cookie-notice";
      banner.setAttribute("role", "dialog");
      banner.setAttribute("aria-label", "Cookie choice");
      banner.innerHTML =
        "<p>We use Google Analytics cookies to see which pages are useful. Nothing is collected unless you accept. " +
        '<a href="/privacy">Privacy Policy</a></p>' +
        '<div class="cookie-btns">' +
        '<button type="button" class="cookie-no">Decline</button>' +
        '<button type="button" class="btn btn-primary cookie-yes">Accept</button>' +
        "</div>";
      document.body.appendChild(banner);
      banner.querySelector(".cookie-yes").addEventListener("click", function () {
        remember("yes");
        hide();
        load();
      });
      banner.querySelector(".cookie-no").addEventListener("click", function () {
        var wasOn = !!window.gtag;
        remember("no");
        hide();
        if (wasOn) location.reload(); // stop analytics that was already running
      });
    }
    banner.hidden = false;
    document.body.classList.add("has-cookie-notice");
  }

  function start() {
    document.querySelectorAll("[data-cookie-settings]").forEach(function (b) {
      b.hidden = false;
      b.addEventListener("click", show);
    });
    if (choice === "yes") load();
    else if (choice !== "no") show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
