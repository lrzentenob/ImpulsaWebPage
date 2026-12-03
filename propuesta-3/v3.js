/* Propuesta 3: detalles extra (prellenado del cotizador, formato del monto rápido) */
(function () {
  "use strict";
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () {
    try {
      var quick = document.getElementById("x-monto");
      if (quick) quick.addEventListener("input", function () {
        var raw = quick.value.replace(/[^0-9]/g, "");
        quick.value = raw ? parseInt(raw, 10).toLocaleString("es-MX") : "";
      });
      var m = /[?&]monto=([^&]+)/.exec(location.search);
      var target = document.getElementById("q-monto");
      if (m && target) {
        target.value = decodeURIComponent(m[1].replace(/\+/g, " "));
        setTimeout(function () { target.dispatchEvent(new Event("input", { bubbles: true })); }, 60);
        var calc = document.querySelector("[data-quote]");
        if (calc) setTimeout(function () { calc.scrollIntoView({ behavior: "smooth", block: "start" }); }, 300);
      }
    } catch (e) { if (window.console) console.warn("v3", e); }
  });
})();
