// Parisha Patel — site v2 interactions. No framework; every fact comes from js/data.js or the page.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ── theme ─────────────────────────────────────────── */
  $("#themeBtn").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.theme = dark ? "dark" : "light"; } catch (e) {}
  });

  /* ── recruiter mode ────────────────────────────────── */
  const rBtn = $("#recruiterBtn"), rBox = $("#recruiter");
  const setRecruiter = on => {
    document.body.classList.toggle("recruiting", on);
    rBox.hidden = !on; rBtn.setAttribute("aria-pressed", on);
    if (on) rBox.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", on ? "#recruiter" : location.pathname);
  };
  rBtn.addEventListener("click", () => setRecruiter(rBtn.getAttribute("aria-pressed") !== "true"));
  $("#recruiterOff").addEventListener("click", () => setRecruiter(false));
  if (location.hash === "#recruiter") setRecruiter(true);

  /* ── bar helper ────────────────────────────────────── */
  const bars = (el, rows, note) => {
    el.innerHTML = rows.map(r => `<div class="bar"><span>${esc(r.label)}</span><div class="track"><div class="fill${r.bad ? " bad" : ""}" style="width:${r.pct}%"></div></div><b>${esc(r.text)}</b></div>`).join("") + (note ? `<p class="note">${esc(note)}</p>` : "");
  };

  /* ── RAG demo (real results from the BA840 evaluation) ─ */
  const rag = $('[data-demo="rag"]');
  if (rag) {
    const DATA = {
      llm: [{ label: "Correct answers", pct: 33.3, text: "33.3%" }, { label: "Hallucinations", pct: 66.7, text: "66.7%", bad: true }],
      rag: [{ label: "Correct answers", pct: 69.2, text: "69.2%" }, { label: "Hallucinations", pct: 30.8, text: "30.8%", bad: true }]
    };
    const out = $(".bars", rag);
    const show = m => { $$(".toggle button", rag).forEach(b => b.classList.toggle("on", b.dataset.mode === m)); bars(out, DATA[m], "Evaluated on normal, ambiguous and adversarial prompts."); };
    $$(".toggle button", rag).forEach(b => b.addEventListener("click", () => show(b.dataset.mode)));
    show("llm"); setTimeout(() => show("rag"), 900);
  }

  /* ── choice-overload demo (BA830 results) ──────────── */
  const ch = $('[data-demo="choice"]');
  if (ch) bars(ch, [
    { label: "Decision difficulty", pct: 2.05 / 7 * 100, text: "+2.05", bad: true },
    { label: "Indecision", pct: 30, text: "+30 pp", bad: true },
    { label: "Purchase intent", pct: 0, text: "no change" }
  ], "Effect of a 12-option menu (difficulty on a 7-point scale; p < 0.001).");

  /* ── journey ───────────────────────────────────────── */
  const STOPS = [
    { h: "Ahmedabad, India", d: "2021 – 2025", p: ["BBA (Honours) in Business Analytics, Ahmedabad University.", "Led SICAFA, an international arts festival: ~$120K budget, 60 volunteers, 15,000+ attendees.", "Internships at CultureX Entertainment and, remotely, the WageIndicator Foundation (Amsterdam)."] },
    { h: "Valladolid, Spain", d: "2024", p: ["Fully funded Erasmus+ exchange: International Semester in Commerce at the University of Valladolid.", "Where I learned to work and live in a fourth language: Spanish."] },
    { h: "Boston, USA", d: "2025 – today", p: ["MS in Business Analytics, Boston University Questrom (GPA 3.86).", "AI and Innovation Intern at Brightstar Lottery in Providence, RI.", "Oracle Analytics and Data Summit 2026 on a student sponsorship."] }
  ];
  const card = $("#stopCard");
  const pick = i => {
    $$(".stop").forEach((s, j) => s.classList.toggle("on", i === j));
    const s = STOPS[i];
    card.innerHTML = `<p class="kicker">${esc(s.d)}</p><h3>${esc(s.h)}</h3>${s.p.map(x => `<p>${esc(x)}</p>`).join("")}`;
  };
  $$(".stop").forEach(s => {
    const i = +s.dataset.stop;
    s.addEventListener("click", () => pick(i));
    s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(i); } });
  });
  pick(2);

  /* ── SQL console (sql.js, SQLite in the browser) ───── */
  const QUERIES = [
    ["Python projects", "SELECT name, result FROM projects WHERE skills LIKE '%Python%';"],
    ["BI tools", "SELECT skill FROM skills WHERE category = 'bi';"],
    ["Experience", "SELECT company, role, start, finish FROM experience ORDER BY start DESC;"],
    ["Team sizes", "SELECT name, team FROM projects ORDER BY team DESC;"],
    ["Count by category", "SELECT category, COUNT(*) AS n FROM skills GROUP BY category ORDER BY n DESC;"],
    ["Show tables", "SELECT name FROM sqlite_master WHERE type = 'table';"]
  ];
  const box = $("#sqlBox"), out = $("#sqlOut"), msg = $("#sqlMsg");
  $("#sqlChips").innerHTML = QUERIES.map((q, i) => `<button class="chip" data-i="${i}">${esc(q[0])}</button>`).join("");
  let db = null;
  const run = () => {
    if (!db) { msg.textContent = "Database still loading…"; return; }
    const sql = box.value.trim();
    if (/\b(drop|delete|update|insert|alter|create|attach|pragma)\b/i.test(sql)) { out.innerHTML = `<p class="err">Read-only here: try a SELECT.</p>`; return; }
    try {
      const res = db.exec(sql);
      if (!res.length) { out.innerHTML = `<p class="err">No rows.</p>`; msg.textContent = "0 rows"; return; }
      const { columns, values } = res[0];
      out.innerHTML = `<table><thead><tr>${columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${values.map(r => `<tr>${r.map(v => `<td>${esc(v ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      msg.textContent = `${values.length} row${values.length === 1 ? "" : "s"}`;
    } catch (e) { out.innerHTML = `<p class="err">${esc(e.message)}</p>`; msg.textContent = "error"; }
  };
  $("#sqlChips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { box.value = QUERIES[b.dataset.i][1]; run(); } });
  $("#sqlRun").addEventListener("click", run);
  box.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") run(); });
  const boot = () => {
    if (!window.initSqlJs) { msg.textContent = "The SQL engine could not load (offline?)."; return; }
    initSqlJs({ locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${f}` }).then(SQL => {
      db = new SQL.Database();
      db.run("CREATE TABLE projects (id INTEGER, name TEXT, topic TEXT, course TEXT, team INTEGER, skills TEXT, result TEXT);");
      db.run("CREATE TABLE skills (skill TEXT, category TEXT);");
      db.run("CREATE TABLE experience (company TEXT, role TEXT, city TEXT, start TEXT, finish TEXT);");
      const P = window.PP;
      P.projects.forEach(p => db.run("INSERT INTO projects VALUES (?,?,?,?,?,?,?)", [p.id, p.name, p.topic, p.course, p.team, p.skills, p.result]));
      P.skills.forEach(s => db.run("INSERT INTO skills VALUES (?,?)", s));
      P.experience.forEach(x => db.run("INSERT INTO experience VALUES (?,?,?,?,?)", [x.company, x.role, x.city, x.start, x.finish]));
      msg.textContent = "Ready · Ctrl+Enter to run"; run();
    }).catch(() => { msg.textContent = "The SQL engine could not load."; });
  };
  if (document.readyState === "complete") boot(); else window.addEventListener("load", boot);

  /* ── Ask my portfolio: facts only, abstains when unsure ─ */
  const ASK = ["Has she used Power BI?", "What did she build with AI?", "Is she good at SQL?", "When can she start?", "Does she know Kubernetes?"];
  $("#askChips").innerHTML = ASK.map(q => `<button class="chip" type="button">${esc(q)}</button>`).join("");
  const norm = s => " " + s.toLowerCase().replace(/[^a-z0-9/+ ]/g, " ").replace(/\s+/g, " ") + " ";
  const answer = q => {
    const n = norm(q);
    let best = null, score = 0;
    window.PP.qa.forEach(item => {
      const s = item.k.reduce((t, k) => t + (n.includes(" " + k + " ") || (k.length > 4 && n.includes(k)) ? k.length : 0), 0);
      if (s > score) { score = s; best = item; }
    });
    return score >= 2 ? best.a : null;
  };
  const ask = q => {
    if (!q.trim()) return;
    const a = answer(q);
    const html = `<div class="a${a ? "" : " idk"}"><div class="q">${esc(q)}</div>${a ? esc(a) : "I don't know that from Parisha's records, and I'd rather not guess. Ask her directly: <a href=\"mailto:pparisha456@gmail.com\">pparisha456@gmail.com</a>."}</div>`;
    $("#askOut").insertAdjacentHTML("afterbegin", html);
    const items = $$("#askOut .a"); if (items.length > 3) items.at(-1).remove();
  };
  $("#askForm").addEventListener("submit", e => { e.preventDefault(); ask($("#askBox").value); $("#askBox").value = ""; });
  $("#askChips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) ask(b.textContent); });

  /* ── rotating verb + mail form ─────────────────────── */
  const verbs = ["analyze", "build", "visualize", "automate", "measure", "launch"], v = $("#verb");
  let vi = 0;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
    v.style.opacity = 0; setTimeout(() => { vi = (vi + 1) % verbs.length; v.textContent = verbs[vi]; v.style.opacity = 1; }, 250);
  }, 2200);
  $("#mailForm").addEventListener("submit", e => {
    e.preventDefault();
    const sub = encodeURIComponent(`Hello from ${$("#mName").value}`), body = encodeURIComponent($("#mMsg").value);
    location.href = `mailto:pparisha456@gmail.com?subject=${sub}&body=${body}`;
  });
})();
