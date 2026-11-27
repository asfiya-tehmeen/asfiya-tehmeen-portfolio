/* Shared behaviour: nav, links, frame numbers, lightbox, homepage renderers. */
(function () {
  const S = window.SITE || {};
  const P = window.PROJECTS || [];
  const D = window.DASHBOARDS || [];
  const LOG = (window.BUILDLOG || []).slice().sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.esc = esc;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- mobile nav ---- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---- data-href links ---- */
  document.querySelectorAll("[data-href]").forEach((a) => {
    const k = a.getAttribute("data-href");
    if (k === "email") { a.href = "mailto:" + S.email; if (!a.textContent.trim()) a.textContent = S.email; }
    else if (S[k]) a.href = S[k];
  });

  /* ---- automatic frame numbering (index) ---- */
  const frames = Array.from(document.querySelectorAll("main .frame[data-frame]"));
  frames.forEach((f, i) => {
    const n = String(i + 1).padStart(2, "0");
    const head = f.querySelector(".frame-head span");
    if (head && !head.textContent.trim()) head.textContent = `Frame ${n} / ${f.getAttribute("data-frame")}`;
    const num = f.querySelector(".fnum");
    if (num) num.textContent = `${n} / ${String(frames.length).padStart(2, "0")}`;
  });

  /* ---- helpers ---- */
  const chip = (d) => d === "real" ? '<span class="data-chip real">Real data</span>'
    : d === "sim" ? '<span class="data-chip sim">Simulated</span>'
    : d === "syn" ? '<span class="data-chip syn">Synthetic</span>' : '<span class="data-chip ai">AI system</span>';
  window.dataChip = chip;
  const STATUS = {
    running: { label: "Running", cls: "running" },
    early: { label: "Early build", cls: "early" },
    shipped: { label: "Shipped", cls: "shipped" }
  };
  const statusChip = (s) => { const x = STATUS[s] || STATUS.shipped; return `<span class="status ${x.cls}"><i aria-hidden="true"></i>${x.label}</span>`; };
  window.statusChip = statusChip;
  function imgDir(slug) {
    const own = (window.PROJECTS || []).find((x) => x.slug === slug);
    if (own && own.img) return own.img;
    return ({ "denialguard": "denialguard", "insurer-benchmark": "insurers", "devicewatch": "devicewatch", "fair-targets": "fairtargets", "sfda-drug-prices": "sfda", "biomedical-mcp": "mcp" })[slug] || slug;
  }
  window.imgDir = imgDir;
  const thumbFor = (p) => {
    const dash = D.find((d) => d.project === p.slug && d.type === "pbi");
    if (dash) return dash.src;
    if (p.figures && p.figures.length) return `assets/img/${imgDir(p.slug)}/${p.figures[0][0]}`;
    return null;
  };
  const bySlug = (s) => P.find((p) => p.slug === s);

  /* GitHub link with the GitHub mark (octicon "mark-github") */
  const GH_SVG = '<svg class="gh-mark" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
  const ghLink = (url, label, big) => url
    ? `<a class="gh${big ? " big" : ""}" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(label || "Repository")} on GitHub (opens in a new tab)">${GH_SVG}<span>${esc(label || "Repo")}</span></a>`
    : "";
  window.ghLink = ghLink;

  /* ---- lightbox ---- */
  const lb = document.getElementById("lightbox");
  let lastFocus = null;
  function openLightbox(item) {
    if (!lb) return;
    lastFocus = document.activeElement;
    const isHtml = item.type === "html";
    const body = isHtml
      ? `<iframe src="${esc(item.src)}" title="${esc(item.title)}" loading="lazy"></iframe>`
      : `<img src="${esc(item.src)}" alt="${esc(item.title)}">`;
    lb.innerHTML = `
      <div class="lb-bar"><span>${esc(item.title)}</span>
        <span style="display:flex;gap:8px"><a href="${esc(item.src)}" target="_blank" rel="noopener">${isHtml ? "Open full page" : "Full size"}</a>
        <button type="button" data-close>Close ✕</button></span></div>
      <div class="lb-body">${body}</div>`;
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    lb.querySelector("[data-close]").focus();
  }
  function closeLightbox() {
    if (!lb || !lb.classList.contains("open")) return;
    lb.classList.remove("open"); lb.innerHTML = ""; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  if (lb) {
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.hasAttribute("data-close") || e.target.classList.contains("lb-body")) closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
  }
  window.openLightbox = openLightbox;

  /* ---- cover ticker: what's running right now ---- */
  const tick = document.getElementById("ticker-v");
  if (tick) {
    const live = P.filter((p) => p.status === "running" || p.status === "early");
    const lines = live.map((p) => `${p.title} · ${p.status === "running" ? "evaluation running" : "early build"}`);
    let k = 0;
    const show = () => {
      tick.classList.remove("in"); void tick.offsetWidth;
      tick.innerHTML = `<a href="project.html?p=${esc(live[k].slug)}">${esc(lines[k])}</a>`;
      tick.classList.add("in");
      k = (k + 1) % lines.length;
    };
    if (lines.length) { show(); if (!reduceMotion && lines.length > 1) setInterval(show, 3200); }
  }

  /* ---- comment threads (questions) ---- */
  const threads = document.getElementById("threads");
  if (threads) {
    const FEATURED = ["markets-assistant", "incident-investigator", "brief-search", "trader-coach", "fhir-summariser", "flight-ops", "cdc-warehouse", "funnel-detective", "listing-radar", "payer-claims-risk", "devicewatch", "denialguard"];
    const qs = FEATURED.map(bySlug).filter((p) => p && p.question);
    const qc = document.getElementById("q-count"); if (qc) qc.textContent = String(qs.length);
    const state = (s) => s === "shipped" ? ["resolved", "Resolved"] : s === "running" ? ["testing", "Testing now"] : ["open", "Early answer"];
    threads.innerHTML = qs.map((p, i) => {
      const [cls, lab] = state(p.status);
      return `<article class="thread ${cls}">
        <span class="pin" style="background:var(--${esc(p.color)})" aria-hidden="true">${i + 1}</span>
        <div class="msg">
          <div class="who"><span class="av">AT</span><b>Asfiya</b><span class="mono when">${esc(p.code)}</span></div>
          <p class="q">${esc(p.question)}</p>
        </div>
        <div class="msg reply">
          <div class="who"><span class="av data">◆</span><b>The data</b><span class="tstate ${cls}">${lab}</span></div>
          <p>${esc(p.answer)}</p>
          <div class="thread-links"><a class="link-arrow" href="project.html?p=${esc(p.slug)}">${esc(p.title)}</a>${ghLink(p.repo, "Repo")}</div>
        </div>
      </article>`;
    }).join("");
  }

  /* ---- project grid with tabs ---- */
  const grid = document.getElementById("project-grid");
  if (grid) {
    const tabs = document.getElementById("work-tabs");
    const groups = [["agents", "AI agents & LLM systems"], ["data", "Data engineering"], ["ml", "ML & product analytics"], ["health", "Healthcare"], ["all", "All"]];
    let cur = "agents";
    try { const s = sessionStorage.getItem("work-tab"); if (s && groups.some((g) => g[0] === s)) cur = s; } catch (e) {}
    const card = (p) => {
      const t = thumbFor(p);
      const visual = t
        ? `<div class="thumb"><img src="${esc(t)}" alt="" loading="lazy"></div>`
        : `<div class="flow-mini" aria-hidden="true">${p.flow.slice(0, 3).map((f) => `<div>${esc(f[0])}</div>`).join("")}<div class="more">+${p.flow.length - 3} more steps</div></div>`;
      return `<article class="proj-card">
        <div class="row"><span class="c-${esc(p.color)}">${esc(p.code)}</span>${statusChip(p.status)}</div>
        <h3><a class="card-link" href="project.html?p=${esc(p.slug)}">${esc(p.title)}</a></h3>
        <p>${esc(p.subtitle)}</p>
        ${visual}
        <div class="stat"><b>${esc(p.headline.v)}</b><span>${esc(p.headline.d)}</span></div>
        <div class="foot-row"><span class="link-arrow go" aria-hidden="true">Case study</span>${ghLink(p.repo, "Repo")}${chip(p.data)}</div>
      </article>`;
    };
    const render = () => {
      tabs.innerHTML = groups.map(([k, l]) => {
        const n = k === "all" ? P.length : P.filter((p) => (p.tracks || []).includes(k)).length;
        return `<button type="button" role="tab" aria-selected="${k === cur}" aria-pressed="${k === cur}" data-g="${k}">${l} (${n})</button>`;
      }).join("");
      grid.innerHTML = P.filter((p) => cur === "all" || (p.tracks || []).includes(cur)).map(card).join("");
    };
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      cur = b.getAttribute("data-g");
      try { sessionStorage.setItem("work-tab", cur); } catch (e2) {}
      render();
    });
    render();
  }

  /* ---- lab notebook ---- */
  const logEl = document.getElementById("build-log");
  if (logEl) {
    const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7); };
    const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
    logEl.innerHTML = LOG.map((e) => {
      const p = bySlug(e.p);
      return `<li class="${reduceMotion ? "" : "reveal"}"><span class="h">${hash(e.d + e.t)}</span><span class="dt">${fmt(e.d)}</span><span class="tg ${esc(e.tag)}">${esc(e.tag)}</span>
        <span class="m">${p ? `<a href="project.html?p=${esc(p.slug)}">${esc(p.title)}</a>: ` : ""}${esc(e.t)}</span></li>`;
    }).join("");

    const first = LOG.map((e) => e.d).sort()[0];
    const fmtLong = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { month: "short", year: "numeric" });
    const months = first ? Math.max(1, Math.round((new Date(LOG[0].d) - new Date(first)) / (864e5 * 30.44))) : 0;
    const stats = document.getElementById("lab-stats");
    stats.innerHTML = [
      [String(P.length), "projects on GitHub across 4 tracks"],
      [String(P.filter((p) => p.status === "shipped").length), "shipped with measured results"],
      [String(P.filter((p) => p.status !== "shipped").length), "in active development"],
      [String(months), `months of building (since ${first ? fmtLong(first) : ""})`]
    ].map(([v, d]) => `<div class="ls"><b>${esc(v)}</b><span>${esc(d)}</span></div>`).join("");

    const board = document.getElementById("board");
    const live = P.filter((p) => p.status !== "shipped");
    document.getElementById("board-count").textContent = `${live.length} in progress`;
    board.innerHTML = live.map((p) => `<li><a href="project.html?p=${esc(p.slug)}">
        <div class="r1">${statusChip(p.status)}<span class="mono c-${esc(p.color)}">${esc(p.code)}</span></div>
        <b>${esc(p.title)}</b><span>${esc(p.statusNote || "")}</span></a></li>`).join("");

    if (!reduceMotion && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("shown"); io.unobserve(en.target); } }), { threshold: 0.2 });
      logEl.querySelectorAll(".reveal").forEach((li, i) => { li.style.transitionDelay = `${Math.min(i, 10) * 60}ms`; io.observe(li); });
    }
  }

  /* ---- dashboard cards ---- */
  function dashCard(d, i) {
    const p = bySlug(d.project);
    const shot = d.type === "html"
      ? `<iframe src="${esc(d.src)}" title="" tabindex="-1" aria-hidden="true" loading="lazy" scrolling="no"></iframe>`
      : `<img src="${esc(d.src)}" alt="${esc(d.title)} dashboard" loading="lazy">`;
    return `<article class="dash" data-group="${esc(d.group)}">
      <div class="shot">${shot}</div>
      <div class="meta">
        <div class="row"><span>${d.type === "html" ? "Interactive · HTML" : esc(d.tool || "Power BI")}</span><span>${esc(d.group)}</span></div>
        <h4>${esc(d.title)}</h4>
        <p>${esc(d.desc)}</p>
        <div class="acts">
          <button class="link-arrow" type="button" data-open="${i}">${d.type === "html" ? "Open live" : "View"}</button>
          ${p ? `<a class="link-arrow" href="project.html?p=${esc(p.slug)}">Case study</a>` : ""}
          ${p ? ghLink(p.repo, "Repo") : ""}
        </div>
      </div>
    </article>`;
  }
  function bindOpen(root) {
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-open]");
      if (b) openLightbox(D[Number(b.getAttribute("data-open"))]);
    });
  }
  const preview = document.getElementById("dash-preview");
  if (preview) {
    const pick = [0, 2, 5, 7, 9, 12].filter((i) => D[i]);
    preview.innerHTML = pick.map((i) => dashCard(D[i], i)).join("");
    bindOpen(preview);
  }
  const all = document.getElementById("dash-all");
  if (all) {
    const groups = ["All", ...Array.from(new Set(D.map((d) => d.group)))];
    const bar = document.getElementById("dash-filter");
    let current = "All";
    try { const saved = localStorage.getItem("dash-filter"); if (saved && groups.includes(saved)) current = saved; } catch (e) {}
    function render() {
      bar.innerHTML = groups.map((g) => `<button type="button" aria-pressed="${g === current}" data-g="${esc(g)}">${esc(g)} (${g === "All" ? D.length : D.filter((d) => d.group === g).length})</button>`).join("");
      all.innerHTML = D.map((d, i) => (current === "All" || d.group === current) ? dashCard(d, i) : "").join("");
    }
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      current = b.getAttribute("data-g");
      try { localStorage.setItem("dash-filter", current); } catch (e2) {}
      render();
    });
    bindOpen(all);
    render();
  }

  /* ---- domains map ---- */
  const domains = document.getElementById("domains");
  if (domains) {
    const D2 = [
      ["brick", "Fintech & trading", ["markets-assistant", "trader-coach", "reconciliation-engine", "governed-trading", "cdc-warehouse", "travel-rule"]],
      ["mustard", "Marketplaces & e-commerce", ["incident-investigator", "brief-search", "funnel-detective", "listing-radar", "influencer-predictor"]],
      ["sage", "Healthcare & pharma", ["fhir-summariser", "pv-intake-agent", "label-intelligence", "biomedical-mcp", "prior-auth-agent", "clinical-trial-matching", "pharmadash", "payer-claims-risk", "denialguard", "insurer-benchmark", "devicewatch", "fair-targets", "sfda-drug-prices"]],
      ["slate", "Operations & supply chain", ["flight-ops", "delivery-ops", "retail-demand"]]
    ];
    const item = (slug) => { const p = bySlug(slug); return p ? `<a class="item" href="project.html?p=${p.slug}"><span class="k">${esc(p.code)}</span>${esc(p.title)}${(p.tracks || []).includes("agents") ? ' <span class="ai-dot" title="AI system">AI</span>' : ""}</a>` : ""; };
    domains.innerHTML = D2.map(([c, h, slugs]) => `<div class="stage-col"><div class="bar"><i style="background:var(--${c})"></i></div><p class="eyebrow">${slugs.length} projects</p><h3>${esc(h)}</h3>${slugs.map(item).join("")}</div>`).join("");
  }

  /* ---- concept preview (home) ---- */
  const cprev = document.getElementById("concept-preview");
  if (cprev && window.CONCEPTS) {
    const K = window.CONCEPTS;
    const total = K.reduce((n, c) => n + c.items.length, 0);
    const cc = document.getElementById("concept-count"); if (cc) cc.textContent = String(total);
    cprev.innerHTML = K.map((c) => `<div class="cgroup"><div class="head"><span class="sw ${esc(c.color)}"></span>${esc(c.cat)}<span class="n">${c.items.length}</span></div>
      <ul>${c.items.map((i) => `<li><a href="concepts.html#${esc(i.id)}">${esc(i.t)}</a></li>`).join("")}</ul></div>`).join("");
  }
})();
