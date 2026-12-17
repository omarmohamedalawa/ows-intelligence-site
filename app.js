/* OWS Intelligence — theme, language and menu.
   English is the text in index.html; switching to Arabic replaces it from i18n.js and
   switching back restores the original nodes, so nothing is retyped in two places. */

(function () {
  var root = document.documentElement;
  var KEY_LANG = "owsi-lang";
  var KEY_THEME = "owsi-theme";
  var original = new Map();
  var originTitle = document.title;
  var descEl = document.querySelector('meta[name="description"]');
  var originDesc = descEl ? descEl.getAttribute("content") : "";

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function cacheOriginals() {
    each("[data-i18n]", function (el) { original.set(el, el.textContent); });
    each("[data-i18n-aria]", function (el) { original.set(el, el.getAttribute("aria-label")); });
  }

  function applyLang(lang) {
    var ar = lang === "ar";
    root.setAttribute("lang", ar ? "ar" : "en");
    root.setAttribute("dir", ar ? "rtl" : "ltr");

    each("[data-i18n]", function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = ar && AR[key] ? AR[key] : original.get(el);
    });
    each("[data-i18n-aria]", function (el) {
      var key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", ar && AR[key] ? AR[key] : original.get(el));
    });

    document.title = ar && AR["meta.title"] ? AR["meta.title"] : originTitle;
    if (descEl) descEl.setAttribute("content", ar && AR["meta.desc"] ? AR["meta.desc"] : originDesc);

    var langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.textContent = ar ? "EN" : "العربية";
      langBtn.setAttribute("aria-label", ar ? "Switch to English" : "التبديل إلى العربية");
    }
    try { localStorage.setItem(KEY_LANG, lang); } catch (e) {}
    root.classList.remove("lang-boot");
  }

  /* Keep ?lang= in the address bar in step with the toggle, so the link a visitor copies
     or shares opens in the language they were reading. Other parameters are left alone. */
  function syncUrl(lang) {
    try {
      var u = new URL(location.href);
      u.searchParams.set("lang", lang);
      history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (e) {}
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme === "light" ? "light" : "dark");
    try { localStorage.setItem(KEY_THEME, theme); localStorage.setItem("owsi-theme-set", "1"); } catch (e) {}
    var btn = document.getElementById("themeToggle");
    if (btn) btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  }

  document.addEventListener("DOMContentLoaded", function () {
    cacheOriginals();

    var savedLang = "en";
    try { savedLang = localStorage.getItem(KEY_LANG) || "en"; } catch (e) {}
    /* ?lang=ar / ?theme=light let a link open the page already translated or in the other
       theme. Nothing else depends on it, and the visitor's own choice is stored as usual. */
    var params = new URLSearchParams(location.search);
    var qLang = params.get("lang");
    if (qLang === "ar" || qLang === "en") savedLang = qLang;
    var qTheme = params.get("theme");
    if (qTheme === "light" || qTheme === "dark") root.setAttribute("data-theme", qTheme);
    applyLang(savedLang === "ar" ? "ar" : "en");

    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });

    var langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.addEventListener("click", function () {
      var next = root.getAttribute("lang") === "ar" ? "en" : "ar";
      applyLang(next);
      syncUrl(next);
    });

    var menuBtn = document.getElementById("menuToggle");
    var nav = document.getElementById("mainNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      each("#mainNav a", function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  });
})();
