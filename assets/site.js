/* Shared behaviour: header surface on scroll, scroll reveal, CTA tracking, screenshot lightbox, audit form. The hero aurora lives in /assets/aurora.js. */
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

  // screenshot lightbox: every button.shot opens one shared native <dialog> with the larger image, its caption and the
  // hidden .shot-desc text. Does nothing on pages without .shot tiles or in browsers without <dialog>.
  (function () {
    var tiles = document.querySelectorAll("button.shot");
    if (!tiles.length || typeof HTMLDialogElement !== "function") return;
    var dlg = document.createElement("dialog");
    dlg.className = "lb";
    dlg.setAttribute("aria-labelledby", "lb-t");
    dlg.setAttribute("aria-describedby", "lb-d");
    dlg.innerHTML =
      '<div class="lb-in">' +
        '<div class="lb-head"><div><div class="label lb-k"></div><h2 class="lb-t" id="lb-t"></h2></div>' +
        '<button type="button" class="lb-x"><svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>Close</button></div>' +
        '<p class="lb-d" id="lb-d"></p>' +
        '<img class="lb-img" alt="" width="1600" height="1000" decoding="async" />' +
      '</div>';
    document.body.appendChild(dlg);
    if (typeof dlg.showModal !== "function") { dlg.remove(); return; }
    var img = dlg.querySelector(".lb-img"), closeBtn = dlg.querySelector(".lb-x"), opener = null;
    function text(el, sel) { var n = el.querySelector(sel); return n ? n.textContent.trim() : ""; }

    tiles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.querySelector("img");
        var group = btn.closest("[data-project]");
        var project = group ? group.getAttribute("data-project") : "";
        var area = text(btn, ".shot-cap span:first-child");
        dlg.querySelector(".lb-k").textContent = project && area !== project ? project + " / " + area : (project || area);
        dlg.querySelector(".lb-t").textContent = text(btn, ".shot-cap span:last-child");
        dlg.querySelector(".lb-d").textContent = text(btn, ".shot-desc");
        img.src = src.currentSrc || src.src;
        img.alt = src.alt;
        opener = btn;
        document.documentElement.classList.add("lb-lock");
        dlg.showModal();
        closeBtn.focus();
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
