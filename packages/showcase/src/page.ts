/**
 * The guide's one page: a tour in chapters. Everything on it comes from
 * /api/catalog and the live endpoints, so the page and
 * `docs/showcase/coverage.md` say the same thing. Links are built from the
 * host the page was opened on, so the guide works through a forwarded port as
 * well as on localhost. The look follows the applications' meridian design.
 */
export function guidePage(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TypeSystem tour</title>
<style>
:root { color-scheme:dark; --bg:#0b1220; --bg2:#0e1729; --panel:#121c30; --panel2:#17233b; --line:#22304b; --ink:#e6edf7; --muted:#8b9ab4; --accent:#38bdf8; --accent-ink:#04121f; --violet:#a78bfa; --good:#34d399; --warn:#fbbf24; --bad:#f87171; --mono:"JetBrains Mono", SFMono-Regular, Consolas, monospace; }
* { box-sizing:border-box; }
html { scroll-behavior:smooth; scroll-padding-top:76px; }
body { margin:0; color:var(--ink); background:radial-gradient(1200px 700px at 0% -10%, var(--bg2), transparent 60%), var(--bg); font:15px/1.6 Inter, "Segoe UI", system-ui, -apple-system, sans-serif; -webkit-font-smoothing:antialiased; }
a { color:var(--accent); text-decoration:none; } a:hover { text-decoration:underline; }
p { margin:0 0 10px; }
code { font:12.5px var(--mono); background:var(--panel2); border:1px solid var(--line); padding:1px 6px; border-radius:6px; }
h1, h2, h3, h4 { margin:0; letter-spacing:-0.01em; }
.top { position:sticky; top:0; z-index:5; display:flex; align-items:center; gap:14px; padding:12px 32px; background:rgb(11 18 32 / 0.86); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
.mark { display:grid; place-items:center; width:30px; height:30px; border-radius:9px; background:linear-gradient(135deg, var(--accent), var(--violet)); color:var(--accent-ink); font-size:15px; }
.brand { font-weight:650; font-size:15px; }
.brand span { color:var(--muted); font-weight:450; margin-left:6px; }
.pill { margin-left:auto; display:inline-flex; align-items:center; gap:8px; padding:4px 12px; border-radius:999px; font-size:12.5px; font-weight:600; border:1px solid var(--line); color:var(--muted); }
.pill .pulse { width:8px; height:8px; border-radius:50%; background:var(--muted); }
.pill[data-state="good"] { color:var(--good); border-color:color-mix(in srgb, var(--good) 40%, transparent); } .pill[data-state="good"] .pulse { background:var(--good); box-shadow:0 0 0 4px color-mix(in srgb, var(--good) 20%, transparent); }
.pill[data-state="bad"] { color:var(--bad); border-color:color-mix(in srgb, var(--bad) 40%, transparent); } .pill[data-state="bad"] .pulse { background:var(--bad); }
.layout { display:grid; grid-template-columns:250px minmax(0, 1fr); gap:44px; max-width:1260px; margin:0 auto; padding:0 32px; }
nav.toc { position:sticky; top:72px; align-self:start; max-height:calc(100vh - 88px); overflow:auto; padding:26px 0 24px; font-size:13.5px; }
nav.toc h4 { font-size:11.5px; font-weight:650; color:var(--muted); letter-spacing:.08em; text-transform:uppercase; margin:18px 0 6px 10px; }
nav.toc a { display:flex; gap:10px; align-items:baseline; padding:5px 10px; border-radius:8px; color:var(--muted); }
nav.toc a:hover { color:var(--ink); background:var(--panel); text-decoration:none; }
nav.toc a.on { color:var(--ink); background:var(--panel2); box-shadow:inset 2px 0 0 var(--accent); }
nav.toc a b { font:600 11.5px var(--mono); color:var(--accent); min-width:18px; }
main { min-width:0; padding:30px 0 80px; }
.hero { padding:22px 0 8px; }
.eyebrow { font-size:12px; font-weight:650; letter-spacing:.08em; text-transform:uppercase; color:var(--accent); margin-bottom:8px; }
.hero h1 { font-size:34px; line-height:1.2; font-weight:700; max-width:760px; }
.lede { color:var(--muted); font-size:16px; max-width:780px; margin:14px 0 0; }
.how { display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; margin:24px 0 8px; }
.how div { background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:14px 16px; font-size:13.5px; color:var(--muted); }
.how strong { display:block; color:var(--ink); font-size:14px; margin-bottom:4px; }
.how .n { display:inline-grid; place-items:center; width:22px; height:22px; border-radius:50%; background:var(--panel2); color:var(--accent); font:600 12px var(--mono); margin-bottom:8px; }
h2.part { font-size:13px; font-weight:650; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin:44px 0 4px; }
.part-lede { color:var(--muted); margin:0 0 6px; max-width:780px; }
.grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:12px; margin:14px 0 6px; }
.card { background:linear-gradient(180deg, var(--panel), color-mix(in srgb, var(--panel) 92%, var(--bg))); border:1px solid var(--line); border-radius:12px; padding:14px 16px; }
.card .t { font-weight:600; display:flex; align-items:center; gap:8px; }
.card .t a { color:var(--ink); }
.dot { width:9px; height:9px; border-radius:50%; background:var(--line); display:inline-block; flex:none; }
.dot.up { background:var(--good); box-shadow:0 0 0 3px color-mix(in srgb, var(--good) 18%, transparent); } .dot.down { background:var(--bad); box-shadow:0 0 0 3px color-mix(in srgb, var(--bad) 20%, transparent); }
.small { font-size:13px; color:var(--muted); }
.note { font-size:13px; color:var(--muted); margin:10px 0 0; }
section.chapter { background:linear-gradient(180deg, var(--panel), color-mix(in srgb, var(--panel) 94%, var(--bg))); border:1px solid var(--line); border-radius:16px; padding:26px 28px; margin:18px 0; box-shadow:0 10px 30px rgb(0 0 0 / 0.25); }
.ch-head { display:flex; gap:16px; align-items:flex-start; margin-bottom:14px; }
.ch-num { flex:none; display:grid; place-items:center; width:44px; height:44px; border-radius:12px; background:color-mix(in srgb, var(--accent) 14%, transparent); border:1px solid color-mix(in srgb, var(--accent) 35%, transparent); color:var(--accent); font:650 15px var(--mono); }
.ops .ch-num { background:color-mix(in srgb, var(--violet) 14%, transparent); border-color:color-mix(in srgb, var(--violet) 35%, transparent); color:var(--violet); }
.ch-head h2 { font-size:22px; font-weight:650; }
.ask { color:var(--muted); margin:2px 0 0; }
.answer { max-width:820px; }
h3 { font-size:12px; font-weight:650; letter-spacing:.07em; text-transform:uppercase; color:var(--muted); margin:18px 0 10px; }
h4 { font-size:13px; font-weight:600; color:var(--muted); margin:12px 0 6px; }
ol.steps { list-style:none; margin:0; padding:0; display:grid; gap:12px; }
ol.steps li { display:grid; grid-template-columns:28px minmax(0, 1fr); gap:12px; }
ol.steps .num { display:grid; place-items:center; width:26px; height:26px; border-radius:50%; background:var(--panel2); border:1px solid var(--line); font:600 12px var(--mono); color:var(--ink); }
ol.steps p { margin:2px 0 6px; }
a.open { display:inline-flex; align-items:center; gap:10px; padding:7px 12px; border-radius:9px; background:color-mix(in srgb, var(--accent) 12%, transparent); border:1px solid color-mix(in srgb, var(--accent) 35%, transparent); color:var(--ink); font-size:13.5px; font-weight:550; }
a.open:hover { background:color-mix(in srgb, var(--accent) 22%, transparent); text-decoration:none; }
a.open .where { color:var(--accent); font-size:12px; font-weight:500; }
.cmd { position:relative; margin:6px 0; }
pre { background:#0a1120; border:1px solid var(--line); border-radius:9px; padding:9px 12px; margin:0; overflow:auto; font:12.5px/1.5 var(--mono); white-space:pre-wrap; word-break:break-word; color:#cfe3f7; }
.cmd pre { padding-right:70px; }
button, select { font:inherit; font-size:13.5px; border:1px solid var(--line); background:var(--panel2); color:var(--ink); border-radius:9px; padding:7px 13px; cursor:pointer; }
button:hover, select:hover { border-color:color-mix(in srgb, var(--accent) 50%, var(--line)); }
button.primary { background:var(--accent); color:var(--accent-ink); border-color:var(--accent); font-weight:600; }
button:disabled { opacity:.55; cursor:progress; }
button.copy { position:absolute; top:6px; right:6px; padding:2px 9px; font-size:11.5px; color:var(--muted); background:var(--panel); }
.live { margin-top:18px; border:1px solid color-mix(in srgb, var(--accent) 30%, var(--line)); background:color-mix(in srgb, var(--accent) 4%, var(--panel)); border-radius:12px; padding:4px 18px 16px; }
.live h3 { color:var(--accent); }
.limits { border-left:3px solid var(--warn); background:color-mix(in srgb, var(--warn) 7%, transparent); padding:8px 12px; border-radius:0 8px 8px 0; color:var(--muted); font-size:13px; margin-top:16px; }
.needs { display:inline-block; font-size:13px; color:var(--muted); background:var(--panel2); border:1px solid var(--line); border-radius:8px; padding:5px 10px; margin:2px 0 4px; }
.needs b { color:var(--ink); font-weight:600; }
details.more { margin-top:18px; border-top:1px solid var(--line); padding-top:12px; }
details.more summary { cursor:pointer; color:var(--muted); font-size:13.5px; font-weight:550; }
details.more summary:hover { color:var(--ink); }
.cols { display:grid; grid-template-columns:1fr 1fr; gap:22px; }
table { border-collapse:collapse; width:100%; font-size:13.5px; margin-top:10px; }
th { text-align:left; font-size:11.5px; font-weight:650; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); padding:8px; border-bottom:1px solid var(--line); }
td { text-align:left; padding:8px; border-bottom:1px solid color-mix(in srgb, var(--line) 70%, transparent); vertical-align:top; }
.ok { color:var(--good); font-weight:600; } .no { color:var(--bad); font-weight:600; }
.tag { display:inline-block; font-size:11.5px; padding:1px 8px; border-radius:999px; border:1px solid var(--line); margin-left:6px; }
.tag.sim { color:var(--warn); border-color:var(--warn); } .tag.real { color:var(--bad); border-color:var(--bad); }
.stages { display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; margin-top:14px; }
.stages .card b { color:var(--accent); font-family:var(--mono); margin-right:8px; }
.stages .card p { color:var(--muted); font-size:13.5px; margin:6px 0 8px; }
footer { color:var(--muted); font-size:13px; margin-top:40px; border-top:1px solid var(--line); padding-top:16px; }
@media (max-width: 1000px) { .layout { grid-template-columns:1fr; padding:0 18px; } nav.toc { display:none; } .how, .stages, .cols { grid-template-columns:1fr; } .top { padding:12px 18px; } }
</style>
</head>
<body>
<header class="top">
  <span class="mark" aria-hidden="true">◆</span>
  <span class="brand">TypeSystem<span>a guided tour</span></span>
  <span class="pill" id="running" role="status"><span class="pulse"></span><span>Checking</span></span>
</header>
<div class="layout">
<nav class="toc" id="toc" aria-label="Chapters"></nav>
<main>
  <section class="hero" id="start">
    <div class="eyebrow">Developer showcase</div>
    <h1>One governed runtime over systems it did not write</h1>
    <p class="lede">Everything here is running on this machine: four independent services, the runtime demo, Studio over two domains, and two applications compiled from <code>app.json</code>. Follow the chapters in order, or jump to the question you have. The identities are demonstration tokens and the classification scheme is a demonstration one; nothing here is an accredited security configuration.</p>
    <div class="how">
      <div><span class="n">1</span><strong>Follow the steps</strong>Each chapter is a short walk. An Open button starts the surface in a new tab, already signed in as the person the step is about.</div>
      <div><span class="n">2</span><strong>Switch person</strong>In any application, the buttons at the top right sign in as someone else. Reload the same page and watch what disappears, and read why.</div>
      <div><span class="n">3</span><strong>Leave the browser</strong>Every chapter gives the same answer from a terminal and over MCP. Operating chapters give the exact commands.</div>
    </div>
    <h2 class="part">Running now</h2>
    <div id="surfaces" class="grid"></div>
  </section>
  <h2 class="part" id="see">Part one: see it running</h2>
  <p class="part-lede">Ten questions an engineer asks of a system they did not build, each answered on a live surface.</p>
  <div id="questions"></div>
  <h2 class="part" id="operate">Part two: operate it</h2>
  <p class="part-lede">These have no page to show them on, so each is a short runbook. Run the commands from the repository root after <code>npm install &amp;&amp; npm run build</code>; each was run as written.</p>
  <div id="operations"></div>
  <h2 class="part" id="challenge">The challenge, stage by stage</h2>
  <p class="part-lede">Claude Code built Recall Response against a fourth system and 16 hidden checks it never saw. The transcripts are in the repository.</p>
  <div class="stages" id="stages"></div>
  <footer>Reset everything, in chapter 8, restarts every service and application with its first data. The guide listens on loopback only. Source: <code>packages/showcase</code>; coverage matrix: <code>docs/showcase/coverage.md</code>.</footer>
</main>
</div>
<script>
const host = location.hostname;
const at = (port, path) => location.protocol + "//" + host + ":" + port + (path || "/");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
const j = async (url, init) => { const r = await fetch(url, init); return r.json(); };
const two = (n) => String(n).padStart(2, "0");
let catalog;

function open(l) {
  const s = catalog.surfaces[l.surface];
  return '<a class="open" target="_blank" rel="noopener" href="' + at(s.port, l.path) + '"><span>' + esc(l.label) + '</span><span class="where">' + esc(s.title) + ' ↗</span></a>';
}
const cmd = (c) => '<div class="cmd"><pre>' + esc(c) + '</pre><button class="copy" data-copy="' + esc(c) + '">Copy</button></div>';
const steps = (list) => '<ol class="steps">' + list.map((st, i) => '<li><span class="num">' + (i + 1) + '</span><div><p>' + esc(st.text) + '</p>' + (st.link ? open(st.link) : "") + (st.run || []).map(cmd).join("") + '</div></li>').join("") + '</ol>';
const head = (num, eyebrow, title, sub) => '<header class="ch-head"><span class="ch-num">' + num + '</span><div><div class="eyebrow">' + esc(eyebrow) + '</div><h2>' + esc(title) + '</h2>' + (sub ? '<p class="ask">' + esc(sub) + '</p>' : "") + '</div></header>';

async function render() {
  catalog = await j("/api/catalog");
  const s = catalog.surfaces;
  document.getElementById("surfaces").innerHTML = Object.entries(s).filter(([k]) => k !== "guide").map(([k, v]) =>
    '<div class="card"><div class="t"><span class="dot" id="dot-' + k + '"></span><a target="_blank" rel="noopener" href="' + at(v.port) + '">' + esc(v.title) + '</a><span class="small">:' + v.port + '</span></div><div class="small">' + esc(v.what) + '</div></div>').join("");
  document.getElementById("questions").innerHTML = catalog.questions.map((q, i) =>
    '<section class="chapter q" id="' + q.id + '">' + head(two(i + 1), "Chapter " + (i + 1), q.title, q.question) +
    '<p class="answer">' + esc(q.answer) + '</p><h3>Follow along</h3>' + steps(q.steps) +
    (q.live ? '<div class="live" id="live-' + q.live + '"></div>' : "") +
    (q.limits ? '<div class="limits">' + esc(q.limits) + '</div>' : "") +
    '<details class="more"><summary>Without a browser: the terminal, MCP and the source</summary><div class="cols"><div><h4>From a terminal</h4>' + q.cli.map(cmd).join("") + '</div><div><h4>Over MCP</h4>' +
    q.mcp.map((m) => '<div class="small">' + esc(m.server) + '</div><pre>' + esc(m.tools.join(", ")) + '</pre>').join("") + '<h4>Implemented in</h4>' + q.sources.map((p) => '<code>' + esc(p) + '</code>').join(" ") + '</div></div></details></section>').join("");
  const n = catalog.questions.length;
  document.getElementById("operations").innerHTML = catalog.operations.map((o, i) =>
    '<section class="chapter ops" id="' + o.id + '">' + head(two(n + i + 1), "Operate", o.title) + '<p class="answer">' + esc(o.summary) + '</p><div class="needs"><b>Needs</b> ' + esc(o.needs) + '</div><h3>Run it</h3>' + steps(o.steps) +
    (o.limits ? '<div class="limits">' + esc(o.limits) + '</div>' : "") + '<p class="note">Implemented in ' + o.sources.map((p) => '<code>' + esc(p) + '</code>').join(" ") + '</p></section>').join("");
  document.getElementById("stages").innerHTML = catalog.stages.map((st) => '<div class="card"><div class="t"><b>' + st.id + '</b>' + esc(st.title) + '</div><p>' + esc(st.what) + '</p><code>' + esc(st.evidence.replace("docs/evidence/showcase-challenge/", "")) + '</code></div>').join("");
  const link = (id, num, title) => '<a href="#' + id + '" data-for="' + id + '"><b>' + num + '</b><span>' + esc(title) + '</span></a>';
  document.getElementById("toc").innerHTML = '<a href="#start" data-for="start"><b>·</b><span>Start here</span></a><h4>See it running</h4>' + catalog.questions.map((q, i) => link(q.id, two(i + 1), q.title)).join("") +
    '<h4>Operate it</h4>' + catalog.operations.map((o, i) => link(o.id, two(n + i + 1), o.title)).join("") + '<h4>Evidence</h4><a href="#challenge" data-for="challenge"><b>·</b><span>The challenge</span></a>';
  // The chapter being read is the one marked in the contents.
  const marks = new Map([...document.querySelectorAll("#toc a")].map((a) => [a.dataset.for, a]));
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { marks.forEach((a) => a.classList.remove("on")); marks.get(e.target.id)?.classList.add("on"); }
  }, { rootMargin: "-80px 0px -70% 0px" });
  marks.forEach((_, id) => spy.observe(document.getElementById(id)));
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button.copy");
    if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => { b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy"), 1400); }, () => { b.textContent = "Select it"; });
  });
  livePanels();
  refresh();
  setInterval(refresh, 5000);
}

