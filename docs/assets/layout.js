/* Shared header, layer nav, pager and footer for every page. */
const LAYERS = [
  {n:"00", href:"index.html",            t:"Overview"},
  {n:"01", href:"what-nvidia-does.html", t:"What NVIDIA does"},
  {n:"02", href:"rules.html",            t:"The rules"},
  {n:"03", href:"routes.html",           t:"The routes"},
  {n:"04", href:"cases.html",            t:"The cases"},
  {n:"05", href:"network.html",          t:"Megaspeed network"},
  {n:"06", href:"patterns.html",         t:"Patterns"},
  {n:"07", href:"unknowns.html",         t:"Still unknown"},
  {n:"§",  href:"sources.html",          t:"Sources"}
];
const SAYARI = id => "https://graph.sayari.com/resource/entity/" + id;
const SRC_ORDER = Object.keys(SOURCES);
function cite(k){
  const i = SRC_ORDER.indexOf(k) + 1;
  return `<a href="sources.html#src-${k}" title="${SOURCES[k].t.replace(/"/g,"&quot;")}">[${i}]</a>`;
}

(function(){
  const cur = document.body.dataset.layer;
  const idx = LAYERS.findIndex(l => l.n === cur);

  const top = document.createElement("div");
  top.innerHTML = `
  <div class="topbar"><div class="wrap">
    <a class="brand" href="index.html"><span class="sq"></span>The NVIDIA Saga</a>
    <span class="fileno">CASE FILE · SNAPSHOT 2026-11-30</span>
  </div></div>
  <nav class="layers" aria-label="Layers"><div class="wrap">
    ${LAYERS.map(l=>`<a href="${l.href}" class="${l.n===cur?"on":""}" ${l.n===cur?'aria-current="page"':''}><b>${l.n}</b>${l.t}</a>`).join("")}
  </div></nav>`;
  document.body.prepend(...top.children);
  const on = document.querySelector("nav.layers a.on");
  if (on) on.scrollIntoView({inline:"center", block:"nearest"});

  const main = document.querySelector("main .wrap");
  if (main && idx >= 0) {
    const prev = LAYERS[idx-1], next = LAYERS[idx+1];
    const pg = document.createElement("div");
    pg.className = "pager";
    pg.innerHTML =
      (prev ? `<a class="prev" href="${prev.href}"><div class="lab">← LAYER ${prev.n}</div><div class="tt">${prev.t}</div></a>` : "") +
      (next ? `<a class="next" href="${next.href}"><div class="lab">LAYER ${next.n} →</div><div class="tt">${next.t}</div></a>` : "");
    main.appendChild(pg);
  }

  const f = document.createElement("footer");
  f.innerHTML = `<div class="wrap">
    <p>An independent research project. Not affiliated with NVIDIA, any company named here, Sayari or any government. Charges are allegations, and everyone charged is presumed innocent unless proven guilty. Corrections are welcome as <a href="https://github.com/jmayes14/nvidia-saga/issues">GitHub issues</a>.</p>
    <p class="mono">Snapshot: November 30, 2026 · Research: Sayari + Tavily</p>
  </div>`;
  document.body.appendChild(f);
})();
