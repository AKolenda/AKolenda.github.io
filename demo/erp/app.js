/* NovaPro ERP demo. Every part, heat number, job and customer here is made-up sample data. */
(function () {
  var esc = Demo.esc, day = Demo.day;

  var CUSTOMERS = ["Acme Supply", "Northwind Co.", "Globex Industrial", "Initech Fabrication", "Contoso Machine", "Fabrikam Pumps", "Wide World Valves", "Tailspin Hydraulics"];
  var JOB_STATUS = [
    { id: "queued", name: "Queued", c: "#8b9098" },
    { id: "progress", name: "In progress", c: "#1f56c4" },
    { id: "inspect", name: "Inspection", c: "#b45309" },
    { id: "ship", name: "Ready to ship", c: "#0f7a50" }
  ];
  var JS = {}; JOB_STATUS.forEach(function (s) { JS[s.id] = s; });
  var NCR_STATUS = ["Open", "In progress", "Contained", "Verification", "Closed"];
  var OPS = ["Saw", "Lathe", "Mill", "Deburr", "Inspect"];

  function seed() {
    var now = Date.now(), H = 36e5;
    // name, category, dims, location, heat, onHand, min, unit, origin
    var mats = [
      ["6061-T6 Aluminum Bar 1in", "Round bar", "Ø1\"", "Rack A1", "AL-10021", 240, 120, "in", "Canada"],
      ["6061-T6 Aluminum Bar 2in", "Round bar", "Ø2\"", "Rack A1", "AL-10022", 96, 120, "in", "Canada"],
      ["7075-T6 Aluminum Plate 0.5in", "Plate", "0.5\" × 24\" × 48\"", "Rack C2", "AL-10023", 3, 2, "sheets", "USA"],
      ["SS304 Sheet 12ga", "Sheet", "12ga × 48\" × 96\"", "Mezzanine", "SS-20011", 8, 10, "sheets", "USA"],
      ["SS304 Round Bar 1.5in", "Round bar", "Ø1.5\"", "Rack B2", "SS-20012", 180, 72, "in", "USA"],
      ["SS316 Round Bar 1in", "Round bar", "Ø1\"", "Rack B2", "SS-20013", 48, 72, "in", "Canada"],
      ["17-4 PH H1150 Round Bar 1.5in", "Round bar", "Ø1.5\"", "Rack B3", "SS-20014", 132, 72, "in", "USA"],
      ["1018 CRS Round Bar 1.25in", "Round bar", "Ø1.25\"", "Rack A2", "CS-30011", 300, 144, "in", "Canada"],
      ["1045 TGP Shaft 1in", "Round bar", "Ø1\"", "Rack A2", "CS-30012", 0, 48, "in", "USA"],
      ["4140 HT Round Bar 2in", "Round bar", "Ø2\"", "Rack A3", "CS-30013", 220, 120, "in", "Canada"],
      ["4140 HT Round Bar 3in", "Round bar", "Ø3\"", "Rack A3", "CS-30014", 60, 96, "in", "USA"],
      ["A36 Flat Bar 4in × 0.75in", "Flat bar", "4\" × 0.75\"", "Rack D1", "CS-30015", 288, 120, "in", "Canada"],
      ["A36 Plate 0.25in", "Plate", "0.25\" × 48\" × 96\"", "Yard", "CS-30016", 5, 4, "sheets", "Canada"],
      ["DOM Tube 2in OD × 0.25in wall", "Tube", "Ø2\" OD × 1.5\" ID", "Rack D2", "CS-30017", 144, 72, "in", "USA"],
      ["C932 Bronze Tube 3in OD", "Tube", "Ø3\" OD × 2\" ID", "Rack B4", "BR-40011", 36, 24, "in", "USA"],
      ["Ti 6Al-4V Round Bar 1in", "Round bar", "Ø1\"", "Cage", "TI-50011", 24, 36, "in", "USA"],
      ["Delrin Rod 2in", "Plastic", "Ø2\"", "Mezzanine", "PL-60011", 96, 48, "in", "Canada"],
      ["UHMW Sheet 0.5in", "Plastic", "0.5\" × 24\" × 48\"", "Mezzanine", "PL-60012", 4, 2, "sheets", "USA"]
    ].map(function (r, i) {
      var id = "M-" + (2001 + i);
      var moves = [{ t: now - (300 + i * 7) * H, q: Math.max(r[5], r[6]) + (r[7] === "in" ? 144 : 4), note: "Received · PO-" + (5001 + i) }];
      if (r[7] === "in") moves.push({ t: now - (40 + i * 3) * H, q: -(r[7] === "in" ? 24 : 1), note: "Cut for J-" + (1001 + (i % 12)) });
      return { id: id, name: r[0], cat: r[1], dims: r[2], loc: r[3], heat: r[4], qty: r[5], min: r[6], unit: r[7], origin: r[8], supplier: ["Sample Metals Co.", "Example Steel Supply", "Demo Alloys Ltd."][i % 3], moves: moves };
    });

    var jobs = [
      ["queued", 0, "AC-1001-A", 24, 0, 14], ["queued", 1, "NW-2040-B", 8, 9, 18], ["queued", 4, "CM-7710", 50, 7, 21],
      ["progress", 2, "GX-3300-C", 12, 13, 6], ["progress", 3, "IF-0457", 40, 11, 9], ["progress", 5, "FP-220-IMP", 6, 14, 3], ["progress", 0, "AC-1050-S", 16, 4, -1],
      ["inspect", 6, "WW-1450-STEM", 20, 6, 2], ["inspect", 7, "TH-6045-CYL", 10, 10, 5],
      ["ship", 1, "NW-2210-BON", 30, 12, 1], ["ship", 4, "CM-5521", 4, 15, 4], ["queued", 6, "WW-3310-HSG", 14, 1, 25]
    ].map(function (r, i) {
      var done = { queued: 0, progress: 2, inspect: 4, ship: 5 }[r[0]];
      return { id: "J-" + (1001 + i), status: r[0], cust: CUSTOMERS[r[1]], part: r[2], qty: r[3], mat: mats[r[4]].id, due: day(r[5]), po: "PO-" + (8001 + i * 7), held: i === 6 || i === 2,
        ops: OPS.map(function (o, k) { return k < done; }), created: day(-10 + (i % 6)) };
    });

    var ncrs = [
      ["Bore OD undersize on first article", "J-1004", "Major", "In progress", 4, "Two of 12 parts measured 0.002\" under on the bore OD. Tool wear suspected on the finishing insert.", "Rework the two parts, replace insert, add mid-run check."],
      ["Heat number missing from MTR", "J-1011", "Major", "Contained", 2, "Mill test report for incoming bar did not list the heat number stamped on the material.", "Material tagged and held. Supplier asked for a corrected MTR."],
      ["Thread gauge no-go on end cap", "J-1008", "Minor", "Verification", -3, "No-go gauge entered on three of 20 end caps.", "Re-chased threads, re-gauged all 20. Waiting on sign-off."],
      ["Surface finish rough on sealing face", "J-1006", "Minor", "Open", 7, "Sealing face reads 63 Ra; drawing calls for 32 Ra.", ""],
      ["Wrong revision drawing used", "J-1002", "Critical", "Open", 1, "Job traveller printed with revision B; customer issued revision C last week.", ""],
      ["Burr on cross-drilled port", "J-1009", "Minor", "Closed", -9, "Burr found at the cross-drilled port during final inspection.", "Added deburr step to the routing. Closed after 3 clean runs."]
    ].map(function (r, i) {
      var job = jobs.filter(function (j) { return j.id === r[1]; })[0];
      return { id: "NCR-2026-" + String(i + 1).padStart(4, "0"), issue: r[0], job: r[1], cust: job.cust, part: job.part, sev: r[2], status: r[3], due: day(r[4]), desc: r[5], disp: r[6],
        tl: [{ t: now - (60 + i * 20) * H, text: "Raised by Sam User" }].concat(r[3] !== "Open" ? [{ t: now - (20 + i * 5) * H, text: "Status set to " + r[3] }] : []) };
    });
    return { v: 1, mats: mats, jobs: jobs, ncrs: ncrs };
  }

  var store = Demo.store("novapro-erp-demo-v1", seed);
  var S = store.get();
  var ui = { route: "inventory", q: "", cat: "", loc: "", lowOnly: false, sort: "name", dir: 1, jq: "", ncrFilter: "All", panel: null };

  function mat(id) { return S.mats.filter(function (m) { return m.id === id; })[0]; }
  function job(id) { return S.jobs.filter(function (j) { return j.id === id; })[0]; }
  function ncr(id) { return S.ncrs.filter(function (n) { return n.id === id; })[0]; }
  function level(m) { return m.qty <= 0 ? "out" : m.qty < m.min ? "low" : "ok"; }
  function qty(m, n) { return m.unit === "in" ? n.toFixed(3) + "″" : n + " " + (n === 1 ? "sheet" : "sheets"); }
  function uniq(key) { var o = {}; S.mats.forEach(function (m) { o[m[key]] = 1; }); return Object.keys(o).sort(); }
  function opt(v, cur, label) { return '<option value="' + esc(v) + '"' + (v === cur ? " selected" : "") + ">" + esc(label || v) + "</option>"; }
  function commit() { store.save(); render(); if (ui.panel) renderPanel(); }

  // ---------- inventory
  function viewInventory() {
    var q = ui.q.trim().toLowerCase();
    var rows = S.mats.filter(function (m) {
      if (q && (m.name + " " + m.heat + " " + m.id).toLowerCase().indexOf(q) < 0) return false;
      if (ui.cat && m.cat !== ui.cat) return false;
      if (ui.loc && m.loc !== ui.loc) return false;
      if (ui.lowOnly && level(m) === "ok") return false;
      return true;
    });
    var k = ui.sort, dir = ui.dir;
    rows.sort(function (a, b) {
      var x = a[k], y = b[k];
      if (k === "qty") { x = a.qty / Math.max(1, a.min); y = b.qty / Math.max(1, b.min); }
      return (typeof x === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
    });
    function th(key, label, cls) {
      var on = ui.sort === key;
      return '<th class="' + (cls || "") + '" aria-sort="' + (on ? (dir > 0 ? "ascending" : "descending") : "none") + '"><button type="button" data-sort="' + key + '" class="' + (on ? "on" : "") + '">' + label + '<svg class="i"><use href="#i-' + (on ? (dir > 0 ? "up" : "down") : "sort") + '"/></svg></button></th>';
    }
    var lowCount = S.mats.filter(function (m) { return level(m) !== "ok"; }).length;
    return '<section class="box">' +
      '<div class="bar"><h1><svg class="i"><use href="#i-search"/></svg>Inventory search</h1><button type="button" class="btn" data-locked>Reconcile</button><button type="button" class="btn pri" data-locked><svg class="i"><use href="#i-plus"/></svg>Add new material</button></div>' +
      '<div class="filters">' +
        '<label class="fld q"><span><svg class="i"><use href="#i-search"/></svg>Material, heat or ID</span><input class="inp" id="q" type="search" placeholder="Search by name, heat number or ID" value="' + esc(ui.q) + '" autocomplete="off" /></label>' +
        '<label class="fld"><span>Category</span><select class="sel" data-f="cat">' + opt("", ui.cat, "All categories") + uniq("cat").map(function (c) { return opt(c, ui.cat); }).join("") + "</select></label>" +
        '<label class="fld"><span>Location</span><select class="sel" data-f="loc">' + opt("", ui.loc, "All locations") + uniq("loc").map(function (c) { return opt(c, ui.loc); }).join("") + "</select></label>" +
        '<label class="tog' + (ui.lowOnly ? " on" : "") + '"><input type="checkbox" data-f="low"' + (ui.lowOnly ? " checked" : "") + " /> Low stock only <b class=\"low\">" + lowCount + "</b></label>" +
      "</div>" +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + th("name", "Material") + th("cat", "Type", "hide-s") + '<th class="hide-s">Dims</th>' + th("loc", "Location", "hide-s") + th("heat", "Heat #", "hide-s") + th("qty", "Available") + '<th class="hide-s">Min</th><th></th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (m) {
        var lv = level(m);
        return '<tr data-mat="' + m.id + '" tabindex="0" class="' + (ui.panel && ui.panel.id === m.id ? "sel" : "") + '"><td class="b">' + esc(m.name) + '</td><td class="hide-s"><span class="tag">' + esc(m.cat) + '</span></td><td class="hide-s">' + esc(m.dims) + '</td><td class="hide-s"><span class="chip">' + esc(m.loc) + '</span></td><td class="hide-s tnum">' + esc(m.heat) + '</td><td class="tnum"><span class="' + lv + '">' + qty(m, m.qty) + "</span>" + (lv !== "ok" ? ' <span class="pill ' + lv + '">' + (lv === "out" ? "Out" : "Low") + "</span>" : "") + '</td><td class="hide-s tnum mute">' + qty(m, m.min) + '</td><td class="go"><svg class="i"><use href="#i-arrow"/></svg></td></tr>';
      }).join("") : '<tr><td colspan="8" class="empty">No material matches those filters.</td></tr>') +
      '</tbody></table></div><div class="tfoot"><span>' + rows.length + " of " + S.mats.length + ' materials</span><button type="button" class="btn" data-clear>Clear filters</button></div></section>';
  }

  // ---------- jobs
  function viewJobs() {
    var q = ui.jq.trim().toLowerCase();
    var cols = JOB_STATUS.map(function (s) {
      var js = S.jobs.filter(function (j) { return j.status === s.id && (!q || (j.id + " " + j.cust + " " + j.part + " " + j.po).toLowerCase().indexOf(q) > -1); }).sort(function (a, b) { return a.due - b.due; });
      return '<section class="col" data-zone="' + s.id + '" style="--sc:' + s.c + '"><div class="col-h"><span class="sw"></span><h2>' + s.name + "</h2><b>" + js.length + '</b></div><div class="col-list">' +
        (js.length ? js.map(function (j) {
          var n = Demo.daysFrom(j.due), done = j.ops.filter(Boolean).length, m = mat(j.mat);
          return '<button type="button" class="jc" data-drag data-id="' + j.id + '" data-job="' + j.id + '"><div class="t"><b>' + j.id + "</b>" + (j.held ? '<span class="held">Held</span>' : "") + '<span class="due' + (n < 0 && s.id !== "ship" ? " late" : "") + '">Due ' + Demo.fmtDate(j.due) + '</span></div><div class="c">' + esc(j.cust) + '</div><div class="m">' + esc(j.part) + " · " + j.qty + " pcs · " + esc(m ? m.name : "") + '</div><div class="f"><div class="prog"><i style="width:' + done / OPS.length * 100 + '%"></i></div><span>' + done + "/" + OPS.length + " ops</span></div></button>";
        }).join("") : '<div class="col-empty">Drop a job here</div>') + "</div></section>";
    }).join("");
    var active = S.jobs.length;
    return '<section class="box"><div class="jb-top"><div class="seg"><button type="button" class="on">Active <b>' + active + '</b></button><button type="button" data-locked>Completed</button><button type="button" data-locked>All jobs</button></div>' +
      '<input class="inp" id="jq" type="search" placeholder="Search job #, customer, part or PO" value="' + esc(ui.jq) + '" autocomplete="off" /><span class="mute hide-s">Drag jobs between columns (press and hold on touch)</span></div>' +
      '<div class="board-wrap" id="board-wrap"><div class="board" id="board">' + cols + "</div></div></section>";
  }

  // ---------- quality
  function viewQuality() {
    var f = ui.ncrFilter;
    var list = S.ncrs.filter(function (n) { return f === "All" || n.status === f; });
    var open = S.ncrs.filter(function (n) { return n.status !== "Closed"; });
    var stat = [["Records", S.ncrs.length, ""], ["Open", open.length, "color:var(--blue)"], ["Awaiting verification", S.ncrs.filter(function (n) { return n.status === "Verification"; }).length, "color:#0e7490"],
      ["Critical open", open.filter(function (n) { return n.sev === "Critical"; }).length, "color:var(--red)"], ["Overdue", open.filter(function (n) { return Demo.daysFrom(n.due) < 0; }).length, "color:var(--amber)"]];
    function count(s) { return s === "All" ? S.ncrs.length : S.ncrs.filter(function (n) { return n.status === s; }).length; }
    return '<section class="box"><div class="stats">' + stat.map(function (s) { return "<div><span>" + s[0] + '</span><b style="' + s[2] + '">' + s[1] + "</b></div>"; }).join("") + "</div></section>" +
      '<section class="box"><div class="bar"><h1>Non-conformance reports</h1><button type="button" class="btn" data-locked>CAPA register</button><button type="button" class="btn pri" data-locked><svg class="i"><use href="#i-plus"/></svg>New NCR</button></div>' +
      '<div class="jb-top"><div class="seg" role="group" aria-label="Filter by status" style="flex-wrap:wrap">' + ["All"].concat(NCR_STATUS).map(function (s) { return '<button type="button" data-ncrf="' + s + '" class="' + (f === s ? "on" : "") + '" aria-pressed="' + (f === s) + '">' + s + " <b>" + count(s) + "</b></button>"; }).join("") + "</div></div>" +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>NCR</th><th>Issue</th><th class="hide-s">Job</th><th class="hide-s">Customer</th><th>Severity</th><th>Status</th><th class="hide-s">Due</th></tr></thead><tbody>' +
      (list.length ? list.map(function (n) {
        var late = n.status !== "Closed" && Demo.daysFrom(n.due) < 0;
        return '<tr data-ncr="' + n.id + '" tabindex="0" class="' + (ui.panel && ui.panel.id === n.id ? "sel" : "") + '"><td class="ncr">' + n.id + "</td><td>" + esc(n.issue) + '</td><td class="hide-s tnum">' + n.job + '</td><td class="hide-s">' + esc(n.cust) + '</td><td class="sev-' + n.sev + '">' + n.sev + '</td><td class="st st-' + n.status.replace(" ", "-") + '">' + n.status + '</td><td class="hide-s tnum' + (late ? " out" : "") + '">' + Demo.fmtDate(n.due, true) + "</td></tr>";
      }).join("") : '<tr><td colspan="7" class="empty">No NCRs with this status.</td></tr>') + "</tbody></table></div></section>";
  }

  var VIEWS = { inventory: ["Inventory", viewInventory], jobs: ["Current jobs", viewJobs], quality: ["Quality", viewQuality] };
  var view = document.getElementById("view");

  function render() {
    var v = VIEWS[ui.route] || VIEWS.inventory;
    var y = window.scrollY, bw = document.getElementById("board-wrap"), bx = bw ? bw.scrollLeft : 0;
    var fid = document.activeElement && document.activeElement.id;
    view.innerHTML = v[1]();
    document.getElementById("topbar-t").textContent = v[0];
    document.title = v[0] + " · NovaPro ERP demo";
    document.querySelectorAll(".nav-i[data-route]").forEach(function (a) { var on = a.getAttribute("data-route") === ui.route; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    var board = document.getElementById("board");
    if (board) { var nbw = document.getElementById("board-wrap"); nbw.scrollLeft = bx; Demo.drag(board, { item: "[data-drag]", zone: "[data-zone]", scroller: nbw, onDrop: moveJob }); }
    if (fid === "q" || fid === "jq") { var el = document.getElementById(fid); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    window.scrollTo(0, y);
  }

  function moveJob(id, status) {
    var j = job(id); if (!j || !JS[status] || j.status === status) return;
    j.status = status;
    Demo.toast(j.id + " → " + JS[status].name);
    commit();
  }

  // ---------- side panel
  var panel = document.getElementById("panel"), pscrim = document.getElementById("panel-scrim"), lastFocus = null;
  function openPanel(kind, id) {
    lastFocus = document.activeElement; ui.panel = { kind: kind, id: id };
    renderPanel(); render();
    panel.hidden = false;
    requestAnimationFrame(function () { panel.classList.add("on"); pscrim.classList.add("on"); });
    var x = panel.querySelector("[data-close]"); if (x) x.focus({ preventScroll: true });
  }
  function closePanel() {
    if (!ui.panel) return;
    ui.panel = null; panel.classList.remove("on"); pscrim.classList.remove("on");
    setTimeout(function () { if (!ui.panel) panel.hidden = true; }, 260);
    render();
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  function head(kicker, title, extra) {
    return '<div class="p-h"><div><div class="k">' + kicker + '</div><h2 id="panel-t">' + esc(title) + '</h2><div class="row">' + extra + '</div></div><button type="button" class="icon-btn" data-close aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button></div>';
  }
  function kv(pairs) { return '<div class="kv">' + pairs.map(function (p) { return "<div><span>" + p[0] + "</span><b>" + esc(p[1]) + "</b></div>"; }).join("") + "</div>"; }
  function renderPanel() {
    if (!ui.panel) return;
    var keep = panel.scrollTop, html = "";
    if (ui.panel.kind === "mat") {
      var m = mat(ui.panel.id), lv = level(m), pct = Math.min(100, m.qty / Math.max(1, m.min * 2) * 100);
      var usedBy = S.jobs.filter(function (j) { return j.mat === m.id; });
      html = head(m.id + " · " + m.cat, m.name, '<span class="tag">' + esc(m.cat) + '</span><span class="chip">' + esc(m.loc) + '</span><span class="chip">' + esc(m.origin) + "</span>") +
        '<div class="p-s"><h3>Stock</h3><div class="stock"><span><b class="' + lv + '">' + qty(m, m.qty) + '</b> available</span><span>min ' + qty(m, m.min) + '</span></div><div class="meter ' + lv + '"><i style="width:' + pct + '%"></i></div>' +
        '<form class="adj" id="adj"><input class="inp" name="n" type="number" min="1" step="' + (m.unit === "in" ? "0.125" : "1") + '" value="' + (m.unit === "in" ? 12 : 1) + '" aria-label="Quantity" /><button class="btn" type="submit" value="deduct">Deduct</button><button class="btn pri" type="submit" value="receive">Receive</button></form></div>' +
        '<div class="p-s"><h3>Details</h3>' + kv([["Dimensions", m.dims], ["Heat #", m.heat], ["Supplier", m.supplier], ["Unit", m.unit === "in" ? "inches" : "sheets"]]) + "</div>" +
        '<div class="p-s"><h3>Used on jobs</h3>' + (usedBy.length ? '<ul class="moves">' + usedBy.map(function (j) { return '<li><button type="button" class="ncr" data-job="' + j.id + '">' + j.id + "</button><span>" + esc(j.cust) + '</span><span class="mute">' + JS[j.status].name + "</span></li>"; }).join("") + "</ul>" : '<p class="mute">Not on an active job.</p>') + "</div>" +
        '<div class="p-s"><h3>Movements</h3><ul class="moves">' + m.moves.slice().reverse().map(function (x) { return '<li><span>' + esc(x.note) + '<br><span class="mute">' + Demo.fmtDate(x.t, true) + '</span></span><span class="q ' + (x.q < 0 ? "minus" : "plus") + '">' + (x.q > 0 ? "+" : "") + qty(m, x.q) + "</span></li>"; }).join("") + "</ul></div>";
    } else if (ui.panel.kind === "job") {
      var j = job(ui.panel.id), jm = mat(j.mat);
      html = head("Job · " + JS[j.status].name, j.id + " · " + j.cust, '<span class="chip">' + esc(j.part) + '</span><span class="chip">' + j.qty + " pcs</span>" + (j.held ? '<span class="pill out">Held</span>' : "")) +
        '<div class="p-s"><h3>Status</h3><div class="opts">' + JOB_STATUS.map(function (s) { return '<button type="button" data-jstatus="' + s.id + '" class="' + (j.status === s.id ? "on" : "") + '" aria-pressed="' + (j.status === s.id) + '">' + s.name + "</button>"; }).join("") +
        '<button type="button" data-hold class="' + (j.held ? "on" : "") + '" aria-pressed="' + j.held + '">' + (j.held ? "Release hold" : "Put on hold") + "</button></div></div>" +
        '<div class="p-s"><h3>Routing</h3><ul class="ops">' + OPS.map(function (o, k) { return '<li><button type="button" data-op="' + k + '" class="' + (j.ops[k] ? "done" : "") + '" aria-pressed="' + j.ops[k] + '"><span class="bx"><svg class="i"><use href="#i-check"/></svg></span><span>' + (k + 1) * 10 + " · " + o + "</span><em>" + (j.ops[k] ? "done" : "to do") + "</em></button></li>"; }).join("") + "</ul></div>" +
        '<div class="p-s"><h3>Details</h3>' + kv([["Customer", j.cust], ["Customer PO", j.po], ["Created", Demo.fmtDate(j.created, true)], ["Due", Demo.fmtDate(j.due, true)], ["Material", jm ? jm.name : ""], ["Heat #", jm ? jm.heat : ""]]) +
        (jm ? '<p style="margin-top:10px"><button type="button" class="btn" data-mat="' + jm.id + '">Open material ' + jm.id + "</button></p>" : "") + "</div>";
    } else {
      var n = ncr(ui.panel.id);
      html = head(n.id, n.issue, '<span class="chip sev-' + n.sev + '">' + n.sev + '</span><span class="chip st-' + n.status.replace(" ", "-") + '">' + n.status + '</span><span class="chip">Due ' + Demo.fmtDate(n.due) + "</span>") +
        '<div class="p-s"><h3>Status</h3><div class="opts">' + NCR_STATUS.map(function (s) { return '<button type="button" data-nstatus="' + s + '" class="' + (n.status === s ? "on" : "") + '" aria-pressed="' + (n.status === s) + '">' + s + "</button>"; }).join("") + "</div></div>" +
        '<div class="p-s"><h3>What happened</h3><p class="p-text">' + esc(n.desc) + "</p></div>" +
        '<div class="p-s"><h3>Disposition and containment</h3><p class="p-text">' + (n.disp ? esc(n.disp) : '<span class="mute">Not decided yet.</span>') + "</p></div>" +
        '<div class="p-s"><h3>Related</h3>' + kv([["Job", n.job], ["Customer", n.cust], ["Part", n.part], ["CAPA", n.sev === "Critical" ? "Required" : "Not required"]]) + '<p style="margin-top:10px"><button type="button" class="btn" data-job="' + n.job + '">Open job ' + n.job + "</button></p></div>" +
        '<div class="p-s"><h3>Timeline</h3><ul class="tl">' + n.tl.slice().reverse().map(function (e) { return "<li>" + esc(e.text) + "<span>" + Demo.fmtDate(e.t, true) + " · " + Demo.ago(e.t) + "</span></li>"; }).join("") + "</ul></div>";
    }
    panel.innerHTML = html;
    panel.scrollTop = keep;
  }

  // ---------- events
  function fromHash(e) {
    var r = (location.hash.match(/^#\/(\w+)/) || [])[1];
    ui.route = VIEWS[r] ? r : "inventory";
    document.documentElement.classList.remove("nav-open");
    if (ui.panel) { ui.panel = null; panel.classList.remove("on"); pscrim.classList.remove("on"); panel.hidden = true; }
    render(); if (e) view.focus({ preventScroll: true }); // not on first load: inside the home-page lightbox the parent keeps focus window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", fromHash);

  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a, tr"); if (!t) { if (e.target.closest("[data-nav-close]")) document.documentElement.classList.remove("nav-open"); return; }
    if (t.hasAttribute("data-nav-open")) { document.documentElement.classList.add("nav-open"); return; }
    if (t.hasAttribute("data-nav-close")) { document.documentElement.classList.remove("nav-open"); return; }
    if (t.hasAttribute("data-close")) { closePanel(); return; }
    if (t.hasAttribute("data-reset")) { S = store.reset(); if (ui.panel) closePanel(); render(); Demo.toast("Demo reset to sample data"); return; }
    if (t.hasAttribute("data-sort")) { var k = t.getAttribute("data-sort"); if (ui.sort === k) ui.dir = -ui.dir; else { ui.sort = k; ui.dir = 1; } render(); return; }
    if (t.hasAttribute("data-clear")) { ui.q = ""; ui.cat = ""; ui.loc = ""; ui.lowOnly = false; render(); return; }
    if (t.hasAttribute("data-ncrf")) { ui.ncrFilter = t.getAttribute("data-ncrf"); render(); return; }
    if (t.hasAttribute("data-mat")) { openPanel("mat", t.getAttribute("data-mat")); return; }
    if (t.hasAttribute("data-job")) { openPanel("job", t.getAttribute("data-job")); return; }
    if (t.hasAttribute("data-ncr")) { openPanel("ncr", t.getAttribute("data-ncr")); return; }
    if (t.hasAttribute("data-jstatus")) { moveJob(ui.panel.id, t.getAttribute("data-jstatus")); return; }
    if (t.hasAttribute("data-hold")) { var j = job(ui.panel.id); j.held = !j.held; commit(); return; }
    if (t.hasAttribute("data-op")) { var jj = job(ui.panel.id), i = +t.getAttribute("data-op"); jj.ops[i] = !jj.ops[i]; commit(); return; }
    if (t.hasAttribute("data-nstatus")) {
      var n = ncr(ui.panel.id), s = t.getAttribute("data-nstatus"); if (n.status === s) return;
      n.status = s; n.tl.push({ t: Date.now(), text: "Status set to " + s + " by Sam User" }); Demo.toast(n.id + " → " + s); commit(); return;
    }
  });
  pscrim.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (ui.panel) closePanel(); else document.documentElement.classList.remove("nav-open"); }
    if (e.key === "Enter" && e.target.matches && e.target.matches("tr[tabindex]")) e.target.click();
  });
  document.addEventListener("input", function (e) {
    if (e.target.id === "q") { ui.q = e.target.value; render(); }
    if (e.target.id === "jq") { ui.jq = e.target.value; render(); }
  });
  document.addEventListener("change", function (e) {
    var f = e.target.getAttribute && e.target.getAttribute("data-f");
    if (f === "cat") ui.cat = e.target.value; else if (f === "loc") ui.loc = e.target.value; else if (f === "low") ui.lowOnly = e.target.checked; else return;
    render();
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id !== "adj") return;
    e.preventDefault();
    var m = mat(ui.panel.id), n = parseFloat(e.target.n.value), how = e.submitter ? e.submitter.value : "deduct";
    if (!(n > 0)) { e.target.n.focus(); return; }
    if (m.unit !== "in") n = Math.round(n);
    if (how === "deduct") { if (n > m.qty) { Demo.toast("Only " + qty(m, m.qty) + " on hand"); return; } m.qty = Math.round((m.qty - n) * 1000) / 1000; m.moves.push({ t: Date.now(), q: -n, note: "Deducted by Sam User" }); }
    else { m.qty = Math.round((m.qty + n) * 1000) / 1000; m.moves.push({ t: Date.now(), q: n, note: "Received by Sam User" }); }
    Demo.toast((how === "deduct" ? "Deducted " : "Received ") + qty(m, n));
    commit();
  });

  fromHash();
})();
