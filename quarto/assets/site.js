/* Study website behaviour / Comportamiento del sitio de estudio.
   - Page tools: "mark as studied", reading time, quick exam timer, show/hide solutions, print, open on GitHub.
   - Reading progress bar at the top + studied checkmarks in the left sidebar.
   - Task lists (- [ ]) become real checkboxes saved in the browser (the study plan, for example).
   - Home: editable AWS countdown + Blend360 countdown, December sprint daily mission and progress per area.
   - "My progress": dual-exam readiness meter, pages studied, mock exam log, mistake notebook, simulator attempts, backup.
   - Motion: interactive aurora/particle wave on the home hero, count-up numbers and scroll reveal.
   Everything is saved only in this browser (localStorage). / Todo se guarda solo en este navegador. */
(function () {
  "use strict";

  var LANG = (document.documentElement.lang || "es").slice(0, 2) === "en" ? "en" : "es";
  var meta = document.querySelector('meta[name="quarto:offset"]');
  var ROOT = meta ? meta.getAttribute("content") : "./";
  var REPO = "https://github.com/FRANK1808K/prep-semillero-26/blob/HEAD/";
  var MANIFEST = window.B360_MANIFEST || { es: [], en: [] };
  var DAY = 864e5;
  var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var T = {
    es: {
      mark: "Marcar como estudiada", done: "Estudiada", min: function (n) { return "~" + n + " min de lectura"; },
      show: function (n) { return "Mostrar soluciones (" + n + ")"; }, hide: "Ocultar soluciones",
      print: "Imprimir / PDF", github: "Ver en GitHub",
      timer: "Cronómetro", timerStop: "Detener", timerDone: "¡Tiempo!",
      presets: [
        [60, "1m · Opción múltiple"],
        [720, "12m · Consulta SQL"],
        [900, "15m · Problema Python"],
        [1500, "25m · Bloque Focus"],
        [1800, "30m · Razonamiento"]
      ],
      days: function (n) { return n === 1 ? "día" : "días"; }, today: "¡Es hoy!", past: "Presentado",
      aws: "Misión 1 · AWS AI Practitioner", blend: "Misión 2 · Blend360 All Star",
      editDate: "Cambiar fecha", saveDate: "Guardar",
      week: "Sprint activo", daily: "Rutina blindada hoy: razonamiento 20 min + inglés/Anki 25 min + bloque con cronómetro.",
      openPlan: "Abrir checklist completo día por día", openStrat: "Estrategia doble examen",
      of: " de ", pages: "páginas estudiadas", areaDone: "completado",
      empty: "Todavía no hay registros.", del: "Borrar", confirmReset: "¿Borrar TODO tu progreso guardado en este navegador? No se puede deshacer.",
      imported: "Progreso importado.", badFile: "Ese archivo no es una copia válida del progreso.",
      due: "Para repasar hoy", later: "Programados", mastered: "Dominado", again: "+3 días",
      top: "Tu causa de error más frecuente", noErrors: "Aún no anotas errores. Cada fallo de un simulacro es una entrada.",
      causes: { concept: "No sabía el concepto", english: "No entendí el inglés", time: "Me faltó tiempo", careless: "Descuido", trap: "Caí en una trampa" },
      advice: {
        concept: "Vuelve a la teoría del tema y rehaz los ejercicios fallados dentro de 2 días.",
        english: "Repasa las palabras clave en «Cómo leer preguntas» y agrega flashcards con las palabras que no sabías.",
        time: "Haz bloques cronometrados (12 min por SQL, 1 min por pregunta de opción múltiple) y salta las difíciles.",
        careless: "Antes de responder, subraya la palabra que cambia todo (NOT, EXCEPT, LEAST, MOST) y revisa tu respuesta una vez.",
        trap: "Anota la trampa como regla en el cuaderno y repásala con los cheatsheets de pares que se confunden."
      },
      sim: "Intentos en el simulador Blend360", simAif: "Intentos en el simulador AIF-C01", lab: "Laboratorio de código",
      noSim: "Sin intentos todavía (o los hiciste en otro navegador).", solved: "resueltos",
      modes: { abstract: "Razonamiento", tech: "Técnico (opción múltiple)", sql: "Reto SQL", full: "Evaluación completa" },
      readyAws: "Preparación AWS AIF-C01", readyBlend: "Preparación Blend360 All Star",
      readyStatus: function (p) { return p >= 82 ? "Listo para ganar" : p >= 55 ? "En buen ritmo" : "En construcción"; },
      bestMock: "Mejor simulacro", labSolved: "Ejercicios de código", openErrors: "Errores por repasar", noMocksYet: "Sin simulacro registrado"
    },
    en: {
      mark: "Mark as studied", done: "Studied", min: function (n) { return "~" + n + " min read"; },
      show: function (n) { return "Show solutions (" + n + ")"; }, hide: "Hide solutions",
      print: "Print / PDF", github: "View on GitHub",
      timer: "Timer", timerStop: "Reset", timerDone: "Time's up!",
      presets: [
        [60, "1m · Single MCQ"],
        [720, "12m · SQL query"],
        [900, "15m · Python problem"],
        [1500, "25m · Focus sprint"],
        [1800, "30m · Reasoning"]
      ],
      days: function (n) { return n === 1 ? "day" : "days"; }, today: "It's today!", past: "Completed",
      aws: "Mission 1 · AWS AI Practitioner", blend: "Mission 2 · Blend360 All Star",
      editDate: "Set date", saveDate: "Save",
      week: "Active sprint", daily: "Non-negotiable today: 20 min reasoning + 25 min English/Anki + timed core block.",
      openPlan: "Open full day-by-day checklist", openStrat: "Dual-exam strategy",
      of: " of ", pages: "pages studied", areaDone: "complete",
      empty: "No entries yet.", del: "Delete", confirmReset: "Delete ALL the progress saved in this browser? This cannot be undone.",
      imported: "Progress imported.", badFile: "That file is not a valid progress backup.",
      due: "To review today", later: "Scheduled", mastered: "Mastered", again: "+3 days",
      top: "Your most frequent cause of mistakes", noErrors: "No mistakes logged yet. Every mock exam miss is an entry.",
      causes: { concept: "Didn't know the concept", english: "Didn't understand the English", time: "Ran out of time", careless: "Careless", trap: "Fell for a trap" },
      advice: {
        concept: "Go back to the topic's theory and redo the missed exercises within 2 days.",
        english: "Review the key words in “How to read questions” and add flashcards with the words you didn't know.",
        time: "Do timed blocks (12 min per SQL problem, 1 min per multiple-choice question) and skip the hard ones.",
        careless: "Before answering, underline the word that changes everything (NOT, EXCEPT, LEAST, MOST) and check once.",
        trap: "Write the trap down as a rule in the notebook and review it with the confusable-pairs cheat sheet."
      },
      sim: "Blend360 simulator attempts", simAif: "AIF-C01 simulator attempts", lab: "Code lab",
      noSim: "No attempts yet (or you took them in another browser).", solved: "solved",
      modes: { abstract: "Reasoning", tech: "Technical (multiple choice)", sql: "SQL challenge", full: "Full assessment" },
      readyAws: "AWS AIF-C01 Readiness", readyBlend: "Blend360 All Star Readiness",
      readyStatus: function (p) { return p >= 82 ? "Ready to win" : p >= 55 ? "On track" : "Building base"; },
      bestMock: "Best mock score", labSolved: "Code lab solved", openErrors: "Mistakes to review", noMocksYet: "No mock logged yet"
    }
  }[LANG];

  // ---------------------------------------------------------------- storage / almacenamiento
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("b360:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("b360:" + k, JSON.stringify(v)); } catch (e) { /* no storage */ } },
    raw: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  };
  function isDone(key) { return !!store.get("done", {})[key]; }
  function setDone(key, on) {
    var d = store.get("done", {});
    if (on) d[key] = Date.now(); else delete d[key];
    store.set("done", d);
    syncSidebarDone();
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) { if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function ico(name) { return '<span class="b-ico b-ico-' + name + '" aria-hidden="true"></span>'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function parseDay(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function fmtDay(s) { return parseDay(s).toLocaleDateString(LANG === "en" ? "en-US" : "es-CO", { day: "numeric", month: "short" }); }
  function fmtClock(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  // ---------------------------------------------------------------- reading progress bar & sidebar checkmarks
  var hrefToKey = {};
  ["es", "en"].forEach(function (lg) {
    (MANIFEST[lg] || []).forEach(function (g) {
      g.items.forEach(function (it) { hrefToKey[it.href.replace(/^\.\//, "")] = it.key; });
    });
  });
  function syncSidebarDone() {
    var base = new URL(ROOT, location.href).href;
    document.querySelectorAll("#quarto-sidebar a.sidebar-link").forEach(function (a) {
      var abs = new URL(a.getAttribute("href") || "", location.href).href;
      if (abs.indexOf(base) !== 0) return;
      var rel = abs.slice(base.length).split("#")[0].split("?")[0];
      if (!rel || rel.slice(-1) === "/") rel += "index.html";
      var k = hrefToKey[rel];
      if (k) a.classList.toggle("is-studied", isDone(k));
    });
  }
  syncSidebarDone();

  if (document.querySelector(".page-tools") || document.querySelector("#TOC")) {
    var sbar = el("div", { class: "b-scroll-progress", "aria-hidden": "true" }, "<span></span>");
    document.body.appendChild(sbar);
    var sbarFill = sbar.firstChild, ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var p = h > 40 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
        sbarFill.style.width = p.toFixed(1) + "%";
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------------------------------------------------------------- page tools & quick exam timer
  var tools = document.querySelector(".page-tools");
  if (tools) {
    var key = tools.getAttribute("data-key");
    var doneBtn = el("button", { type: "button", class: "b-pill" });
    var paint = function () {
      var on = isDone(key);
      doneBtn.classList.toggle("is-done", on);
      doneBtn.setAttribute("aria-pressed", on);
      doneBtn.innerHTML = (on ? ico("done") + T.done : ico("todo") + T.mark);
    };
    doneBtn.addEventListener("click", function () { setDone(key, !isDone(key)); paint(); });
    paint();
    tools.appendChild(doneBtn);
    tools.appendChild(el("span", { class: "b-pill is-static" }, ico("clock") + T.min(tools.getAttribute("data-min"))));

    // Quick Exam Timer pill
    var timerWrap = el("div", { class: "b-timer-wrap" });
    var timerBtn = el("button", { type: "button", class: "b-pill b-timer-btn", "aria-expanded": "false" }, ico("timer") + T.timer);
    var timerMenu = el("div", { class: "b-timer-menu", hidden: "" });
    var tState = { left: 0, total: 0, iv: 0, running: false, label: "" };

    var beep = function () {
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        var c = new Ctx(), o = c.createOscillator(), g = c.createGain();
        o.type = "sine"; o.frequency.value = 880;
        g.gain.setValueAtTime(0.08, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.6);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.6);
      } catch (e) { /* audio optional */ }
    };
    var renderTimer = function () {
      if (!tState.total) {
        timerBtn.className = "b-pill b-timer-btn";
        timerBtn.innerHTML = ico("timer") + T.timer;
        return;
      }
      if (tState.left <= 0) {
        timerBtn.className = "b-pill b-timer-btn is-finished";
        timerBtn.innerHTML = ico("alert") + T.timerDone + ' <span class="b-timer-x" data-stop="1">×</span>';
        return;
      }
      timerBtn.className = "b-pill b-timer-btn " + (tState.running ? "is-running" : "is-paused");
      timerBtn.innerHTML = ico("timer") + '<span class="b-timer-digits">' + fmtClock(tState.left) + '</span> <span class="b-timer-x" title="' + T.timerStop + '" data-stop="1">×</span>';
    };
    var stopTimer = function () {
      clearInterval(tState.iv);
      tState = { left: 0, total: 0, iv: 0, running: false, label: "" };
      renderTimer();
    };
    var startPreset = function (secs, lbl) {
      clearInterval(tState.iv);
      tState = { left: secs, total: secs, iv: 0, running: true, label: lbl };
      timerMenu.hidden = true;
      timerBtn.setAttribute("aria-expanded", "false");
      renderTimer();
      tState.iv = setInterval(function () {
        if (!tState.running) return;
        tState.left--;
        if (tState.left <= 0) {
          tState.left = 0; tState.running = false; clearInterval(tState.iv); beep();
        }
        renderTimer();
      }, 1000);
    };
    T.presets.forEach(function (pr) {
      var b = el("button", { type: "button", class: "b-timer-opt" }, ico("timer") + esc(pr[1]));
      b.addEventListener("click", function () { startPreset(pr[0], pr[1]); });
      timerMenu.appendChild(b);
    });
    timerBtn.addEventListener("click", function (ev) {
      if (ev.target && ev.target.getAttribute("data-stop")) { ev.stopPropagation(); stopTimer(); return; }
      if (tState.total > 0 && tState.left > 0) {
        tState.running = !tState.running; renderTimer(); return;
      }
      if (tState.total > 0 && tState.left <= 0) { stopTimer(); return; }
      var open = timerMenu.hasAttribute("hidden");
      if (open) timerMenu.removeAttribute("hidden"); else timerMenu.setAttribute("hidden", "");
      timerBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (ev) {
      if (!timerWrap.contains(ev.target)) { timerMenu.setAttribute("hidden", ""); timerBtn.setAttribute("aria-expanded", "false"); }
    });
    timerWrap.appendChild(timerBtn);
    timerWrap.appendChild(timerMenu);
    tools.appendChild(timerWrap);

    var details = document.querySelectorAll("main details");
    if (details.length >= 2) {
      var solBtn = el("button", { type: "button", class: "b-pill" }, ico("eye") + T.show(details.length));
      solBtn.addEventListener("click", function () {
        var open = !Array.prototype.every.call(details, function (d) { return d.open; });
        details.forEach(function (d) { d.open = open; });
        solBtn.innerHTML = open ? ico("eyeoff") + T.hide : ico("eye") + T.show(details.length);
      });
      tools.appendChild(solBtn);
    }
    var printBtn = el("button", { type: "button", class: "b-pill" }, ico("print") + T.print);
    printBtn.addEventListener("click", function () { window.print(); });
    tools.appendChild(printBtn);
    tools.appendChild(el("a", { class: "b-pill", href: REPO + tools.getAttribute("data-src"), target: "_blank", rel: "noopener" }, ico("github") + T.github));
  }

  // ---------------------------------------------------------------- task lists / listas de tareas
  var pageKey = tools ? tools.getAttribute("data-key") : location.pathname;
  var boxes = document.querySelectorAll('main li input[type="checkbox"]');
  if (boxes.length) {
    var saved = store.get("tasks:" + pageKey, []);
    boxes.forEach(function (box, i) {
      box.disabled = false;
      box.checked = saved.indexOf(i) >= 0;
      box.addEventListener("change", function () {
        var now = [];
        boxes.forEach(function (b, j) { if (b.checked) now.push(j); });
        store.set("tasks:" + pageKey, now);
      });
    });
  }

  // ---------------------------------------------------------------- dates & sprint plan / fechas y sprint
  function getAwsDate() {
    var v = store.get("awsDate", "2026-12-12");
    return (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && v >= "2026-12-03" && v <= "2026-12-18") ? v : "2026-12-12";
  }
  var EXAMS = { aws: getAwsDate(), blend: "2026-12-17" };
  function daysTo(s) { return Math.round((parseDay(s) - today()) / DAY); }

  function renderCountdowns() {
    EXAMS.aws = getAwsDate();
    document.querySelectorAll("[data-countdown]").forEach(function (box) {
      var which = box.getAttribute("data-countdown");
      var n = daysTo(EXAMS[which]);
      box.classList.toggle("past", n < 0);
      var editHtml = which === "aws"
        ? ' <button type="button" class="b-count-edit" data-edit-aws="1">' + ico("calendar") + esc(T.editDate) + "</button>" +
          '<div class="b-count-picker" hidden><input type="date" min="2026-12-03" max="2026-12-17" value="' + EXAMS.aws + '">' +
          '<button type="button" class="b-count-save">' + esc(T.saveDate) + "</button></div>"
        : "";
      box.innerHTML = '<div class="b-count-head"><div class="b-count-num">' + (n > 0 ? n + " " + T.days(n) : n === 0 ? T.today : T.past) + "</div>" +
        (which === "aws" ? '<span class="b-count-tag">AIF-C01</span>' : '<span class="b-count-tag cyan">ALL STAR</span>') + "</div>" +
        '<div class="b-count-label">' + T[which] + " · <strong>" + fmtDay(EXAMS[which]) + "</strong>" + editHtml + "</div>";
      if (n > 1) countUp(box.querySelector(".b-count-num"), n, function (v) { return v + " " + T.days(v); });
      if (which === "aws") {
        var editBtn = box.querySelector("[data-edit-aws]"), picker = box.querySelector(".b-count-picker");
        var input = picker.querySelector("input"), saveBtn = picker.querySelector(".b-count-save");
        editBtn.addEventListener("click", function () {
          if (picker.hasAttribute("hidden")) picker.removeAttribute("hidden"); else picker.setAttribute("hidden", "");
        });
        saveBtn.addEventListener("click", function () {
          if (input.value && /^\d{4}-\d{2}-\d{2}$/.test(input.value)) {
            store.set("awsDate", input.value);
            renderCountdowns();
            renderTodayMission();
          }
        });
      }
    });
  }
  renderCountdowns();

  // Final December 2026 Dual-Exam Sprint (guides/plan-de-estudio.md)
  var PLAN = [
    ["2026-12-03", "2026-12-04", 1, {
      es: "Sprint A (Días 1–2): Novedades v1.1 + Bedrock a fondo (D3 Parte I)",
      en: "Sprint A (Days 1–2): v1.1 Updates + Deep Amazon Bedrock (D3 Part I)"
    }, [
      ["aws-ai-practitioner/domains/00-exam-guide-v1.1-changes.html", "AWS AIF-C01: estudia completas las Novedades v1.1 (MCP, AgentCore, Strands, Kiro, Transform, tokens)", "AWS AIF-C01: master all v1.1 updates (MCP, AgentCore, Strands, Kiro, Transform, token pricing)"],
      ["aws-ai-practitioner/domains/03-applications-foundation-models/index.html", "AWS D3 (28 %): Knowledge Bases (RAG), Agents, Guardrails, Prompt Management y Distillation", "AWS D3 (28 %): Knowledge Bases (RAG), Agents, Guardrails, Prompt Management & Distillation"],
      ["02-sql/ejercicios.html", "Blend360 (con reloj 12m): 2 consultas SQL de funciones de ventana + trampas de Python", "Blend360 (12m timer): 2 window-function SQL queries + Python classic traps"]
    ]],
    ["2026-12-05", "2026-12-06", 1, {
      es: "Sprint A (Días 3–4): D3 Parte II + Dominio 1 (20 %) + Simulacro Técnico Blend360",
      en: "Sprint A (Days 3–4): D3 Part II + Domain 1 (20 %) + Blend360 Technical Mock"
    }, [
      ["aws-ai-practitioner/domains/01-fundamentals-ai-ml/index.html", "AWS + Blend (2×1): Dominio 1 completo, ML clásico vs. FM regulado y matriz FP/FN (Precision vs. Recall)", "AWS + Blend (2-for-1): Full Domain 1, traditional ML vs. regulated FMs & Precision vs. Recall"],
      ["aws-ai-practitioner/cheatsheets/confusable-pairs.html", "AWS D3 Parte II: Bedrock vs. JumpStart vs. Servicios IA + Pares que se confunden", "AWS D3 Part II: Bedrock vs. JumpStart vs. Managed AI Services + Confusable pairs"],
      ["simulacros/simulacro-tecnico-01.html", "Blend360 (90 min reales): presenta el Simulacro Técnico #1 en inglés y registra tu puntaje", "Blend360 (strict 90 min): take Technical Mock #1 in English and log your score"],
      ["08-estadistica-y-ml/index.html", "Refuerzo compartido: pruebas A/B, p-valor y sobreajuste en Estadística y ML", "Shared reinforcement: A/B testing, p-value, and overfitting in Statistics & ML"]
    ]],
    ["2026-12-07", "2026-12-08", 1, {
      es: "Sprint A (Días 5–6): Seguridad y Costos (D5) + IA Responsable (D4) + 40 Escenarios",
      en: "Sprint A (Days 5–6): Security & Pricing (D5) + Responsible AI (D4) + 40 Scenarios"
    }, [
      ["aws-ai-practitioner/domains/05-security-compliance-governance/index.html", "AWS D5 (14 %): PrivateLink, IAM, Macie, CloudTrail vs. Invocation Logging, Batch (-50 %) vs. Provisioned", "AWS D5 (14 %): PrivateLink, IAM, Macie, CloudTrail vs. Invocation Logging, Batch (-50 %) vs. Provisioned"],
      ["aws-ai-practitioner/domains/04-responsible-ai/index.html", "AWS D4 (14 %): Clarify (sesgo/SHAP) vs. Model Monitor (drift) vs. Guardrails vs. Model Cards", "AWS D4 (14 %): Clarify (bias/SHAP) vs. Model Monitor (drift) vs. Guardrails vs. Model Cards"],
      ["aws-ai-practitioner/cheatsheets/exam-decision-matrix.html", "Prueba de fuego AWS: resuelve sin mirar los 40 casos de la Matriz de Decisión", "AWS acid test: solve all 40 cases in the Exam Decision Matrix without peeking"],
      ["06-aws/index.html", "Blend360: repaso de nube AWS + 2 consultas SQL difíciles (LEFT JOIN / HAVING / LAG)", "Blend360: AWS cloud review + 2 hard SQL queries (LEFT JOIN / HAVING / LAG)"]
    ]],
    ["2026-12-09", "2026-12-11", 1, {
      es: "Sprint A (Días 7–9): Simulacros AIF-C01 #01 y #02 (meta ≥ 85 %) + Cierre 48 h",
      en: "Sprint A (Days 7–9): AIF-C01 Mock Exams 01 & 02 (goal ≥ 85 %) + Final 48h Review"
    }, [
      ["simulador-aif/index.html", "Simulador AIF-C01 (90 min): presenta Simulacro 01 y Simulacro 02 + modo refuerzo en dominios débiles", "AIF-C01 Simulator (90 min): complete Mock 01 & Mock 02 + weak-domain drill mode"],
      ["aws-ai-practitioner/guides/retake-plan.html", "Verifica los 5 criterios de listo en el Plan de Reintento y repasa las 10 trampas de escenario", "Verify all 5 readiness checks in the Retake Plan and review the 10 scenario traps"],
      ["aws-ai-practitioner/cheatsheets/final-review-48h.html", "Día previo al examen AWS: Repaso final de 48 h + Glosario ES–EN (cero temas nuevos)", "Day before AWS exam: Final 48h review + ES–EN Glossary (nothing new)"]
    ]],
    ["2026-12-12", "2026-12-12", 2, {
      es: "Misión 1 · Día de examen AWS Certified AI Practitioner (AIF-C01)",
      en: "Mission 1 · AWS Certified AI Practitioner (AIF-C01) Exam Day"
    }, [
      ["aws-ai-practitioner/guides/exam-playbook.html", "Lee la última frase primero, vigila calificadores (MOST cost-effective, LEAST overhead) y marca dudosas", "Read the last sentence first, watch qualifiers (MOST cost-effective, LEAST overhead), flag doubts"],
      ["aws-ai-practitioner/cheatsheets/confusable-pairs.html", "Repaso ligero de 10 min de pares confundibles y descansa la tarde tras aprobar", "Light 10-minute glance at confusable pairs, then rest after passing!"]
    ]],
    ["2026-12-13", "2026-12-13", 3, {
      es: "Plan de choque · Día 1 (dom 13): SQL desde cero + razonamiento",
      en: "Crash plan · Day 1 (Sun 13): SQL from scratch + reasoning"
    }, [
      ["01-razonamiento-abstracto/index.html", "Razonamiento: aprende FORMA-CPR (partes 2–4) y haz 10 figuras en Práctica por tema", "Reasoning: learn FORMA-CPR (parts 2–4) and do 10 figures in Practice by topic"],
      ["simulador/index.html", "Laboratorio SQL: ejercicios 1–16 (filtros, GROUP BY, HAVING, JOIN) + simulacro de razonamiento de 30 min", "SQL lab: exercises 1–16 (filters, GROUP BY, HAVING, JOIN) + 30-minute reasoning mock"],
      ["cheatsheets/sql.html", "Cheatsheet SQL: orden FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", "SQL cheat sheet: order FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY"],
      ["english/como-leer-preguntas.html", "Inglés: NOT, EXCEPT, LEAST, at least, each/per, both… and (partes 1 y 2)", "English: NOT, EXCEPT, LEAST, at least, each/per, both… and (parts 1 and 2)"]
    ]],
    ["2026-12-14", "2026-12-14", 3, {
      es: "Plan de choque · Día 2 (lun 14): funciones de ventana + Python + algoritmos",
      en: "Crash plan · Day 2 (Mon 14): window functions + Python + algorithms"
    }, [
      ["simulador/index.html", "Laboratorio SQL 25–35 (ROW_NUMBER, RANK, LAG, top N por grupo) + 14 ejercicios del laboratorio Python", "SQL lab 25–35 (ROW_NUMBER, RANK, LAG, top N per group) + 14 Python lab exercises"],
      ["cheatsheets/python.html", "Python: cheatsheet + README partes 3, 7 y 10 (diccionarios, herramientas, mutabilidad)", "Python: cheat sheet + README parts 3, 7 and 10 (dictionaries, tools, mutability)"],
      ["cheatsheets/algoritmos.html", "Algoritmos: Big O, estructuras y trazado de pseudocódigo", "Algorithms: Big O, data structures and tracing pseudocode"]
    ]],
    ["2026-12-15", "2026-12-15", 4, {
      es: "Plan de choque · Día 3 (mar 15): teoría rápida + ensayo general + dormir 8 h",
      en: "Crash plan · Day 3 (Tue 15): quick theory + dress rehearsal + 8 hours of sleep"
    }, [
      ["cheatsheets/aws-y-bases-de-datos.html", "AWS y bases de datos: tabla necesidad → servicio, 3NF, ACID, OLTP vs. OLAP + 30 preguntas AWS", "AWS and databases: need → service table, 3NF, ACID, OLTP vs. OLAP + 30 AWS questions"],
      ["simulador/index.html", "Ensayo general: Evaluación completa (30 + 50 + 40 min) y revisión de errores", "Dress rehearsal: Full assessment (30 + 50 + 40 min) and mistake review"],
      ["guides/plan-de-choque.html", "Logística (hora, plataforma, cámara, documento), chuleta final y a dormir antes de las 10 p. m.", "Logistics (time, platform, camera, ID), final cheat sheet and bed before 10 p.m."]
    ]],
    ["2026-12-16", "2026-12-16", 4, {
      es: "Hoy: guía express de las 6 pruebas (SQLite, arreglos, algoritmos, AWS, problemas y razonamiento)",
      en: "Today: express guide to the 6 tests (SQLite, arrays, algorithms, AWS, problem solving and reasoning)"
    }, [
      ["guides/examen-manana.html", "Sigue el horario de la guía express: formulario, \"Practica primero\", SQLite y arreglos primero", "Follow the express guide's schedule: form, \"Practica primero\", SQLite and arrays first"],
      ["simulador/index.html", "Laboratorio SQL (editor libre: INSERT, UPDATE, DELETE) y laboratorio Python (arreglos)", "SQL lab (free editor: INSERT, UPDATE, DELETE) and Python lab (arrays)"]
    ]],
    ["2026-12-17", "2026-12-17", 5, {
      es: "¡Hoy presentas las pruebas de Blend360! A coronar",
      en: "Today you take the Blend360 tests! Go win it"
    }, [
      ["guides/examen-manana.html", "Repasa las chuletas (20 min), no salgas de la pestaña, responde siempre y, al terminar, contesta el correo", "Review the cheat sheets (20 min), do not leave the tab, always answer, and reply to the email when you are done"]
    ]]
  ];

  function localHref(it) {
    if (LANG !== "en") return it[0];
    if (it[3]) return it[3];
    return /^(simulador|simulador-aif|aws-ai-practitioner)\//.test(it[0]) ? it[0] : it[0].replace(/\.html(#.*)?$/, ".en.html$1");
  }

  function renderTodayMission() {
    var plan = document.getElementById("b-today");
    if (!plan) return;
    var t0 = today(), isoToday = iso(t0), week = null;
    if (isoToday === EXAMS.aws) {
      week = PLAN[4];
    } else {
      PLAN.forEach(function (w) { if (t0 >= parseDay(w[0]) && t0 <= parseDay(w[1])) week = w; });
      if (!week && t0 < parseDay(PLAN[0][0])) week = PLAN[0];
    }
    var phase = week ? week[2] : 6;
    document.querySelectorAll("[data-phase]").forEach(function (p) { p.classList.toggle("now", +p.getAttribute("data-phase") === phase); });
    if (week) {
      var planBase = week[2] >= 4 ? "guides/examen-manana" : week[2] >= 3 ? "guides/plan-de-choque" : "guides/plan-de-estudio";
      var planHref = planBase + (LANG === "en" ? ".en.html" : ".html");
      var stratHref = LANG === "en" ? "guides/estrategia-doble-examen.en.html" : "guides/estrategia-doble-examen.html";
      plan.innerHTML = '<div class="b-today-top"><span class="b-phase">' + T.week + " · " +
        (isoToday === EXAMS.aws ? fmtDay(EXAMS.aws) : fmtDay(week[0]) + (week[1] !== week[0] ? " – " + fmtDay(week[1]) : "")) +
        '</span><div class="b-today-links"><a class="b-pill" href="' + ROOT + planHref + '">' + ico("calendar") + esc(T.openPlan) +
        '</a><a class="b-pill" href="' + ROOT + stratHref + '">' + ico("compass") + esc(T.openStrat) + "</a></div></div>" +
        "<h3>" + esc(week[3][LANG]) + "</h3><ul>" + week[4].map(function (it) {
          return '<li><a href="' + ROOT + localHref(it) + '">' + esc(LANG === "en" ? it[2] : it[1]) + "</a></li>";
        }).join("") + '</ul><p class="b-today-foot">' + ico("timer") + "<span>" + esc(T.daily) + "</span></p>";
    } else {
      plan.innerHTML = "<h3>" + (LANG === "en" ? "Sprint completed. Congratulations!" : "Sprint completado. ¡Felicitaciones!") + "</h3>";
    }
  }
  renderTodayMission();

  // ---------------------------------------------------------------- progress & readiness / progreso y preparación
  function stats(groups) {
    var seen = {}, all = 0, done = 0, areas = {};
    groups.forEach(function (g) {
      var a = areas[g.area] || (areas[g.area] = { title: g.areaTitle, all: 0, done: 0 });
      g.items.forEach(function (it) {
        a.all++; if (isDone(it.key)) a.done++;
        if (seen[it.key]) return;
        seen[it.key] = 1; all++; if (isDone(it.key)) done++;
      });
    });
    return { all: all, done: done, areas: areas };
  }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function bar(p, cls) { return '<div class="b-bar' + (p >= 100 ? " ok" : "") + (cls ? " " + cls : "") + '"><span style="width:' + p + '%"></span></div>'; }

  var homeProgress = document.getElementById("b-home-progress");
  if (homeProgress) {
    var s = stats(MANIFEST[LANG]);
    homeProgress.innerHTML = Object.keys(s.areas).map(function (k) {
      var a = s.areas[k], p = pct(a.done, a.all);
      return '<div class="b-card"><div class="b-card-meta" style="margin:0">' + (p >= 100 ? T.areaDone : p + "%") + '</div><div class="b-card-title">' + esc(a.title) + "</div>" + bar(p) +
        '<div class="b-card-meta">' + a.done + T.of + a.all + " · " + p + "%</div></div>";
    }).join("");
  }

  function renderReadiness() {
    var rBox = document.getElementById("b-readiness");
    if (!rBox) return;
    var esStats = stats(MANIFEST.es || []);
    var aifArea = esStats.areas.aif || { done: 0, all: 26 };
    var blendDone = 0, blendAll = 0;
    ["estudiar", "evaluar", "repasar"].forEach(function (k) {
      if (esStats.areas[k]) { blendDone += esStats.areas[k].done; blendAll += esStats.areas[k].all; }
    });
    var scores = store.get("scores", []);
    var aifSimHist = store.raw("aifc01-sim-history", []);
    var bestAif = 0;
    scores.forEach(function (r) { if (r.type.indexOf("aif") === 0) bestAif = Math.max(bestAif, pct(r.score, r.total)); });
    aifSimHist.forEach(function (h) { if (typeof h.pct === "number") bestAif = Math.max(bestAif, Math.round(h.pct)); });

    var bestBlend = 0;
    scores.forEach(function (r) { if (r.type.indexOf("aif") !== 0) bestBlend = Math.max(bestBlend, pct(r.score, r.total)); });
    var solved = (store.raw("sim3090-lab", {}).solved || []).length;

    var errs = store.get("errors", []).filter(function (e) { return !e.mastered; });
    var aifErrs = errs.filter(function (e) { return /^AIF-C01|AWS/i.test(e.topic); }).length;
    var blendErrs = errs.length - aifErrs;

    var aifPagesPct = pct(aifArea.done, aifArea.all);
    var aifReady = Math.round(aifPagesPct * 0.45 + (bestAif || aifPagesPct * 0.6) * 0.55);
    var blendPagesPct = pct(blendDone, blendAll);
    var labPct = pct(solved, 81);
    var blendReady = Math.round(blendPagesPct * 0.35 + labPct * 0.3 + (bestBlend || blendPagesPct * 0.6) * 0.35);

    var card = function (cls, title, dateStr, ready, rows) {
      var chipCls = ready >= 82 ? "ok" : ready >= 55 ? "" : "bad";
      return '<div class="b-ready-card ' + cls + '">' +
        '<div class="b-ready-head"><div><span class="b-kicker">' + esc(fmtDay(dateStr)) + '</span><h3>' + esc(title) + '</h3></div>' +
        '<div class="b-ready-score"><strong>' + ready + '%</strong><span class="b-chip ' + chipCls + '">' + esc(T.readyStatus(ready)) + "</span></div></div>" +
        bar(ready, cls) +
        '<div class="b-ready-metrics">' + rows.map(function (rw) {
          return '<div><span>' + esc(rw[0]) + '</span><strong>' + esc(rw[1]) + "</strong></div>";
        }).join("") + "</div></div>";
    };
    rBox.innerHTML =
      card("aws", T.readyAws, EXAMS.aws, aifReady, [
        [T.pages, aifArea.done + "/" + aifArea.all + " (" + aifPagesPct + "%)"],
        [T.bestMock, bestAif ? bestAif + "% (meta ≥ 85%)" : T.noMocksYet],
        [T.openErrors, String(aifErrs)]
      ]) +
      card("blend", T.readyBlend, EXAMS.blend, blendReady, [
        [T.pages, blendDone + "/" + blendAll + " (" + blendPagesPct + "%)"],
        [T.labSolved, solved + "/81 (" + labPct + "%)"],
        [T.bestMock, bestBlend ? bestBlend + "% (meta ≥ 85%)" : T.noMocksYet],
        [T.openErrors, String(blendErrs)]
      ]);
  }
  renderReadiness();

  var app = document.getElementById("b-progress");
  if (app) renderProgress(app);

  function renderProgress(app) {
    var groups = MANIFEST[LANG];
    var s = stats(groups), p = pct(s.done, s.all), r = 50, len = 2 * Math.PI * r;
    var html = '<div class="b-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="' + r + '"/>' +
      '<circle class="fg" cx="60" cy="60" r="' + r + '" stroke-dasharray="' + len.toFixed(1) + '" stroke-dashoffset="' + (len * (1 - p / 100)).toFixed(1) + '"/></svg>' +
      '<div><div class="b-ring-num">' + p + '%</div><div>' + s.done + T.of + s.all + " " + T.pages + "</div></div></div>";
    var lastArea = null;
    groups.forEach(function (g, gi) {
      if (g.area !== lastArea) { html += "<h3>" + esc(g.areaTitle) + "</h3>"; lastArea = g.area; }
      var d = g.items.filter(function (it) { return isDone(it.key); }).length;
      html += '<div class="b-group"><div class="b-group-head"><span>' + esc(g.title === g.areaTitle ? (LANG === "en" ? "Section home" : "Portada de la sección") : g.title) + "</span><small>" + d + T.of + g.items.length + "</small></div>" +
        bar(pct(d, g.items.length)) + "<ul>" + g.items.map(function (it, ii) {
          var on = isDone(it.key), id = "b-p-" + gi + "-" + ii;
          return '<li class="' + (on ? "done" : "") + '"><input type="checkbox" id="' + id + '" data-key="' + esc(it.key) + '"' + (on ? " checked" : "") +
            '> <a href="' + ROOT + it.href + '">' + esc(it.label) + "</a></li>";
        }).join("") + "</ul></div>";
    });
    app.innerHTML = html;
    app.querySelectorAll("input[data-key]").forEach(function (box) {
      box.addEventListener("change", function () {
        setDone(box.getAttribute("data-key"), box.checked);
        renderProgress(app);
        renderReadiness();
      });
    });
  }

  // ---------------------------------------------------------------- mock exam log / registro de simulacros
  var EXAM_TYPES = [
    ["aif-01", 65, 85, "AIF-C01 · Simulacro 01 (65 preg)", "AIF-C01 · Mock exam 01 (65 q)"],
    ["aif-02", 65, 85, "AIF-C01 · Simulacro 02 escenarios", "AIF-C01 · Mock exam 02 scenarios"],
    ["aif-sim", 65, 85, "AIF-C01 · Simulador cronometrado", "AIF-C01 · Timed simulator"],
    ["razonamiento", 30, 80, "Blend360 · Razonamiento (30 min)", "Blend360 · Abstract reasoning (30 min)"],
    ["tecnico-sim", 40, 85, "Blend360 · Técnico simulador (40 preg)", "Blend360 · Technical simulator (40 q)"],
    ["tecnico-01", 40, 85, "Blend360 · Simulacro técnico #1 (90 min)", "Blend360 · Technical mock #1 (90 min)"],
    ["reto-sql", 5, 80, "Blend360 · Reto SQL (5 consultas, 60 min)", "Blend360 · SQL challenge (5 queries, 60 min)"],
    ["aws-30", 30, 80, "AWS Analytics · 30 preguntas", "AWS Analytics · 30 questions"],
    ["otro", 10, 80, "Otro bloque cronometrado", "Other timed block"]
  ];
  function examType(id) { return EXAM_TYPES.filter(function (e) { return e[0] === id; })[0] || EXAM_TYPES[EXAM_TYPES.length - 1]; }
  function causeOptions() { return Object.keys(T.causes).map(function (k) { return '<option value="' + k + '">' + T.causes[k] + "</option>"; }).join(""); }

  var scoreApp = document.getElementById("b-scores");
  if (scoreApp) renderScores(scoreApp);

  function renderScores(box) {
    var rows = store.get("scores", []);
    var L = LANG === "en";
    box.innerHTML =
      '<form class="b-form" id="b-score-form">' +
      '<label>' + (L ? "Date" : "Fecha") + '<input type="date" name="date" required value="' + iso(today()) + '"></label>' +
      '<label class="wide">' + (L ? "Test" : "Prueba") + '<select name="type">' + EXAM_TYPES.map(function (e) { return '<option value="' + e[0] + '">' + (L ? e[4] : e[3]) + "</option>"; }).join("") + "</select></label>" +
      '<label>' + (L ? "Correct" : "Correctas") + '<input type="number" name="score" min="0" required></label>' +
      '<label>' + (L ? "Out of" : "De") + '<input type="number" name="total" min="1" required value="65"></label>' +
      '<label>' + (L ? "Minutes used" : "Minutos usados") + '<input type="number" name="minutes" min="0"></label>' +
      '<label>' + (L ? "Main cause of mistakes" : "Causa principal de error") + '<select name="cause"><option value="">—</option>' + causeOptions() + "</select></label>" +
      '<button class="b-btn dark" type="submit">' + ico("plus") + (L ? "Log result" : "Registrar resultado") + "</button></form>" +
      chart(rows) + table(rows);
    var form = box.querySelector("form");
    form.type.addEventListener("change", function () { form.total.value = examType(form.type.value)[1]; });
    form.total.value = examType(form.type.value)[1];
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      rows.push({ date: form.date.value, type: form.type.value, score: +form.score.value, total: +form.total.value,
        minutes: form.minutes.value ? +form.minutes.value : null, cause: form.cause.value });
      rows.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      store.set("scores", rows);
      renderScores(box);
      renderReadiness();
    });
    box.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        rows.splice(+b.getAttribute("data-del"), 1);
        store.set("scores", rows);
        renderScores(box);
        renderReadiness();
      });
    });
  }
  function chart(rows) {
    if (rows.length < 2) return "";
    var W = 640, H = 200, P = 30, n = rows.length;
    var x = function (i) { return P + (W - 2 * P) * (n === 1 ? .5 : i / (n - 1)); };
    var y = function (v) { return H - P - (H - 2 * P) * v / 100; };
    var pts = rows.map(function (r, i) { return [x(i), y(pct(r.score, r.total)), r]; });
    var svg = '<svg class="b-chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (LANG === "en" ? "Score trend" : "Evolución del puntaje") + '">';
    [0, 50, 100].forEach(function (v) { svg += '<line class="grid" x1="' + P + '" x2="' + (W - P) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="0" y="' + (y(v) + 4) + '">' + v + "%</text>"; });
    svg += '<line class="goal" x1="' + P + '" x2="' + (W - P) + '" y1="' + y(85) + '" y2="' + y(85) + '"/><text x="' + (W - P - 76) + '" y="' + (y(85) - 6) + '">' + (LANG === "en" ? "safe goal 85%" : "meta segura 85 %") + "</text>";
    svg += '<polyline class="line" points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>';
    pts.forEach(function (p) { svg += '<circle class="dot' + (p[2].type.indexOf("aif") === 0 ? " aws" : "") + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5"><title>' + esc(fmtDay(p[2].date) + " · " + (LANG === "en" ? examType(p[2].type)[4] : examType(p[2].type)[3]) + " · " + pct(p[2].score, p[2].total) + "%") + "</title></circle>"; });
    return svg + "</svg>";
  }
  function table(rows) {
    if (!rows.length) return '<p class="b-empty">' + T.empty + "</p>";
    var L = LANG === "en";
    return "<table><thead><tr><th>" + (L ? "Date" : "Fecha") + "</th><th>" + (L ? "Test" : "Prueba") + "</th><th>" + (L ? "Score" : "Puntaje") +
      "</th><th>" + (L ? "Time" : "Tiempo") + "</th><th>" + (L ? "Cause" : "Causa") + "</th><th></th></tr></thead><tbody>" +
      rows.map(function (r, i) {
        var e = examType(r.type), p = pct(r.score, r.total);
        return "<tr><td>" + fmtDay(r.date) + "</td><td>" + esc(L ? e[4] : e[3]) + "</td><td>" + r.score + "/" + r.total +
          ' <span class="b-chip ' + (p >= e[2] ? "ok" : "bad") + '">' + p + "%</span></td><td>" + (r.minutes != null ? r.minutes + " min" : "—") +
          "</td><td>" + (r.cause ? esc(T.causes[r.cause]) : "—") + '</td><td><button class="b-x" title="' + T.del + '" aria-label="' + T.del + '" data-del="' + i + '">' + ico("x") + "</button></td></tr>";
      }).join("") + "</tbody></table>";
  }

  // ---------------------------------------------------------------- mistake notebook / cuaderno de errores
  var TOPICS = [
    "AIF-C01 · v1.1 (MCP / AgentCore / Strands / Kiro)",
    "AIF-C01 D3 · Bedrock / Servicios IA",
    "AIF-C01 D1 · Fundamentos ML / Métricas",
    "AIF-C01 D5 · Seguridad / Costos / Gobernanza",
    "AIF-C01 D4 · IA Responsable (Clarify / Monitor / Guardrails)",
    "AIF-C01 D2 · GenAI / Tokens / RAG",
    "SQL", "Python", "pandas", "Algoritmos / Algorithms", "Bases de datos / Databases",
    "AWS Data Analytics", "Estadística y ML / Statistics",
    "Resolución de problemas / Problem solving", "Razonamiento / Reasoning", "Inglés / English"
  ];
  var errApp = document.getElementById("b-errors");
  if (errApp) renderErrors(errApp);

  function renderErrors(box) {
    var rows = store.get("errors", []), L = LANG === "en", t0 = iso(today());
    var plus = function (n) { return iso(new Date(today().getTime() + n * DAY)); };
    var counts = {};
    rows.forEach(function (r) { if (r.cause) counts[r.cause] = (counts[r.cause] || 0) + 1; });
    var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0];
    var active = rows.map(function (r, i) { return [r, i]; }).filter(function (x) { return !x[0].mastered; })
      .sort(function (a, b) { return a[0].due < b[0].due ? -1 : 1; });
    var item = function (x) {
      var r = x[0], late = r.due <= t0;
      return '<div class="b-group"><div class="b-group-head"><span>' + esc(r.topic) + " · " + esc(r.what) + '</span><small><span class="b-chip ' + (late ? "bad" : "") + '">' +
        ico(late ? "alert" : "calendar") + fmtDay(r.due) + "</span></small></div>" +
        (r.rule ? '<div class="b-rule-line">' + ico("bulb") + "<span>" + esc(r.rule) + "</span></div>" : "") + (r.cause ? '<div class="b-empty">' + esc(T.causes[r.cause]) + "</div>" : "") +
        '<div class="b-actions"><button class="b-pill" data-ok="' + x[1] + '">' + ico("done") + T.mastered + '</button><button class="b-pill" data-again="' + x[1] + '">' + ico("again") + T.again + "</button>" +
        '<button class="b-pill" data-rm="' + x[1] + '">' + ico("x") + T.del + "</button></div></div>";
    };
    var due = active.filter(function (x) { return x[0].due <= t0; }), later = active.filter(function (x) { return x[0].due > t0; });
    box.innerHTML =
      '<form class="b-form">' +
      '<label>' + (L ? "Topic" : "Tema") + '<select name="topic">' + TOPICS.map(function (t) { return "<option>" + t + "</option>"; }).join("") + "</select></label>" +
      '<label>' + (L ? "Why" : "Por qué") + '<select name="cause">' + causeOptions() + "</select></label>" +
      '<label>' + (L ? "Review on" : "Repasar el") + '<input type="date" name="due" value="' + plus(2) + '"></label>' +
      '<label class="wide">' + (L ? "What did I get wrong?" : "¿Qué fallé?") + '<input name="what" required placeholder="' + (L ? "e.g. Chose CloudTrail instead of Bedrock Model Invocation Logging" : "p. ej. Elegí CloudTrail en vez de Bedrock Model Invocation Logging") + '"></label>' +
      '<label class="wide">' + (L ? "Rule so it does not happen again" : "Regla para que no se repita") + '<input name="rule" placeholder="' + (L ? "e.g. CloudTrail = API calls; Invocation Logging = prompts & responses" : "p. ej. CloudTrail = llamadas API; Invocation Logging = texto del prompt y respuesta") + '"></label>' +
      '<button class="b-btn dark" type="submit">' + ico("plus") + (L ? "Add to notebook" : "Agregar al cuaderno") + "</button></form>" +
      (top ? '<div class="callout callout-style-default callout-tip"><div class="callout-body-container callout-body" style="padding:.8rem 1rem"><strong>' + T.top + ": " + esc(T.causes[top]) + " (" + counts[top] + ")</strong><br>" + esc(T.advice[top]) + "</div></div>" : "") +
      "<h4>" + T.due + " (" + due.length + ")</h4>" + (due.length ? due.map(item).join("") : '<p class="b-empty">' + (rows.length ? (L ? "Nothing to review today." : "Nada para repasar hoy.") : T.noErrors) + "</p>") +
      (later.length ? "<h4>" + T.later + " (" + later.length + ")</h4>" + later.map(item).join("") : "") +
      (rows.length - active.length ? '<p class="b-empty">' + ico("done") + " " + T.mastered + ": " + (rows.length - active.length) + "</p>" : "");
    var form = box.querySelector("form");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      rows.push({ topic: form.topic.value, cause: form.cause.value, due: form.due.value || plus(2), what: form.what.value.trim(), rule: form.rule.value.trim(), added: t0 });
      store.set("errors", rows);
      renderErrors(box);
      renderReadiness();
    });
    var act = function (attr, fn) {
      box.querySelectorAll("[" + attr + "]").forEach(function (b) {
        b.addEventListener("click", function () {
          fn(rows[+b.getAttribute(attr)], +b.getAttribute(attr));
          store.set("errors", rows);
          renderErrors(box);
          renderReadiness();
        });
      });
    };
    act("data-ok", function (r) { r.mastered = t0; });
    act("data-again", function (r) { r.due = plus(3); });
    act("data-rm", function (r, i) { rows.splice(i, 1); });
  }

  // ---------------------------------------------------------------- simulators / simuladores
  var simApp = document.getElementById("b-sim");
  if (simApp) {
    var L = LANG === "en";
    var hist = store.raw("sim3090-history", []);
    var aif = store.raw("aifc01-sim-history", []);
    var solved = (store.raw("sim3090-lab", {}).solved || []);
    var count = function (prefix) { return solved.filter(function (k) { return k.indexOf(prefix + ":") === 0; }).length; };
    var labRows = [["SQL", count("sql"), 36], ["Python", count("py"), 25], [L ? "Algorithms" : "Algoritmos", count("algo"), 20]];
    simApp.innerHTML =
      "<h4>" + T.lab + "</h4>" + labRows.map(function (r) {
        return "<div><strong>" + r[0] + "</strong> · " + r[1] + "/" + r[2] + " " + T.solved + bar(pct(r[1], r[2])) + "</div>";
      }).join("") +
      "<h4>" + T.sim + "</h4>" + (hist.length ? "<table><tbody>" + hist.map(function (h) {
        return "<tr><td>" + new Date(h.date).toLocaleDateString(L ? "en-US" : "es-CO", { day: "numeric", month: "short" }) + "</td><td>" + esc(T.modes[h.mode] || h.mode) + "</td><td>" + esc(h.score) + "</td><td>" + esc(h.time || "") + "</td></tr>";
      }).join("") + "</tbody></table>" : '<p class="b-empty">' + T.noSim + "</p>") +
      "<h4>" + T.simAif + "</h4>" + (aif.length ? "<table><tbody>" + aif.slice().reverse().map(function (h) {
        return "<tr><td>" + new Date(h.date).toLocaleDateString(L ? "en-US" : "es-CO", { day: "numeric", month: "short" }) + "</td><td>" + esc(h.modeName || "") +
          '</td><td><span class="b-chip ' + (h.pct >= 85 ? "ok" : "bad") + '">' + h.pct + "%</span></td></tr>";
      }).join("") + "</tbody></table>" : '<p class="b-empty">' + T.noSim + "</p>");
  }

  // ---------------------------------------------------------------- backup / copia de seguridad
  var backup = document.getElementById("b-backup");
  if (backup) {
    var L2 = LANG === "en";
    backup.innerHTML = '<div class="b-actions">' +
      '<button class="b-btn dark" id="b-export">' + ico("download") + (L2 ? "Download backup" : "Descargar copia") + "</button>" +
      '<label class="b-btn" style="cursor:pointer">' + ico("upload") + (L2 ? "Restore backup" : "Restaurar copia") + '<input type="file" accept="application/json" id="b-import" hidden></label>' +
      '<button class="b-btn" id="b-reset">' + ico("trash") + (L2 ? "Delete everything" : "Borrar todo") + "</button></div>";
    var KEYS = /^(b360:|sim3090-history$|sim3090-lab$|aifc01-sim-history$)/;
    document.getElementById("b-export").addEventListener("click", function () {
      var data = {};
      try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (KEYS.test(k)) data[k] = localStorage.getItem(k); } } catch (e) { /* none */ }
      var a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify({ b360: 1, saved: new Date().toISOString(), data: data }, null, 1)], { type: "application/json" })),
        download: "progreso-blend360-" + iso(today()) + ".json" });
      document.body.appendChild(a); a.click(); a.remove();
    });
    document.getElementById("b-import").addEventListener("change", function (ev) {
      var file = ev.target.files[0];
      if (!file) return;
      file.text().then(function (txt) {
        var j = JSON.parse(txt);
        if (!j || j.b360 !== 1 || typeof j.data !== "object") throw new Error("bad");
        Object.keys(j.data).forEach(function (k) { if (KEYS.test(k)) localStorage.setItem(k, j.data[k]); });
        alert(T.imported); location.reload();
      }).catch(function () { alert(T.badFile); });
    });
    document.getElementById("b-reset").addEventListener("click", function () {
      if (!confirm(T.confirmReset)) return;
      try { Object.keys(localStorage).forEach(function (k) { if (/^b360:/.test(k)) localStorage.removeItem(k); }); } catch (e) { /* none */ }
      location.reload();
    });
  }

  // ---------------------------------------------------------------- motion / movimiento
  function countUp(node, to, fmt) {
    if (REDUCE || !node) return;
    var t0 = null, dur = 1100;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      node.textContent = fmt(Math.max(1, v));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Home hero: dual-tone cyan & warm-gold data wave (Blend360 + AWS)
  document.querySelectorAll(".b-hero-canvas").forEach(function (cv) {
    var ctx = cv.getContext && cv.getContext("2d");
    if (!ctx) return;
    var W = 0, H = 0, dpr = 1, visible = true, raf = 0, COLS = 74, ROWS = 22;
    function size() {
      var r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.width = Math.round(r.width * dpr); H = cv.height = Math.round(r.height * dpr);
      COLS = r.width < 600 ? 40 : 74;
    }
    function frame(t) {
      t = t / 1000;
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < ROWS; j++) {
        var z = j / (ROWS - 1), persp = .55 + z * .92;
        for (var i = 0; i < COLS; i++) {
          var x = i / (COLS - 1);
          var y = Math.sin(x * 5.2 + t * .55 + z * 2.4) * .16 + Math.sin(x * 11 - t * .35 + z) * .04 + Math.cos(z * 3.1 + t * .3) * .05;
          var sx = W * (.5 + (x - .5) * persp * 1.16), sy = H * (.52 + z * .4 + y * (.34 + z * .4));
          if (sx < -4 || sx > W + 4 || sy > H + 4) continue;
          var a = .06 + z * z * .62 + (y + .2) * .25;
          var alpha = Math.max(.03, Math.min(.88, a)).toFixed(3);
          if (x > 0.68 && j % 3 === 0) {
            ctx.fillStyle = "rgba(255,194,102," + alpha + ")";
          } else {
            ctx.fillStyle = "rgba(" + (29 + Math.round(133 * (1 - z))) + ",243,244," + alpha + ")";
          }
          var s = (.75 + z * 1.95) * dpr;
          ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
        }
      }
    }
    function loop(ts) { frame(ts); if (visible && !document.hidden) raf = requestAnimationFrame(loop); }
    size();
    window.addEventListener("resize", function () { size(); if (REDUCE) frame(8000); });
    if (REDUCE) { frame(8000); cv.classList.add("is-on"); return; }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) raf = requestAnimationFrame(loop);
      }).observe(cv);
    }
    document.addEventListener("visibilitychange", function () { cancelAnimationFrame(raf); if (!document.hidden && visible) raf = requestAnimationFrame(loop); });
    raf = requestAnimationFrame(loop);
    requestAnimationFrame(function () { cv.classList.add("is-on"); });
  });

  if (!REDUCE && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: .06 });
    var limit = window.innerHeight * .95;
    document.querySelectorAll("main .b-card, main .b-mission, main .b-ready-card, main .b-step, main .b-group, main table, main .callout, main details, main .b-today, " +
      "main .b-timeline, main .b-section-head, main > h2, main section > h2, main .sourceCode, main blockquote").forEach(function (node) {
      if (node.getBoundingClientRect().top < limit) return;
      var sib = node.parentNode ? Array.prototype.indexOf.call(node.parentNode.children, node) : 0;
      node.style.setProperty("--d", (/b-card|b-step|b-mission/.test(node.className) ? (sib % 4) * 70 : 0) + "ms");
      node.classList.add("b-reveal");
      io.observe(node);
    });
  }
})();
