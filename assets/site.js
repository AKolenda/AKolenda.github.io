/* Shared behaviour: header surface on scroll, scroll reveal, CTA tracking, audit form. The hero aurora lives in /assets/aurora.js. */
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

  // form: TODO(FORM_ENDPOINT) - until the endpoint is set, it only shows the booking step locally.
  document.getElementById("audit-form").addEventListener("submit", function (e) {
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
    var b = document.getElementById("booked"); b.classList.add("on"); b.scrollIntoView({ block: "center" });
  });
