// Páginas de especialidade: aviso de cookies (LGPD) e medição dos cliques no WhatsApp
(function () {
  var pagina = (document.currentScript && document.currentScript.dataset.pagina) || "especialidade";

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest('a[href^="tel:"]');
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!t && !a) return;
    var el = t || a;
    var origem = el.closest(".m-bar") ? "barra_fixa_especialidade" : "pagina_especialidade";
    if (typeof window.fbq === "function") window.fbq("track", "Contact");
    if (typeof window.gtag === "function") {
      window.gtag("event", t ? "clique_telefone" : "clique_whatsapp", { origem: origem, pagina: pagina });
    }
  });

  var bar = document.getElementById("cookieBar");
  if (!bar) return;
  var saved = null;
  try { saved = localStorage.getItem("cm_cookies"); } catch (e) {}
  function save(v) { try { localStorage.setItem("cm_cookies", v); } catch (e) {} }
  function show() { bar.hidden = false; }
  function hide() { bar.hidden = true; }
  if (!saved) show();

  var yes = document.getElementById("cookieYes");
  var no = document.getElementById("cookieNo");
  var prefs = document.getElementById("cookiePrefs");
  if (yes) yes.addEventListener("click", function () {
    save("aceito");
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "granted", ad_storage: "granted",
        ad_user_data: "granted", ad_personalization: "granted"
      });
    }
    if (typeof window.fbq === "function") { window.fbq("consent", "grant"); window.fbq("track", "PageView"); }
    hide();
  });
  if (no) no.addEventListener("click", function () {
    save("recusado");
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "denied", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied"
      });
    }
    if (typeof window.fbq === "function") window.fbq("consent", "revoke");
    hide();
  });
  if (prefs) prefs.addEventListener("click", function (e) { e.preventDefault(); show(); });
})();
