/* Shared behaviour: theme toggle, scroll reveal, CTA tracking, audit form. */
  // theme toggle
  document.getElementById("theme").addEventListener("click", function () {
    var d = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", d ? "dark" : "light"); } catch (e) {}
  });

  // reveal on scroll (andrija.ca timings)
  (function () {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 6) * 60 + "ms"; io.observe(el); });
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
