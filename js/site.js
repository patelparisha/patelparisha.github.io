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
    ["Skills per category", "SELECT category, COUNT(*) AS n FROM skills GROUP BY category ORDER BY n DESC;"],
    ["Show tables", "SELECT name FROM sqlite_master WHERE type = 'table';"]
  ];
  // The no-SQL builder: every choice makes a valid query.
  const SCHEMA = {
    projects: { cols: ["name, result", "name, skills", "name, topic", "name, course, team", "*"], filters: { skills: "token", course: "value", team: "num" }, order: ["name", "team DESC"] },
    skills: { cols: ["skill, category", "skill", "*"], filters: { category: "value" }, order: ["skill", "category"] },
    experience: { cols: ["company, role", "role, start, finish", "company, city", "*"], filters: { company: "value", city: "value" }, order: ["start DESC", "start", "company"] }
  };
  const box = $("#sqlBox"), out = $("#sqlOut"), msg = $("#sqlMsg"), tipEl = $("#sqlTip");
  const bT = $("#bTable"), bC = $("#bCols"), bW = $("#bWhere"), bV = $("#bVal"), bO = $("#bOrder");
  $("#sqlChips").insertAdjacentHTML("beforeend", QUERIES.map((q, i) => `<button class="chip" data-i="${i}">${esc(q[0])}</button>`).join(""));
  let db = null;
  const opts = (sel, list, labelFn) => { sel.innerHTML = list.map(v => `<option value="${esc(v)}">${esc(labelFn ? labelFn(v) : v)}</option>`).join(""); };
  const valuesFor = (table, col) => {
    if (!db) return [];
    const kind = SCHEMA[table].filters[col];
    const rows = (db.exec(`SELECT DISTINCT ${col} FROM ${table} ORDER BY ${col}`)[0] || { values: [] }).values.map(r => String(r[0]));
    if (kind === "token") return [...new Set(rows.flatMap(r => r.split(",").map(x => x.trim())))].sort((x, y) => x.localeCompare(y));
    return rows;
  };
  const fillTable = () => {
    const t = bT.value, S = SCHEMA[t];
    opts(bC, S.cols, v => v === "*" ? "* (everything)" : v);
    opts(bW, ["", ...Object.keys(S.filters)], v => v ? (S.filters[v] === "num" ? `${v} at least…` : S.filters[v] === "token" ? `${v} include…` : `${v} is…`) : "(no filter)");
    opts(bO, ["", ...S.order], v => v || "(any order)");
    fillVals();
  };
  const fillVals = () => {
    const t = bT.value, c = bW.value;
    bV.hidden = !c;
    if (c) opts(bV, valuesFor(t, c));
  };
  const build = () => {
    const t = bT.value, c = bW.value, kind = c && SCHEMA[t].filters[c], v = (bV.value || "").replace(/'/g, "''");
    let q = `SELECT ${bC.value} FROM ${t}`;
    if (c && v) q += kind === "num" ? ` WHERE ${c} >= ${+v}` : kind === "token" ? ` WHERE ${c} LIKE '%${v}%'` : ` WHERE ${c} = '${v}'`;
    if (bO.value) q += ` ORDER BY ${bO.value}`;
    box.value = q + ";"; run();
  };
  opts(bT, Object.keys(SCHEMA)); fillTable();
  bT.addEventListener("change", () => { fillTable(); build(); });
  bW.addEventListener("change", () => { fillVals(); build(); });
  [bC, bV, bO].forEach(x => x.addEventListener("change", build));

  // One-line, plain-English fix for whatever went wrong.
  const tipFor = (err, sql) => {
    const e = (err || "").toLowerCase(), tables = Object.keys(SCHEMA).join(", ");
    if (e.startsWith("readonly")) return "This database is read-only. Start your query with <b>SELECT</b>, or use the menus above.";
    if (e.startsWith("norows")) return "No matches. Try a broader filter, e.g. <b>LIKE '%Python%'</b>, or pick “(no filter)” above.";
    let m;
    if ((m = e.match(/no such table: (\w+)/))) return `There's no table called “${esc(m[1])}”. Use one of: <b>${tables}</b>.`;
    if ((m = e.match(/no such column: ([\w.]+)/))) {
      const t = (sql.match(/from\s+(\w+)/i) || [])[1], T = t && t.toLowerCase();
      let cols = null; try { if (T && SCHEMA[T]) { const st = db.prepare(`SELECT * FROM ${T} LIMIT 1`); cols = st.getColumnNames(); st.free(); } } catch (x) {}
      return `“${esc(m[1])}” isn't a column${T ? ` in ${esc(T)}` : ""}.${cols ? ` Try one of: <b>${cols.join(", ")}</b>.` : ""} Text values need single quotes: <b>'bi'</b>.`;
    }
    if (/unrecognized token: "'/.test(e)) return "A quote isn't closed. Text values need a quote on both sides: <b>'bi'</b>.";
    if (/incomplete input/.test(e)) return "The query stops early. Check for a missing closing quote <b>'</b> or bracket <b>)</b>.";
    if (/near "(\w+)": syntax error/.test(e)) {
      const w = e.match(/near "(\w+)"/)[1];
      if (/^(from|where|order|group|limit)$/.test(w)) return `Something is missing just before <b>${w.toUpperCase()}</b>. Check for a stray comma or a missing column name.`;
      return `SQL doesn't understand “${esc(w)}”. Check the spelling; the order is <b>SELECT … FROM … WHERE … ORDER BY …</b>.`;
    }
    if (/syntax error/.test(e)) return "Syntax error. Pattern: <b>SELECT columns FROM table WHERE column = 'value';</b>";
    if (/misuse of aggregate|group by/.test(e)) return "When you use COUNT(), add <b>GROUP BY</b> with the column you are counting by.";
    return "Something's off. Easiest fix: build the query with the menus above, then edit from there.";
  };
  const showTip = t => { tipEl.hidden = !t; tipEl.innerHTML = t ? "💡 " + t : ""; };
  const run = () => {
    if (!db) { msg.textContent = "Database still loading…"; return; }
    const sql = box.value.trim();
    if (!sql) { showTip("Type a query, or pick one from the menus above."); return; }
    if (/\b(drop|delete|update|insert|alter|create|attach|pragma|replace)\b/i.test(sql)) { out.innerHTML = ""; msg.textContent = "not allowed"; showTip(tipFor("readonly", sql)); return; }
    try {
      const res = db.exec(sql);
      if (!res.length || !res[0].values.length) { out.innerHTML = ""; msg.textContent = "0 rows"; showTip(tipFor("norows", sql)); return; }
      const { columns, values } = res[0];
      out.innerHTML = `<table><thead><tr>${columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${values.map(r => `<tr>${r.map(v => `<td>${esc(v ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      msg.textContent = `${values.length} row${values.length === 1 ? "" : "s"}`; showTip("");
    } catch (e) { out.innerHTML = `<p class="err">${esc(e.message)}</p>`; msg.textContent = "error"; showTip(tipFor(e.message, sql)); }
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
      msg.textContent = "Ready · Ctrl+Enter to run"; fillVals(); run();
    }).catch(() => { msg.textContent = "The SQL engine could not load."; });
  };
  if (document.readyState === "complete") boot(); else window.addEventListener("load", boot);

  /* ── Ask my portfolio: answers only from what's true ─ */
  const ASK = ["Is she hardworking?", "Is she a team player?", "What did she build with AI?", "Has she used Power BI?", "Why should we hire her?", "What does she do for fun?"];
  $("#askChips").innerHTML = ASK.map(q => `<button class="chip" type="button">${esc(q)}</button>`).join("");
  const stem = w => w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w;
  const toks = s => s.toLowerCase().replace(/[^a-z0-9/+ ]/g, " ").split(/\s+/).filter(Boolean).map(stem);
  const WEAK = new Set(["who", "about", "where", "fit", "best", "value", "offer", "bring", "think", "old", "expect", "live", "past", "years", "background", "experience", "work", "different", "nice", "story", "move", "grow"]);
  const answer = q => {
    const qt = toks(q), text = " " + qt.join(" ") + " ";
    let best = null, score = 0;
    window.PP.qa.forEach(item => {
      const s = item.k.reduce((t, k) => {
        const kt = toks(k);
        if (kt.length > 1) return t + (text.includes(" " + kt.join(" ") + " ") ? 3 : 0);
        const w = kt[0], hit = w.length >= 5 ? qt.some(x => x.startsWith(w)) : qt.includes(w);
        return t + (hit ? (WEAK.has(k) || w.length <= 2 ? 1 : 2) : 0);
      }, 0);
      if (s > score) { score = s; best = item; }
    });
    return score >= 1 ? best.a : null;
  };
  const linkify = s => esc(s).replace("pparisha456@gmail.com", '<a href="mailto:pparisha456@gmail.com">pparisha456@gmail.com</a>');
  const ask = q => {
    if (!q.trim()) return;
    const a = answer(q);
    const body = a ? linkify(a)
      : `Great question, and one Parisha would love to answer herself: <a href="mailto:pparisha456@gmail.com">pparisha456@gmail.com</a>.<span class="more-q">Meanwhile, ask me about her skills, projects, how she works with a team, or what she's looking for.</span>`;
    $("#askOut").insertAdjacentHTML("afterbegin", `<div class="a${a ? "" : " idk"}"><div class="q">${esc(q)}</div>${body}</div>`);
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