async function refresh() {
  const st = await j("/api/status");
  for (const [k, up] of Object.entries(st.surfaces)) { const d = document.getElementById("dot-" + k); if (d) d.className = "dot " + (up ? "up" : "down"); }
  const all = [...Object.values(st.surfaces), ...Object.values(st.services)];
  const up = all.filter(Boolean).length;
  const pill = document.getElementById("running");
  pill.dataset.state = up === all.length ? "good" : "bad";
  pill.lastChild.textContent = up === all.length ? "All " + all.length + " running" : up + " of " + all.length + " running";
  const el = document.getElementById("svc-table");
  if (el) el.innerHTML = Object.entries(catalog.services).map(([k, v]) => {
    const up = st.services[k];
    return "<tr><td><span class='dot " + (up ? "up" : "down") + "'></span> " + esc(v.system) + "</td><td class='small'>" + esc(v.auth) + "</td><td class='small'>:" + v.port + "</td><td><button data-svc='" + k + "' data-down='" + (up ? "true" : "false") + "'>" + (up ? "Stop (outage)" : "Start") + "</button></td></tr>";
  }).join("");
  el && el.querySelectorAll("button[data-svc]").forEach((b) => b.onclick = async () => { b.disabled = true; await j("/api/outage", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ service: b.dataset.svc, down: b.dataset.down === "true" }) }); refresh(); });
}

