/* Shared behaviour: header surface on scroll, scroll reveal, CTA tracking, home live demos, use-case demo tabs and "check this" cards, screenshot lightbox, audit form. The hero aurora lives in /assets/aurora.js. */
  // header: transparent over the hero, opaque white once the page scrolls
  (function () {
    var nav = document.querySelector(".nav");
    if (!nav) return;
    var ticking = false;
    function set() { ticking = false; nav.classList.toggle("is-scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(set); } }, { passive: true });
    set();
  })();

  // reveal on scroll, once (sections below the hero only)
  (function () {
    var els = document.querySelectorAll(".sec .reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 50 + "ms"; io.observe(el); });
  })();

  // CTA clicks (Pixel/GA-safe: each only fires if fbq / gtag exists)
  document.querySelectorAll("[data-cta]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.fbq) fbq("trackCustom", "AuditCTA", { where: a.dataset.cta });
      if (typeof window.gtag === "function") gtag("event", "book_call", { where: a.dataset.cta });
    });
  });

  // live demos in the hero: tabs switch between iframes; the second one loads the first time it is picked, and each keeps its state
  (function () {
    var tabs = [].slice.call(document.querySelectorAll("[data-demo-tab]"));
    var full = document.querySelector(".stage-full");
    if (!tabs.length) return;
    function pick(tab) {
      tabs.forEach(function (t) {
        var on = t === tab, view = document.getElementById(t.getAttribute("aria-controls"));
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        if (on && !view.getAttribute("src")) view.src = t.dataset.src;
        view.hidden = !on;
      });
      if (full) full.href = tab.dataset.src;
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        if (t.getAttribute("aria-selected") === "true") return;
        pick(t);
        if (window.fbq) fbq("trackCustom", "DemoOpen", { demo: t.dataset.demoTab, where: "hero" });
        if (typeof window.gtag === "function") gtag("event", "demo_open", { demo: t.dataset.demoTab, where: "hero" });
      });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { e.preventDefault(); tabs[(i + d + tabs.length) % tabs.length].click(); tabs[(i + d + tabs.length) % tabs.length].focus(); }
      });
    });
    // "Try it live" on the work tiles: pick that demo, then the link scrolls up to it
    document.querySelectorAll("[data-demo-jump]").forEach(function (a) {
      a.addEventListener("click", function () {
        var t = document.querySelector('[data-demo-tab="' + a.dataset.demoJump + '"]');
        if (t && t.getAttribute("aria-selected") !== "true") t.click();
      });
    });
  })();

  // use-case pages: the demo under the headline. Tabs switch panels; a tab with data-box also ticks that box in the
  // audit form (and unticks the one it ticked before, unless the visitor has touched it since).
  (function () {
    var stage = document.querySelector("[data-uc-stage]");
    if (!stage) return;
    var tabs = [].slice.call(stage.querySelectorAll('[role="tab"]'));
    var form = document.getElementById("audit-form");
    var auto = null;
    if (form) form.addEventListener("change", function (e) { if (e.target === auto) auto = null; });
    function tick(box) {
      if (!form) return;
      if (auto) { auto.checked = false; auto = null; }
      if (!box) return;
      var c = form.querySelector('input[type="checkbox"][value="' + box + '"]');
      if (c && !c.checked) { c.checked = true; auto = c; }
    }
    function pick(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      tick(tab.dataset.box);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { if (t.getAttribute("aria-selected") === "true") tick(t.dataset.box); else pick(t); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = tabs[(i + d + tabs.length) % tabs.length];
        pick(n); n.focus();
      });
    });
  })();

  // "check this one" cards: a button settles the flagged value (.is-flag) and the status (.st-check) in its panel.
  // data-set = new value, data-done = new status (else the status's own data-done, else "ok"), data-note = what the card says after.
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".ask-opts button");
    if (!b) return;
    var card = b.closest(".ask"), scope = card.closest(".uc-pnl") || card.parentNode;
    [].forEach.call(scope.querySelectorAll(".is-flag"), function (c) { if (b.dataset.set) c.textContent = b.dataset.set; c.classList.remove("is-flag"); });
    [].forEach.call(scope.querySelectorAll(".st-check"), function (c) { c.textContent = b.dataset.done || c.dataset.done || "ok"; c.classList.remove("st-check"); c.classList.add("st-ok"); });
    var done = card.querySelector(".ask-done");
    if (done && b.dataset.note) done.textContent = b.dataset.note;
    card.classList.add("is-done");
    // the buttons hide, so keep focus on the line that replaces them
    if (done) { done.tabIndex = -1; done.focus(); }
  });

  // lightbox: one shared native <dialog>. Two kinds of opener:
  //  - button.shot (screenshot tiles): larger image, caption and the hidden .shot-desc text
  //  - button.case-open[data-lb=id] (case-study tiles): copies the hidden .lb-src#id block (text, lists, optional data-img)
  // Does nothing on pages without either, or in browsers without <dialog>.
  (function () {
    var openers = document.querySelectorAll("button.shot, button.case-open[data-lb]");
    if (!openers.length || typeof HTMLDialogElement !== "function") return;
    var dlg = document.createElement("dialog");
    dlg.className = "lb";
    dlg.setAttribute("aria-labelledby", "lb-t");
    dlg.setAttribute("aria-describedby", "lb-d");
    dlg.innerHTML =
      '<div class="lb-in">' +
        '<div class="lb-head"><h2 class="lb-t" id="lb-t"></h2>' +
        '<button type="button" class="lb-x"><svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>Close</button></div>' +
        '<div class="lb-d" id="lb-d"></div>' +
        '<img class="lb-img" alt="" decoding="async" />' +
      '</div>';
    document.body.appendChild(dlg);
    if (typeof dlg.showModal !== "function") { dlg.remove(); return; }
    var tEl = dlg.querySelector(".lb-t"), dEl = dlg.querySelector(".lb-d");
    var img = dlg.querySelector(".lb-img"), closeBtn = dlg.querySelector(".lb-x"), opener = null;
    var pending = null;
    function text(el, sel) { var n = el.querySelector(sel); return n ? n.textContent.trim() : ""; }

    function show(o, btn) {
      pending = null;
      tEl.textContent = o.title || "";
      dEl.textContent = "";
      if (o.body) dEl.appendChild(o.body); else if (o.text) { var p = document.createElement("p"); p.textContent = o.text; dEl.appendChild(p); }
      if (o.src) {
        img.src = o.src; img.alt = o.alt || "";
        img.width = o.w || 1600; img.height = o.h || 1000;
        img.style.maxWidth = o.w ? o.w + "px" : "";
        img.hidden = false;
        // Keep the cached preview if the original fails or another shot opens first.
        if (o.original && o.original !== o.src) {
          pending = new Image();
          pending.onload = function () {
            if (pending === this && dlg.open) img.src = this.src;
          };
          pending.src = o.original;
        }
      } else { img.removeAttribute("src"); img.alt = ""; img.hidden = true; }
      opener = btn;
      document.documentElement.classList.add("lb-lock");
      dlg.showModal();
      dlg.scrollTop = 0;
      closeBtn.focus();
    }

    openers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.classList.contains("shot")) {
          var src = btn.querySelector("img");
          show({
            title: text(btn, ".shot-cap span:last-child"),
            text: text(btn, ".shot-desc"),
            src: src.currentSrc || src.src, original: src.src, alt: src.alt
          }, btn);
        } else {
          var srcEl = document.getElementById(btn.getAttribute("data-lb"));
          if (!srcEl) return;
          var body = document.createDocumentFragment();
          Array.prototype.forEach.call(srcEl.children, function (c) { body.appendChild(c.cloneNode(true)); });
          var d = srcEl.dataset;
          show({
            title: d.title, body: body,
            src: d.img, alt: d.imgAlt, w: parseInt(d.imgW, 10) || 0, h: parseInt(d.imgH, 10) || 0
          }, btn);
        }
      });
    });

    closeBtn.addEventListener("click", function () { dlg.close(); });
    // click on the backdrop (outside the panel) closes
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    // keep Tab inside the dialog (native modal already makes the page inert; this also stops Tab leaving to browser chrome)
    dlg.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = dlg.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    // Esc is handled by <dialog>; every close path ends here
    dlg.addEventListener("close", function () {
      if (dlg.open) return;
      pending = null;
      document.documentElement.classList.remove("lb-lock");
      if (opener) { opener.focus(); opener = null; }
    });
  })();

  // form: TODO(FORM_ENDPOINT) - until the endpoint is set, it only shows the booking step locally.
  var auditForm = document.getElementById("audit-form");
  if (auditForm) auditForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    if (!f.name.value.trim() || !f.email.value.trim() || !f.email.checkValidity()) { (f.name.value.trim() ? f.email : f.name).focus(); return; }
    var endpoint = f.getAttribute("action");
    if (endpoint && endpoint !== "FORM_ENDPOINT") {
      fetch(endpoint, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } }).catch(function () {});
    }
    if (window.fbq) fbq("track", "Lead");
    if (typeof window.gtag === "function") gtag("event", "generate_lead", { usecase: f.usecase ? f.usecase.value : "" });
    f.style.display = "none";
    var b = document.getElementById("booked"); if (b) { b.classList.add("on"); b.scrollIntoView({ block: "center" }); }
  });
