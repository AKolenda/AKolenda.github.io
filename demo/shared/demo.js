/* Shared by /demo/*: state store (memory + optional localStorage), toast, locked items, CTA tracking, and pointer drag-and-drop
   that works with a mouse (drag after 5px) and on touch (press and hold, then drag; a quick swipe still scrolls). */
(function () {
  var Demo = (window.Demo = {});

  // ---- store: state lives in memory; localStorage is a convenience and may be unavailable
  Demo.store = function (key, seed) {
    var state = null;
    try { var raw = localStorage.getItem(key); if (raw) state = JSON.parse(raw); } catch (e) { state = null; }
    if (!state || typeof state !== "object") state = seed();
    return {
      get: function () { return state; },
      save: function () { try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {} },
      reset: function () { try { localStorage.removeItem(key); } catch (e) {} state = seed(); return state; }
    };
  };

  // ---- toast
  var toastEl = null, toastT = 0;
  Demo.toast = function (msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "demo-toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 1800);
  };

  // ---- locked items and CTA tracking (delegated, so re-rendered markup is covered)
  document.addEventListener("click", function (e) {
    var locked = e.target.closest && e.target.closest("[data-locked]");
    if (locked) { e.preventDefault(); e.stopPropagation(); Demo.toast("Not in the demo."); return; }
    var cta = e.target.closest && e.target.closest("[data-cta]");
    if (cta) {
      // embedded on the home page, analytics only runs in the parent window, so send it there
      var w = window; try { if (!w.fbq && !w.gtag && window.top.document) w = window.top; } catch (err) { /* other origin */ }
      if (w.fbq) w.fbq("trackCustom", "AuditCTA", { where: cta.getAttribute("data-cta") });
      if (typeof w.gtag === "function") w.gtag("event", "book_call", { where: cta.getAttribute("data-cta") });
    }
  }, true);

  // ---- small helpers
  Demo.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  Demo.money = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
  var MON = ["Jan", "Feb", "Mar", "April", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  Demo.day = function (offset) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + offset); return d.getTime(); };
  Demo.fmtDate = function (t, withYear) { var d = new Date(t); return MON[d.getMonth()] + " " + d.getDate() + (withYear ? ", " + d.getFullYear() : ""); };
  Demo.daysFrom = function (t) { var a = new Date(t); a.setHours(12, 0, 0, 0); var b = new Date(); b.setHours(12, 0, 0, 0); return Math.round((a - b) / 864e5); };
  Demo.ago = function (t) {
    var m = Math.round((Date.now() - t) / 6e4);
    if (m < 1) return "just now"; if (m < 60) return m + "m ago";
    var h = Math.round(m / 60); if (h < 24) return h + "h ago";
    var d = Math.round(h / 24); return d === 1 ? "yesterday" : d + "d ago";
  };

  // ---- pointer drag-and-drop
  // opts: item (selector of draggable cards, each with data-id), zone (selector of drop columns, each with data-zone),
  //       scroller (element that scrolls sideways, optional), onDrop(id, zone)
  // Window listeners are installed once; each call only wires a (re-rendered) board root.
  var st = null, suppressClick = false;
  function zoneAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest(st.opts.zone); }
  function clearTarget() { if (st && st.target) st.target.classList.remove("is-drop-target"); }
  function begin() {
    var r = st.el.getBoundingClientRect();
    st.dx = st.x0 - r.left; st.dy = st.y0 - r.top;
    st.ghost = st.el.cloneNode(true);
    st.ghost.classList.add("drag-ghost");
    st.ghost.removeAttribute("id");
    st.ghost.style.width = r.width + "px";
    document.body.appendChild(st.ghost);
    st.el.classList.add("is-drag-src");
    document.documentElement.classList.add("is-dragging");
    st.active = true;
    if (st.touch && navigator.vibrate) try { navigator.vibrate(10); } catch (e) {}
    move(st.x0, st.y0);
    st.raf = requestAnimationFrame(autoScroll);
  }
  function move(x, y) {
    st.x = x; st.y = y;
    st.ghost.style.left = x - st.dx + "px";
    st.ghost.style.top = y - st.dy + "px";
    var z = zoneAt(x, y);
    if (z !== st.target) { clearTarget(); st.target = z; if (z) z.classList.add("is-drop-target"); }
  }
  function autoScroll() {
    if (!st || !st.active) return;
    var edge = 48, sp = 14, sc = st.opts.scroller;
    if (sc) {
      var r = sc.getBoundingClientRect();
      if (st.x < r.left + edge) sc.scrollLeft -= sp; else if (st.x > r.right - edge) sc.scrollLeft += sp;
    }
    if (st.y < edge + 40) window.scrollBy(0, -sp); else if (st.y > window.innerHeight - edge) window.scrollBy(0, sp);
    move(st.x, st.y);
    st.raf = requestAnimationFrame(autoScroll);
  }
  function end(commit) {
    if (!st) return;
    var s = st; st = null;
    clearTimeout(s.timer); cancelAnimationFrame(s.raf);
    try { s.el.releasePointerCapture(s.pid); } catch (e) {}
    if (!s.active) return;
    if (s.target) s.target.classList.remove("is-drop-target");
    s.ghost.remove();
    s.el.classList.remove("is-drag-src");
    document.documentElement.classList.remove("is-dragging");
    suppressClick = true; setTimeout(function () { suppressClick = false; }, 0);
    if (commit && s.target) s.opts.onDrop(s.el.getAttribute("data-id"), s.target.getAttribute("data-zone"));
  }
  window.addEventListener("pointermove", function (e) {
    if (!st || e.pointerId !== st.pid) return;
    var dist = Math.abs(e.clientX - st.x0) + Math.abs(e.clientY - st.y0);
    if (!st.active) {
      if (st.touch) { if (dist > 10) end(false); return; } // the finger moved before the hold: let the page scroll
      if (dist < 5) return;
      try { st.el.setPointerCapture(st.pid); } catch (err) {}
      begin();
    }
    e.preventDefault();
    move(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", function (e) { if (st && e.pointerId === st.pid) end(true); });
  window.addEventListener("pointercancel", function (e) { if (st && e.pointerId === st.pid) end(false); });
  // while a touch drag is active the page must not scroll under the finger
  document.addEventListener("touchmove", function (e) { if (st && st.active) e.preventDefault(); }, { passive: false });

  // opts: item (draggable selector, each with data-id), zone (drop selector, each with data-zone), scroller (optional), onDrop(id, zone)
  Demo.drag = function (root, opts) {
    root.addEventListener("pointerdown", function (e) {
      if (st || (e.pointerType === "mouse" && e.button !== 0)) return;
      var el = e.target.closest(opts.item);
      if (!el || !root.contains(el)) return;
      st = { el: el, opts: opts, pid: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, touch: e.pointerType !== "mouse", active: false };
      if (st.touch) st.timer = setTimeout(function () { if (st && !st.active) begin(); }, 260);
    });
    root.addEventListener("contextmenu", function (e) { if (e.target.closest(opts.item)) e.preventDefault(); });
    root.addEventListener("click", function (e) { if (suppressClick) { e.preventDefault(); e.stopPropagation(); } }, true);
  };
})();