function livePanels() {
  const sys = document.getElementById("live-systems");
  if (sys) sys.innerHTML = "<h3>Right now</h3><p class='small'>Each is a separate process with its own data and its own sign-in. Stop one and every surface that reads it sees the outage.</p><table><thead><tr><th>System</th><th>Authentication</th><th>Port</th><th></th></tr></thead><tbody id='svc-table'></tbody></table>";
  const out = document.getElementById("live-outage");
  if (out) out.innerHTML = "<h3>Try it</h3><p class='small'>Stop the pharmacy inventory, then open the shipment from step 2: the tracker's and the sensor hub's values are there, and the lots panel says the service could not answer. Start it again and reload.</p><button id='inv-down'>Stop the pharmacy inventory</button> <button id='inv-up'>Start it again</button> <button id='reset'>Reset everything</button> <span class='small' id='out-msg'></span><table><thead><tr><th>Read</th><th>From</th><th>Status</th><th>Answer</th></tr></thead><tbody id='probe-table'></tbody></table>";
  const post = (url, body) => j(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) });
  const showProbe = async () => {
    const t = document.getElementById("probe-table");
    if (!t) return;
    const p = await j("/api/probe");
    t.innerHTML = p.reads.map((r) => "<tr><td>" + esc(r.what) + "</td><td class='small'>" + esc(r.system) + "</td><td><span class='code " + (r.status < 300 ? "ok" : "no") + "'>" + r.status + "</span></td><td class='small'>" + esc(r.result) + "</td></tr>").join("");
  };
  if (out) {
    showProbe();
    document.getElementById("inv-down").onclick = async () => { await post("/api/outage", { service: "pharmacy-inventory", down: true }); document.getElementById("out-msg").textContent = "The pharmacy inventory is down."; refresh(); showProbe(); };
    document.getElementById("inv-up").onclick = async () => { await post("/api/outage", { service: "pharmacy-inventory", down: false }); document.getElementById("out-msg").textContent = "The pharmacy inventory is back."; refresh(); showProbe(); };
    document.getElementById("reset").onclick = async (e) => { e.target.disabled = true; document.getElementById("out-msg").textContent = "Restarting…"; await post("/api/reset"); e.target.disabled = false; document.getElementById("out-msg").textContent = "Everything is back to its first state."; refresh(); showProbe(); };
  }
  const cmp = document.getElementById("live-compare");
  if (cmp) {
    cmp.innerHTML = "<h3>Compare identities</h3><select id='cmp-read'><option value='embargoed'>Recall RCL-26-0388 (embargoed)</option><option value='public'>Recall RCL-26-0412 (public)</option><option value='lot'>Lot L-7731 (unit cost)</option><option value='shipment'>Shipment SH-1046 (another carrier)</option></select> <button class='primary' id='cmp-go'>Read as everyone</button><div id='cmp-out'></div>";
    document.getElementById("cmp-go").onclick = async () => {
      const r = await j("/api/compare?read=" + document.getElementById("cmp-read").value);
      const all = [...new Set(r.rows.flatMap((x) => x.fields || []))].sort();
      document.getElementById("cmp-out").innerHTML = "<p class='small'>" + esc(r.read.why) + " Read through the application's own API with each caller's token.</p><table><thead><tr><th>Caller</th><th>Answer</th><th>Fields returned</th><th>Not returned</th></tr></thead><tbody>" +
        r.rows.map((x) => "<tr><td><b>" + esc(x.as) + "</b><div class='small'>" + esc(x.who) + "</div></td><td class='" + (x.status === 200 ? "ok" : "no") + "'>" + (x.status || "error") + "</td><td>" + (x.fields ? esc(x.fields.join(", ")) : "<span class='small'>" + esc(x.error || "") + "</span>") + "</td><td class='small'>" + (x.fields ? esc(all.filter((f) => !x.fields.includes(f)).join(", ")) : "everything") + "</td></tr>").join("") + "</tbody></table>";
    };
  }
  const wf = document.getElementById("live-workflow");
  if (wf) {
    wf.innerHTML = "<h3>Walk it through the API</h3><p class='small'>Runs the recall response for RCL-26-0412 as each person in turn. A notice can be answered once: press Reset everything, in chapter 8, to run it again.</p><button class='primary' id='wf-go'>Run the recall response</button><div id='wf-out'></div>";
    document.getElementById("wf-go").onclick = async (e) => {
      e.target.disabled = true;
      const r = await post("/api/workflow", {});
      e.target.disabled = false;
      document.getElementById("wf-out").innerHTML = "<table><thead><tr><th>Who</th><th>Did</th><th>Answer</th><th>Result</th></tr></thead><tbody>" + r.steps.map((x) => "<tr><td>" + esc(x.who) + "</td><td>" + esc(x.did) + "</td><td class='" + (x.status < 300 ? "ok" : "no") + "'>" + x.status + "</td><td class='small'>" + esc(x.result) + "</td></tr>").join("") + "</tbody></table>";
    };
  }
  const md = document.getElementById("live-models");
  if (md) {
    md.innerHTML = "<h3>Runtime models (not Claude Code)</h3><div id='md-out' class='small'>…</div>";
    j("/api/models").then((r) => {
      document.getElementById("md-out").innerHTML = "<p>Cold Chain Command's <code>stability</code> role, as configured now (<code>" + esc(r.active) + "</code>) and in the sample configurations. Switch with <code>TYPESYS_LLM_CONFIG=&lt;file&gt; npm run showcase</code>; check one with <code>npm run showcase -- models &lt;file&gt; --discover</code>. The simulated endpoint has answered " + r.simulatedRequests + " assessment request" + (r.simulatedRequests === 1 ? "" : "s") + " so far; start an assessment in Cold Chain Command and reload.</p><table><thead><tr><th>Configuration</th><th>Providers</th><th>Model</th></tr></thead><tbody>" +
        r.views.map((v) => "<tr><td><code>" + esc(v.file) + "</code>" + (v.active ? " <b>active</b>" : "") + (v.error ? "" : "<span class='tag " + (v.simulated ? "sim" : "real") + "'>" + (v.simulated ? "simulated" : "real provider") + "</span>") + "</td><td>" + (v.error ? esc(v.error) : v.providers.map((p) => esc(p.kind + (p.baseUrl ? " " + p.baseUrl : "") + ", " + p.environment + (p.credential ? ", key in " + p.credential.env + (p.credential.set ? " (set)" : " (not set)") : ""))).join("<br>")) + "</td><td>" + (v.models ? v.models.map((m) => esc(m.model)).join(", ") : "") + "</td></tr>").join("") + "</tbody></table>";
    });
  }
}
render();
</script>
</body>
</html>`;
}
