(function () {
  "use strict";

  var BRAND = window.__BRAND__ || {
    email: "atencion@impulsaasesores.mx",
    quote: { primaRate: 0.012, primaRateLicitacion: 0.03, primaMin: 2600, derechosRate: 0.035, gastosExpedicion: 2600, iva: 0.16 }
  };

  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[impulsa] " + name + " falló:", e); }
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Navegación ---------- */
  function initNav() {
    var nav = $(".nav");
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var burger = $(".burger");
    var body = document.body;
    if (!burger) return;
    function setOpen(open) {
      body.classList.toggle("nav-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
    burger.addEventListener("click", function () { setOpen(!body.classList.contains("nav-open")); });
    $$(".mobile-menu a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  function initReveal() {
    $$("[data-stagger]").forEach(function (group) {
      $$(".reveal", group).forEach(function (el, i) { el.style.setProperty("--d", (i * 0.08).toFixed(2) + "s"); });
    });
    var items = $$(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -4% 0px" });
    items.forEach(function (el) { io.observe(el); });
    // Red de seguridad: a los 6 s se muestra todo lo que siga oculto en pantalla
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.2) el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* ---------- Contadores ---------- */
  function initCountUp() {
    var els = $$("[data-count]");
    if (!els.length) return;
    function run(el) {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      var target = parseFloat(el.dataset.count);
      var dur = 1600, start = performance.now();
      function tick(now) {
        var t = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toString();
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!("IntersectionObserver" in window)) { return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.01 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Inclinación sutil en tarjetas ---------- */
  function initTilt() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    $$("[data-tilt]").forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      var max = 5, raf = null;
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          card.style.transform = "perspective(900px) rotateX(" + (-y * max).toFixed(2) + "deg) rotateY(" + (x * max).toFixed(2) + "deg) translateY(-4px)";
        });
      });
      card.addEventListener("mouseout", function (e) {
        if (card.contains(e.relatedTarget)) return;
        if (raf) cancelAnimationFrame(raf);
        card.style.transform = "";
      });
    });
  }

  /* ---------- Parallax suave en imágenes del hero (GSAP) ---------- */
  function initParallax() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $$("[data-parallax]").forEach(function (img) {
      gsap.fromTo(img, { yPercent: 0 }, {
        yPercent: reduced ? -4 : -12,
        ease: "none",
        scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    });
  }

  /* ---------- Pestañas (requisitos) ---------- */
  function initTabs() {
    $$("[role=tablist]").forEach(function (list) {
      var tabs = $$("[role=tab]", list);
      function select(tab) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", on ? "true" : "false");
          t.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { select(t); });
        t.addEventListener("keydown", function (e) {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            var n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
            select(n); n.focus();
          }
        });
      });
      var initial = location.hash && $("[role=tab][data-hash='" + location.hash.slice(1) + "']", list);
      if (initial) select(initial);
    });
  }

  /* ---------- Imprimir / enviar requisitos ---------- */
  function initRequisitos() {
    $$("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
    $$("[data-mail-list]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = document.getElementById(btn.getAttribute("data-mail-list"));
        if (!panel) return;
        var title = (panel.getAttribute("data-title") || "Requisitos para fianza");
        var lines = [title, ""];
        $$("[data-list]", panel).forEach(function (ul) {
          lines.push(ul.getAttribute("data-list").toUpperCase());
          $$("li", ul).forEach(function (li, i) { lines.push((i + 1) + ". " + li.textContent.replace(/\s+/g, " ").trim()); });
          lines.push("");
        });
        lines.push("Impulsa Asesores · 800 902 3456 · " + BRAND.email);
        window.location.href = "mailto:?subject=" + encodeURIComponent(title + " · Impulsa Asesores") + "&body=" + encodeURIComponent(lines.join("\n"));
      });
    });
  }

  /* ---------- Formulario de contacto (abre el correo del visitante) ---------- */
  function initContactForms() {
    $$("[data-contact-form]").forEach(function (form) {
      if (form.dataset.bound) return;
      form.dataset.bound = "1";
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        $$("[required]", form).forEach(function (input) {
          var field = input.closest(".field");
          var valid = input.value.trim() !== "" && (input.type !== "email" || /.+@.+\..+/.test(input.value));
          if (field) field.classList.toggle("has-error", !valid);
          if (!valid && ok) { input.focus(); ok = false; }
        });
        if (!ok) return;
        var data = {};
        $$("input, select, textarea", form).forEach(function (i) { if (i.name) data[i.name] = i.value.trim(); });
        var area = form.getAttribute("data-area") || "Información";
        var subject = area + " · " + (data.interes || "Contacto desde la web") + " · " + (data.nombre || "");
        var body = [
          "Nombre: " + (data.nombre || ""),
          "Teléfono: " + (data.telefono || ""),
          "Correo: " + (data.correo || ""),
          data.ciudad ? "Ciudad: " + data.ciudad : "",
          data.interes ? "Me interesa: " + data.interes : "",
          "",
          data.mensaje || ""
        ].filter(function (l, idx) { return l !== "" || idx === 5; }).join("\n");
        window.location.href = "mailto:" + (form.getAttribute("data-to") || BRAND.email) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        var ok2 = $(".form-success", form);
        if (ok2) ok2.classList.add("is-on");
      });
      $$("input, textarea, select", form).forEach(function (i) {
        i.addEventListener("input", function () { var f = i.closest(".field"); if (f) f.classList.remove("has-error"); });
      });
    });
  }

  /* ---------- Cotizador de fianzas ---------- */
  function initQuote() {
    var root = $("[data-quote]");
    if (!root || root.dataset.bound) return;
    root.dataset.bound = "1";
    var Q = BRAND.quote;
    var PCTS = [0, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
    var MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 40, 50];
    var state = { tipo: "anticipo" };
    var fmt = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2 });
    var money = function (n) { return fmt.format(isFinite(n) ? n : 0); };

    var monto = $("#q-monto", root);
    var rAnt = $("#q-anticipo", root), rCum = $("#q-cumplimiento", root), rLic = $("#q-licitacion", root), rMes = $("#q-meses", root);
    var vicios = $("#q-vicios", root);

    function paintRange(r) { if (!r) return; r.style.setProperty("--p", (r.value / r.max * 100) + "%"); }
    function pct(r) { return PCTS[parseInt(r.value, 10)] || 0; }

    function poliza(base, rate, opts) {
      var prima = base * rate;
      if (opts && opts.meses) prima = (prima < Q.primaMin && prima ? Q.primaMin : prima) / 12 * (opts.meses + 12);
      prima = prima > 0 && prima < Q.primaMin ? Q.primaMin : prima;
      var derechos = prima * Q.derechosRate;
      var gastos = prima > 0 ? Q.gastosExpedicion : 0;
      var sub = prima + derechos + gastos;
      return { monto: base, prima: prima, derechos: derechos, gastos: gastos, sub: sub, iva: sub * Q.iva, total: sub * (1 + Q.iva) };
    }

    function setCol(prefix, p) {
      ["monto", "prima", "derechos", "gastos", "sub", "iva", "total"].forEach(function (k) {
        var cell = $("[data-out='" + prefix + "-" + k + "']", root);
        if (cell) cell.textContent = money(p[k]);
      });
    }

    var last = {};
    function calc() {
      var m = parseFloat((monto.value || "").replace(/[^0-9.]/g, "")) || 0;
      [rAnt, rCum, rLic, rMes].forEach(paintRange);
      $("[data-val='anticipo']", root).textContent = pct(rAnt) + "%";
      $("[data-val='cumplimiento']", root).textContent = pct(rCum) + "%";
      $("[data-val='licitacion']", root).textContent = pct(rLic) + "%";
      var meses = MONTHS[parseInt(rMes.value, 10)] || 1;
      $("[data-val='meses']", root).textContent = meses + (meses === 1 ? " mes" : " meses");
      $(".q-meses-wrap", root).classList.toggle("is-hidden", !vicios.checked);

      var total;
      if (state.tipo === "anticipo") {
        var a = poliza(m * pct(rAnt) / 100, Q.primaRate);
        var c = poliza(m * pct(rCum) / 100, Q.primaRate, vicios.checked ? { meses: meses } : null);
        setCol("a", a); setCol("c", c);
        total = a.total + c.total;
        last = { tipo: "Anticipo / Cumplimiento", monto: m, a: a, c: c, ap: pct(rAnt), cp: pct(rCum), vicios: vicios.checked, meses: meses, total: total };
      } else {
        var l = poliza(m * pct(rLic) / 100, Q.primaRateLicitacion);
        setCol("l", l);
        total = l.total;
        last = { tipo: "Licitación / Concurso", monto: m, l: l, lp: pct(rLic), total: total };
      }
      $("[data-out='total']", root).textContent = money(total);
      $("[data-out='monto']", root).textContent = money(m);
    }

    $$("[data-tipo]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        state.tipo = b.getAttribute("data-tipo");
        $$("[data-tipo]", root).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        $$("[data-show]", root).forEach(function (el) { el.classList.toggle("is-hidden", el.getAttribute("data-show") !== state.tipo); });
        calc();
      });
    });
    monto.addEventListener("input", function () {
      var raw = monto.value.replace(/[^0-9]/g, "");
      monto.value = raw ? parseInt(raw, 10).toLocaleString("es-MX") : "";
      calc();
    });
    [rAnt, rCum, rLic, rMes, vicios].forEach(function (el) { el.addEventListener("input", calc); el.addEventListener("change", calc); });

    var mail = $("[data-quote-mail]", root);
    if (mail) mail.addEventListener("click", function () {
      var L = ["Solicitud de cotización de fianza", "", "Tipo: " + last.tipo, "Monto del contrato: " + money(last.monto)];
      if (last.a) {
        L.push("Anticipo " + last.ap + "%: monto " + money(last.a.monto) + " · total aprox. " + money(last.a.total));
        L.push("Cumplimiento " + last.cp + "%: monto " + money(last.c.monto) + " · total aprox. " + money(last.c.total) + (last.vicios ? " · con vicios ocultos (" + last.meses + " meses)" : ""));
      } else if (last.l) {
        L.push("Licitación " + last.lp + "%: monto " + money(last.l.monto) + " · total aprox. " + money(last.l.total));
      }
      L.push("Costo total aproximado: " + money(last.total), "", "Nombre:", "Empresa:", "Teléfono:", "", "Me gustaría recibir la cotización formal.");
      window.location.href = "mailto:" + BRAND.email + "?subject=" + encodeURIComponent("Cotización de fianza · " + last.tipo) + "&body=" + encodeURIComponent(L.join("\n"));
    });
    calc();
  }

  function initYear() { $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); }); }

  function boot() {
    document.documentElement.classList.remove("no-js");
    safe(initNav, "nav");
    safe(initReveal, "reveal");
    safe(initCountUp, "countUp");
    safe(initTilt, "tilt");
    safe(initParallax, "parallax");
    safe(initTabs, "tabs");
    safe(initRequisitos, "requisitos");
    safe(initContactForms, "contactForms");
    safe(initQuote, "quote");
    safe(initYear, "year");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
