/* Vivian CRM demo. Everything here is made-up sample data; state lives in memory and, when allowed, in localStorage. */
(function () {
  var esc = Demo.esc, money = Demo.money, day = Demo.day;

  var STAGES = [
    { id: "new", name: "New", c: "var(--chart-4)" },
    { id: "qualified", name: "Qualified", c: "var(--chart-1)" },
    { id: "proposal", name: "Proposal", c: "var(--chart-2)" },
    { id: "negotiation", name: "Negotiation", c: "var(--chart-3)" },
    { id: "won", name: "Won", c: "var(--primary)" },
    { id: "lost", name: "Lost", c: "oklch(0.7 0.01 75)" }
  ];
  var STAGE = {}; STAGES.forEach(function (s) { STAGE[s.id] = s; });
  var OPEN = ["new", "qualified", "proposal", "negotiation"];

  var TEAM = {
    JS: { name: "Jordan Sample", c: "var(--chart-1)" },
    RE: { name: "Riley Example", c: "var(--chart-2)" },
    CD: { name: "Casey Demo", c: "var(--chart-4)" },
    MT: { name: "Morgan Test", c: "var(--chart-3)" }
  };

  // ---------- sample data
  function seed() {
    var now = Date.now(), H = 36e5;
    var d = new Date(), dom = d.getDate();
    function inMonth(k) { var t = new Date(d.getFullYear(), d.getMonth(), Math.max(1, dom - k), 11); return t.getTime(); }
    var rows = [
      ["Acme Supply", "Wholesale", "Website", "Avery Sample", "Operations lead", 24000, "new", "JS", 3],
      ["Northwind Co.", "Food & beverage", "Referral", "Quinn Example", "Owner", 18000, "new", "RE", 20],
      ["Globex Logistics", "Logistics", "Trade show", "Sam Placeholder", "Ops manager", 36000, "new", "CD", 30],
      ["Initech Systems", "Software", "Outbound", "Taylor Demo", "IT director", 12000, "qualified", "JS", 6],
      ["Contoso Ltd.", "Manufacturing", "Website", "Drew Sample", "Plant manager", 48000, "qualified", "MT", 50],
      ["Fabrikam Inc.", "Manufacturing", "Referral", "Jamie Example", "Controller", 30000, "qualified", "RE", 26],
      ["Tailspin Studios", "Media", "Website", "Alex Test", "Producer", 8000, "proposal", "CD", 4],
      ["Litware Labs", "Software", "Outbound", "Robin Sample", "Head of product", 42000, "proposal", "JS", 9],
      ["Proseware Inc.", "Software", "Trade show", "Charlie Demo", "CTO", 26000, "proposal", "MT", 72],
      ["Adventure Works", "Retail", "Referral", "Skyler Example", "Store manager", 16000, "negotiation", "JS", 2],
      ["Wide World Imports", "Wholesale", "Website", "Parker Sample", "Buyer", 38000, "negotiation", "RE", 14],
      ["Lucerne Publishing", "Publishing", "Outbound", "Reese Example", "Office manager", 9500, "won", "CD", 0],
      ["Coho Vineyard", "Food & beverage", "Referral", "Emerson Demo", "General manager", 22000, "won", "JS", 0],
      ["Alpine Ski House", "Hospitality", "Website", "Rowan Test", "Owner", 14000, "won", "MT", 0],
      ["Fourth Coffee", "Food & beverage", "Trade show", "Hayden Sample", "Owner", 6000, "lost", "RE", 120],
      ["Margie's Travel", "Travel", "Website", "Logan Example", "Agency lead", 11000, "lost", "CD", 200]
    ];
    var wonK = [1, 4, 9];
    var deals = rows.map(function (r, i) {
      var first = r[3].split(" ")[0].toLowerCase();
      var touched = now - r[8] * H;
      var id = "d" + (i + 1);
      var deal = {
        id: id, co: r[0], ind: r[1], src: r[2], value: r[5], stage: r[6], owner: r[7], touched: touched,
        close: day([12, 21, 30, 8, 25, 18, 5, 14, 28, 3, 10, 0, 0, 0, 0, 0][i]),
        contact: { name: r[3], title: r[4], email: first + "@example.com", phone: "(555) 01" + String(10 + i) },
        notes: [], tl: []
      };
      deal.tl.push({ t: now - (r[8] + 240) * H, text: "Deal created from " + r[2].toLowerCase(), c: "var(--chart-4)" });
      if (r[6] !== "new") deal.tl.push({ t: now - (r[8] + 100) * H, text: "Discovery call with " + r[3], c: "var(--chart-1)" });
      if (r[6] === "won") { deal.wonAt = inMonth(wonK.shift()); deal.touched = deal.wonAt; deal.tl.push({ t: deal.wonAt, text: "Moved to Won", c: "var(--primary)" }); }
      else deal.tl.push({ t: touched, text: "Moved to " + STAGE[r[6]].name, c: STAGE[r[6]].c });
      return deal;
    });
    deals[7].notes.push({ t: now - 30 * H, text: "Wants the proposal split into two phases. Send revised version by Friday.", by: "JS" });
    deals[9].notes.push({ t: now - 5 * H, text: "Decision maker is Skyler. Asked for a 12-month term instead of 24.", by: "JS" });
    deals[3].notes.push({ t: now - 50 * H, text: "Good fit. Needs a demo for the wider team next week.", by: "JS" });

    var tasks = [
      ["Send revised proposal", "d8", 0, "JS"], ["Call back about contract terms", "d10", 0, "JS"], ["Book team demo", "d4", 0, "JS"],
      ["Follow up on intro email", "d1", -1, "JS"], ["Confirm pricing sheet", "d11", -2, "RE"], ["Share case study", "d9", -4, "MT"],
      ["Prepare kickoff checklist", "d13", 1, "JS"], ["Check in after trade show", "d3", 2, "CD"], ["Qualify budget and timeline", "d2", 3, "RE"],
      ["Draft order form", "d10", 5, "JS"], ["Send welcome pack", "d12", -3, "CD", true], ["Log notes from site visit", "d5", -1, "MT", true]
    ].map(function (r, i) { return { id: "t" + (i + 1), title: r[0], deal: r[1], due: day(r[2]), owner: r[3], done: !!r[4] }; });

    var inbox = [
      ["d10", "Skyler Example", "Re: Contract terms", 2, false, ["Thanks for the call this morning. We are happy with the scope.", "Could you send the order form with the 12-month term we discussed? If it lands before Thursday I can get it signed this week."]],
      ["d8", "Robin Sample", "Proposal questions", 7, false, ["We read through the proposal. Two questions: can phase one start in January, and is onboarding included?", "Happy to jump on a quick call if easier."]],
      ["d1", "Avery Sample", "Demo request", 20, false, ["Hi team, we found you through the website. We have 12 people on the sales side and keep losing track of follow-ups.", "Could we see a demo sometime next week?"]],
      ["d11", "Parker Sample", "Re: Pricing sheet", 28, true, ["Got the pricing sheet, thank you. I have passed it to our owner and will come back to you by Monday."]],
      ["d13", "Emerson Demo", "Kickoff date", 50, true, ["Signed copy attached. When can we schedule kickoff? Mornings work best for us."]],
      ["d4", "Taylor Demo", "Team availability", 74, true, ["Tuesday or Wednesday afternoon works for the wider team demo. Five people will join."]]
    ].map(function (r, i) {
      var dl = deals.filter(function (x) { return x.id === r[0]; })[0];
      return { id: "m" + (i + 1), deal: r[0], from: r[1], email: dl.contact.email, subject: r[2], t: now - r[3] * H, read: r[4], body: r[5] };
    });

    var activity = [
      { t: now - 2 * H, text: "Skyler Example replied on", deal: "d10", c: "var(--chart-4)" },
      { t: now - 5 * H, text: "Jordan Sample added a note to", deal: "d10", c: "var(--chart-5)" },
      { t: now - 9 * H, text: "Riley Example moved to Negotiation:", deal: "d11", c: "var(--chart-3)" },
      { t: now - 20 * H, text: "New deal from the website:", deal: "d1", c: "var(--chart-4)" },
      { t: now - 26 * H, text: "Casey Demo marked Won:", deal: "d12", c: "var(--primary)" },
      { t: now - 30 * H, text: "Jordan Sample added a note to", deal: "d8", c: "var(--chart-5)" }
    ];
    return { v: 1, deals: deals, tasks: tasks, inbox: inbox, activity: activity };
  }

  var store = Demo.store("vivian-crm-demo-v1", seed);
  var S = store.get();
  var ui = { route: "dashboard", taskFilter: "today", keep: {}, msg: null, q: "", drawer: null };

  function deal(id) { for (var i = 0; i < S.deals.length; i++) if (S.deals[i].id === id) return S.deals[i]; return null; }
  function av(code, sm) { var m = TEAM[code] || { c: "var(--chart-1)" }; return '<span class="av' + (sm ? " sm" : "") + '" style="--c:' + m.c + '" title="' + esc(m.name || "") + '">' + esc(code) + "</span>"; }
  function initials(name) { return name.split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2).toUpperCase(); }
  function badge(stage) { var s = STAGE[stage]; return '<span class="badge" style="--sc:' + s.c + '">' + s.name + "</span>"; }
  function log(text, dealId, c) { S.activity.unshift({ t: Date.now(), text: text, deal: dealId, c: c || "var(--chart-1)" }); S.activity = S.activity.slice(0, 30); }
  function dueInfo(t) {
    var n = Demo.daysFrom(t);
    if (n < 0) return { cls: "late", txt: n === -1 ? "Yesterday" : -n + " days overdue" };
    if (n === 0) return { cls: "now", txt: "Today" };
    if (n === 1) return { cls: "", txt: "Tomorrow" };
    return { cls: "", txt: Demo.fmtDate(t) };
  }
  function openTasksDue() { return S.tasks.filter(function (t) { return !t.done && Demo.daysFrom(t.due) <= 0; }); }
  function commit() { store.save(); render(); if (ui.drawer) renderDrawer(); }

  // ---------- views
  function kpis() {
    var open = S.deals.filter(function (d) { return OPEN.indexOf(d.stage) > -1; });
    var value = open.reduce(function (a, d) { return a + d.value; }, 0);
    var due = openTasksDue(), late = due.filter(function (t) { return Demo.daysFrom(t.due) < 0; }).length;
    var now = new Date();
    var won = S.deals.filter(function (d) { if (d.stage !== "won" || !d.wonAt) return false; var w = new Date(d.wonAt); return w.getMonth() === now.getMonth() && w.getFullYear() === now.getFullYear(); });
    var wonV = won.reduce(function (a, d) { return a + d.value; }, 0);
    return '<div class="kpis">' +
      '<div class="card kpi"><div class="k"><svg class="i"><use href="#i-kanban"/></svg>Open deals</div><div class="v">' + open.length + '</div><div class="h">across ' + OPEN.length + " stages</div></div>" +
      '<div class="card kpi"><div class="k"><svg class="i"><use href="#i-trend"/></svg>Pipeline value</div><div class="v">' + money(value) + '</div><div class="h">open deals only</div></div>' +
      '<div class="card kpi"><div class="k"><svg class="i"><use href="#i-todo"/></svg>Tasks due</div><div class="v">' + due.length + '</div><div class="h">' + (late ? '<span class="bad">' + late + " overdue</span>" : "none overdue") + "</div></div>" +
      '<div class="card kpi accent"><div class="k"><svg class="i"><use href="#i-check"/></svg>Won this month</div><div class="v">' + money(wonV) + '</div><div class="h"><span class="up">' + won.length + " deal" + (won.length === 1 ? "" : "s") + "</span> closed</div></div>" +
    "</div>";
  }

  function chartData() {
    return OPEN.concat(["won"]).map(function (id) {
      var ds = S.deals.filter(function (d) { return d.stage === id; });
      return { id: id, name: STAGE[id].name, n: ds.length, v: ds.reduce(function (a, d) { return a + d.value; }, 0) };
    });
  }
  function short(v) { return v >= 1000 ? "$" + Math.round(v / 1000) + "k" : "$" + v; }
  function drawChart(host) {
    var data = chartData(), W = Math.max(280, host.clientWidth), Hh = 220, top = 22, bot = 26, left = 40;
    var max = Math.max.apply(null, data.map(function (x) { return x.v; })) || 1;
    var step = max > 80000 ? 40000 : max > 40000 ? 20000 : 10000, ceil = Math.ceil(max / step) * step;
    var ph = Hh - top - bot, cw = (W - left) / data.length, bw = Math.min(44, cw * 0.5);
    var g = '<g class="grid">';
    for (var y = 0; y <= ceil; y += step) { var yy = top + ph - (y / ceil) * ph; g += '<line x1="' + left + '" x2="' + W + '" y1="' + yy + '" y2="' + yy + '"/><text x="' + (left - 8) + '" y="' + (yy + 4) + '" text-anchor="end">' + short(y) + "</text>"; }
    g += "</g>";
    var cols = data.map(function (x, i) {
      var cx = left + cw * i + cw / 2, h = (x.v / ceil) * ph, by = top + ph - h, r = Math.min(4, h / 2);
      var bar = h > 0 ? '<path class="bar" d="M' + (cx - bw / 2) + "," + (top + ph) + "V" + (by + r) + "q0,-" + r + " " + r + ",-" + r + "H" + (cx + bw / 2 - r) + "q" + r + ",0 " + r + "," + r + "V" + (top + ph) + 'Z"/>' : "";
      return '<g class="col" data-i="' + i + '"><rect class="hl" x="' + (left + cw * i + 2) + '" y="' + top + '" width="' + (cw - 4) + '" height="' + ph + '" rx="6"/>' + bar +
        '<text class="vl" x="' + cx + '" y="' + (by - 6) + '" text-anchor="middle">' + (x.v ? short(x.v) : "") + "</text>" +
        '<text class="xl" x="' + cx + '" y="' + (Hh - 6) + '" text-anchor="middle">' + x.name + "</text>" +
        '<rect class="hit" x="' + (left + cw * i) + '" y="0" width="' + cw + '" height="' + Hh + '"/></g>';
    }).join("");
    host.innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" role="img" aria-label="Deal value by stage">' + g + cols + '</svg><div class="tip" role="presentation"></div>';
    var tip = host.querySelector(".tip");
    host.querySelectorAll(".col").forEach(function (c) {
      c.addEventListener("pointerenter", function () {
        var x = data[+c.getAttribute("data-i")], i = +c.getAttribute("data-i");
        tip.innerHTML = "<b>" + x.name + "</b>" + x.n + " deal" + (x.n === 1 ? "" : "s") + " · " + money(x.v);
        tip.style.left = (left + cw * i + cw / 2) / W * 100 + "%";
        tip.style.top = Math.max(10, top + ph - (x.v / ceil) * ph - 14) + "px";
        tip.classList.add("on"); c.classList.add("hov");
      });
      c.addEventListener("pointerleave", function () { tip.classList.remove("on"); c.classList.remove("hov"); });
      c.addEventListener("click", function () { go("pipeline"); });
    });
  }

  function feedHTML(items) {
    if (!items.length) return '<div class="empty">Nothing yet.</div>';
    return '<ul class="feed">' + items.map(function (a) {
      var d = deal(a.deal);
      return '<li style="--c:' + a.c + '"><span class="dot"></span><p>' + esc(a.text) + (d ? ' <button type="button" data-open="' + d.id + '">' + esc(d.co) + "</button>" : "") + "</p><time>" + Demo.ago(a.t) + "</time></li>";
    }).join("") + "</ul>";
  }

  function taskRow(t) {
    var d = deal(t.deal), di = dueInfo(t.due);
    return '<li class="task' + (t.done ? " done" : "") + '"><button type="button" class="chk" data-task="' + t.id + '" role="checkbox" aria-checked="' + t.done + '" aria-label="Mark ' + esc(t.title) + ' done"><svg class="i"><use href="#i-check"/></svg></button>' +
      '<div class="tt"><b>' + esc(t.title) + "</b>" + (d ? '<button type="button" data-open="' + d.id + '">' + esc(d.co) + "</button>" : "") + "</div>" +
      '<span class="due ' + (t.done ? "" : di.cls) + '">' + di.txt + "</span>" + av(t.owner, true) + "</li>";
  }

  function viewDashboard() {
    var due = S.tasks.filter(function (t) { return Demo.daysFrom(t.due) <= 0 && (!t.done || ui.keep[t.id]); }).sort(function (a, b) { return a.due - b.due; }).slice(0, 6);
    var hour = new Date().getHours(), greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    return '<div class="ph"><div><h1>' + greet + ', Jordan</h1><p>Here is where the pipeline stands today.</p></div><div class="ph-r"><a class="btn" href="#/tasks">Open tasks</a><a class="btn pri" href="#/pipeline"><svg class="i"><use href="#i-kanban"/></svg>Pipeline board</a></div></div>' +
      kpis() +
      '<div class="dash">' +
        '<section class="card"><div class="card-h"><h2>Deal value by stage</h2><a href="#/pipeline">Open board →</a></div><div class="card-b"><div class="chart" id="chart"></div><p class="chart-note">Open stages plus Won. Drag a deal on the board and this updates.</p></div></section>' +
        '<section class="card"><div class="card-h"><h2>Due today and overdue</h2><a href="#/tasks">All tasks →</a></div><div class="card-b" style="padding:4px 0 4px"><ul class="tasks">' + (due.length ? due.map(taskRow).join("") : '<li class="empty">All caught up.</li>') + "</ul></div></section>" +
        '<section class="card wide"><div class="card-h"><h2>Recent activity</h2></div><div class="card-b">' + feedHTML(S.activity.slice(0, 7)) + "</div></section>" +
      "</div>";
  }

  function viewPipeline() {
    var cols = STAGES.map(function (s) {
      var ds = S.deals.filter(function (d) { return d.stage === s.id; }).sort(function (a, b) { return b.touched - a.touched; });
      var sum = ds.reduce(function (a, d) { return a + d.value; }, 0);
      return '<section class="col-k" data-zone="' + s.id + '" style="--sc:' + s.c + '"><div class="col-h"><span class="sw"></span><h2>' + s.name + '</h2><span class="ct">' + ds.length + '</span></div><div class="col-sum">' + money(sum) + '</div><div class="col-list">' +
        (ds.length ? ds.map(function (d) {
          return '<button type="button" class="dcard" data-drag data-id="' + d.id + '" data-open="' + d.id + '" style="--sc:' + s.c + '"><div class="t"><div><div class="n">' + esc(d.co) + '</div><div class="s">' + esc(d.ind) + " · " + esc(d.src) + "</div></div>" + av(d.owner, true) + '</div><div class="amt">' + money(d.value) + '</div><div class="f"><span>' + esc(d.contact.name) + '</span><span><svg class="i"><use href="#i-clock"/></svg>' + Demo.ago(d.touched) + "</span></div></button>";
        }).join("") : '<div class="col-empty">Drop a deal here</div>') + "</div></section>";
    }).join("");
    var open = S.deals.filter(function (d) { return OPEN.indexOf(d.stage) > -1; });
    return '<div class="ph"><div><h1>Pipeline</h1><p>' + open.length + " open deals · " + money(open.reduce(function (a, d) { return a + d.value; }, 0)) + ' in play</p></div><div class="ph-r"><span class="hint">Drag cards between stages (press and hold on touch). Click a card for details.</span></div></div>' +
      '<div class="board-wrap" id="board-wrap"><div class="board" id="board">' + cols + "</div></div>";
  }

  function viewTasks() {
    var f = ui.taskFilter;
    function match(t, which) {
      var n = Demo.daysFrom(t.due);
      if (which === "today") return n === 0;
      if (which === "overdue") return n < 0 && (!t.done || ui.keep[t.id]);
      return true;
    }
    function count(which) { return S.tasks.filter(function (t) { return !t.done && match(t, which); }).length; }
    var list = S.tasks.filter(function (t) { return match(t, f); }).sort(function (a, b) { return (a.done - b.done) || (a.due - b.due); });
    var tabs = [["today", "Today"], ["overdue", "Overdue"], ["all", "All"]].map(function (x) {
      return '<button type="button" data-filter="' + x[0] + '" class="' + (f === x[0] ? "on" : "") + '" aria-pressed="' + (f === x[0]) + '">' + x[1] + " <b>" + count(x[0]) + "</b></button>";
    }).join("");
    return '<div class="ph"><div><h1>Tasks</h1><p>' + S.tasks.filter(function (t) { return !t.done; }).length + ' open · tick one off and it is logged on the deal.</p></div><div class="seg" role="group" aria-label="Filter tasks">' + tabs + "</div></div>" +
      '<section class="card"><ul class="tasks">' + (list.length ? list.map(taskRow).join("") : '<li class="empty">Nothing here. Nice.</li>') + "</ul>" +
      '<form class="add-task" id="add-task"><input class="inp" name="title" placeholder="Add a task for today" maxlength="80" autocomplete="off" /><button class="btn pri" type="submit">Add</button></form></section>';
  }

  function viewInbox() {
    var sel = ui.msg && S.inbox.filter(function (m) { return m.id === ui.msg; })[0];
    var list = S.inbox.slice().sort(function (a, b) { return b.t - a.t; }).map(function (m) {
      return '<li><button type="button" class="imsg' + (m.read ? "" : " unread") + (sel && sel.id === m.id ? " on" : "") + '" data-msg="' + m.id + '"><div class="r1"><b>' + esc(m.from) + "</b><time>" + Demo.ago(m.t) + '</time></div><div class="sub">' + esc(m.subject) + '</div><div class="sn">' + esc(m.body[0]) + "</div></button></li>";
    }).join("");
    var read = sel ? '<button type="button" class="btn back" data-msg-back><svg class="i"><use href="#i-back"/></svg>Inbox</button><h2>' + esc(sel.subject) + '</h2><div class="meta">' + '<span class="av" style="--c:var(--chart-4)">' + initials(sel.from) + "</span><div><b>" + esc(sel.from) + "</b><span>" + esc(sel.email) + " · to sales@example.com</span></div><time class=\"mute\">" + Demo.fmtDate(sel.t) + "</time></div>" +
      '<div class="body">' + sel.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "<p>" + esc(sel.from.split(" ")[0]) + "</p></div>" +
      '<div class="acts"><button type="button" class="btn pri" data-open="' + sel.deal + '">Open deal: ' + esc(deal(sel.deal).co) + '</button><button type="button" class="btn" data-locked>Reply</button><button type="button" class="btn" data-locked>Assign</button></div>'
      : '<div class="empty" style="padding-top:120px">Pick a message to read it.</div>';
    var unread = S.inbox.filter(function (m) { return !m.read; }).length;
    return '<div class="ph"><div><h1>Shared inbox</h1><p>sales@example.com · ' + unread + ' unread · read-only in the demo</p></div></div>' +
      '<section class="card inbox' + (sel ? " reading" : "") + '"><ul class="ilist">' + list + '</ul><div class="iread">' + read + "</div></section>";
  }

  function viewContacts() {
    var q = ui.q.trim().toLowerCase();
    var rows = S.deals.filter(function (d) { return !q || (d.contact.name + " " + d.co + " " + d.contact.email).toLowerCase().indexOf(q) > -1; })
      .sort(function (a, b) { return a.contact.name.localeCompare(b.contact.name); });
    return '<div class="ph"><div><h1>Contacts</h1><p>' + S.deals.length + " people across " + S.deals.length + " companies</p></div></div>" +
      '<section class="card"><div class="toolbar"><input class="inp" id="cq" type="search" placeholder="Search name, company or email" value="' + esc(ui.q) + '" aria-label="Search contacts" /></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Company</th><th class="hide-s">Email</th><th class="hide-s">Phone</th><th>Stage</th><th class="hide-s">Owner</th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (d) {
        return '<tr data-open="' + d.id + '" tabindex="0"><td><div class="who"><span class="av sm" style="--c:var(--chart-4)">' + initials(d.contact.name) + "</span><b>" + esc(d.contact.name) + "</b></div></td><td>" + esc(d.co) + '</td><td class="hide-s mute">' + esc(d.contact.email) + '</td><td class="hide-s mute tnum">' + esc(d.contact.phone) + "</td><td>" + badge(d.stage) + '</td><td class="hide-s">' + av(d.owner, true) + "</td></tr>";
      }).join("") : '<tr><td colspan="6" class="empty">No match.</td></tr>') + "</tbody></table></div></section>";
  }

  var VIEWS = { dashboard: ["Overview", viewDashboard], pipeline: ["Pipeline", viewPipeline], tasks: ["Tasks", viewTasks], inbox: ["Shared inbox", viewInbox], contacts: ["Contacts", viewContacts] };

  var view = document.getElementById("view");
  function render() {
    var v = VIEWS[ui.route] || VIEWS.dashboard;
    var y = window.scrollY, bw = document.getElementById("board-wrap"), bx = bw ? bw.scrollLeft : 0;
    var focusQ = document.activeElement && document.activeElement.id === "cq";
    view.innerHTML = v[1]();
    document.getElementById("topbar-t").textContent = v[0];
    document.title = v[0] + " · Vivian CRM demo";
    document.querySelectorAll(".nav-i[data-route]").forEach(function (a) { var on = a.getAttribute("data-route") === ui.route; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    var due = openTasksDue().length, unread = S.inbox.filter(function (m) { return !m.read; }).length;
    document.querySelector('[data-badge="tasks"]').textContent = due || "";
    document.querySelector('[data-badge="inbox"]').textContent = unread || "";
    var ch = document.getElementById("chart"); if (ch) drawChart(ch);
    var board = document.getElementById("board");
    if (board) { var nbw = document.getElementById("board-wrap"); nbw.scrollLeft = bx; Demo.drag(board, { item: "[data-drag]", zone: "[data-zone]", scroller: nbw, onDrop: moveDeal }); }
    if (focusQ) { var cq = document.getElementById("cq"); cq.focus(); cq.setSelectionRange(cq.value.length, cq.value.length); }
    window.scrollTo(0, y);
  }

  function moveDeal(id, stage) {
    var d = deal(id); if (!d || !STAGE[stage] || d.stage === stage) return;
    d.stage = stage; d.touched = Date.now();
    if (stage === "won") d.wonAt = Date.now(); else delete d.wonAt;
    d.tl.push({ t: Date.now(), text: "Moved to " + STAGE[stage].name, c: STAGE[stage].c });
    log("Jordan Sample moved to " + STAGE[stage].name + ":", id, STAGE[stage].c);
    Demo.toast(d.co + " → " + STAGE[stage].name);
    commit();
  }
  function toggleTask(id) {
    var t = S.tasks.filter(function (x) { return x.id === id; })[0]; if (!t) return;
    t.done = !t.done; ui.keep[id] = true;
    if (t.done) { log("Jordan Sample completed “" + t.title + "” for", t.deal, "var(--primary)"); var d = deal(t.deal); if (d) d.tl.push({ t: Date.now(), text: "Task done: " + t.title, c: "var(--primary)" }); }
    commit();
  }

  // ---------- drawer
  var sheet = document.getElementById("sheet"), scrim = document.getElementById("sheet-scrim"), lastFocus = null;
  function openDrawer(id) {
    if (!deal(id)) return;
    lastFocus = document.activeElement; ui.drawer = id;
    renderDrawer();
    sheet.hidden = false;
    requestAnimationFrame(function () { sheet.classList.add("on"); scrim.classList.add("on"); });
    var x = sheet.querySelector("[data-close]"); if (x) x.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!ui.drawer) return;
    ui.drawer = null; sheet.classList.remove("on"); scrim.classList.remove("on");
    setTimeout(function () { if (!ui.drawer) sheet.hidden = true; }, 260);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  function renderDrawer() {
    var d = deal(ui.drawer); if (!d) return;
    var keepScroll = sheet.scrollTop, draft = sheet.querySelector("textarea"), draftVal = draft ? draft.value : "";
    var tasks = S.tasks.filter(function (t) { return t.deal === d.id; });
    var tl = d.tl.concat(d.notes.map(function (n) { return { t: n.t, text: "Note added", c: "var(--chart-5)" }; })).sort(function (a, b) { return b.t - a.t; });
    sheet.innerHTML =
      '<div class="sh-h"><div><h2 id="sheet-t">' + esc(d.co) + '</h2><div class="sub"><span class="amt">' + money(d.value) + "</span>" + badge(d.stage) + "<span>" + esc(d.ind) + "</span></div></div>" +
      '<button type="button" class="icon-btn" data-close aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button></div>' +
      '<div class="sh-sec"><h3>Stage</h3><div class="stages" role="radiogroup" aria-label="Stage">' + STAGES.map(function (s) {
        return '<button type="button" role="radio" aria-checked="' + (d.stage === s.id) + '" class="' + (d.stage === s.id ? "on" : "") + '" style="--sc:' + s.c + '" data-stage="' + s.id + '">' + s.name + "</button>";
      }).join("") + "</div></div>" +
      '<div class="sh-sec"><h3>Contact</h3><div class="contact"><span class="av" style="--c:var(--chart-4)">' + initials(d.contact.name) + "</span><div><b>" + esc(d.contact.name) + "</b><span>" + esc(d.contact.title) + " · " + esc(d.co) + '</span><span><a href="mailto:' + esc(d.contact.email) + '">' + esc(d.contact.email) + "</a> · " + esc(d.contact.phone) + "</span></div></div></div>" +
      '<div class="sh-sec"><h3>Details</h3><div class="kv"><div><span>Owner</span><b>' + esc(TEAM[d.owner].name) + "</b></div><div><span>Source</span><b>" + esc(d.src) + "</b></div><div><span>Expected close</span><b>" + Demo.fmtDate(d.close, true) + "</b></div><div><span>Last activity</span><b>" + Demo.ago(d.touched) + "</b></div></div></div>" +
      '<div class="sh-sec"><h3>Tasks</h3>' + (tasks.length ? '<ul class="tasks">' + tasks.map(taskRow).join("") + "</ul>" : '<p class="mute" style="font-size:13px">No tasks on this deal.</p>') + "</div>" +
      '<div class="sh-sec"><h3>Notes</h3><form class="note-form" id="note-form"><textarea name="note" placeholder="Add a note for the team" maxlength="400" aria-label="New note"></textarea><button class="btn pri" type="submit">Add note</button></form>' +
      (d.notes.length ? '<ul class="notes">' + d.notes.slice().reverse().map(function (n) { return "<li>" + esc(n.text) + "<span>" + esc(TEAM[n.by].name) + " · " + Demo.ago(n.t) + "</span></li>"; }).join("") + "</ul>" : "") + "</div>" +
      '<div class="sh-sec"><h3>Timeline</h3><ul class="tl">' + tl.map(function (e) { return '<li style="--c:' + e.c + '">' + esc(e.text) + "<span>" + Demo.fmtDate(e.t) + " · " + Demo.ago(e.t) + "</span></li>"; }).join("") + "</ul></div>";
    sheet.scrollTop = keepScroll;
    var ta = sheet.querySelector("textarea"); if (ta && draftVal) ta.value = draftVal;
  }

  // ---------- events
  function go(route) { location.hash = "#/" + route; }
  function fromHash(e) {
    var r = (location.hash.match(/^#\/(\w+)/) || [])[1];
    ui.route = VIEWS[r] ? r : "dashboard";
    ui.keep = {};
    document.documentElement.classList.remove("nav-open");
    render();
    if (e) view.focus({ preventScroll: true }); // not on first load: inside the home-page lightbox the parent keeps focus
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", fromHash);

  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a, tr, [data-nav-close]"); if (!t) return;
    if (t.hasAttribute("data-nav-open")) { document.documentElement.classList.add("nav-open"); return; }
    if (t.hasAttribute("data-nav-close")) { document.documentElement.classList.remove("nav-open"); return; }
    if (t.hasAttribute("data-close")) { closeDrawer(); return; }
    if (t.hasAttribute("data-reset")) { S = store.reset(); ui.keep = {}; ui.msg = null; closeDrawer(); render(); Demo.toast("Demo reset to sample data"); return; }
    if (t.hasAttribute("data-task")) { toggleTask(t.getAttribute("data-task")); return; }
    if (t.hasAttribute("data-filter")) { ui.taskFilter = t.getAttribute("data-filter"); ui.keep = {}; render(); return; }
    if (t.hasAttribute("data-stage")) { moveDeal(ui.drawer, t.getAttribute("data-stage")); return; }
    if (t.hasAttribute("data-msg")) { var m = S.inbox.filter(function (x) { return x.id === t.getAttribute("data-msg"); })[0]; ui.msg = m.id; if (!m.read) { m.read = true; store.save(); } render(); return; }
    if (t.hasAttribute("data-msg-back")) { ui.msg = null; render(); return; }
    if (t.hasAttribute("data-open")) { openDrawer(t.getAttribute("data-open")); return; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (ui.drawer) closeDrawer(); else document.documentElement.classList.remove("nav-open"); }
    if (e.key === "Enter" && e.target.matches && e.target.matches("tr[data-open]")) openDrawer(e.target.getAttribute("data-open"));
  });
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("submit", function (e) {
    e.preventDefault();
    if (e.target.id === "note-form") {
      var v = e.target.note.value.trim(); if (!v) { e.target.note.focus(); return; }
      var d = deal(ui.drawer); d.notes.push({ t: Date.now(), text: v, by: "JS" }); d.touched = Date.now();
      e.target.note.value = "";
      log("Jordan Sample added a note to", d.id, "var(--chart-5)");
      commit(); Demo.toast("Note added");
    } else if (e.target.id === "add-task") {
      var title = e.target.title.value.trim(); if (!title) { e.target.title.focus(); return; }
      S.tasks.push({ id: "t" + Date.now(), title: title, deal: "", due: day(0), owner: "JS", done: false });
      commit();
      var inp = document.querySelector("#add-task input"); if (inp) inp.focus();
    }
  });
  document.addEventListener("input", function (e) { if (e.target.id === "cq") { ui.q = e.target.value; render(); } });
  var rt = 0;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { var ch = document.getElementById("chart"); if (ch) drawChart(ch); }, 120); });

  fromHash();
})();
