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


/* Short summary shown at the top of every page */
const PLAIN = {
  "00":{say:["NVIDIA makes the computer chips that AI runs on.",
             "The U.S. government says the most powerful ones can't be sold to China, because they could help China's military.",
             "People keep sneaking them into China anyway. They pretend the chips are for a buyer in another country, then ship them on to China.",
             "This site follows that story one step (\"layer\") at a time, using court documents and company records."],
        words:[["Layer","One part of the story. Each page adds more detail."],["Alleged","Someone is accused, but it hasn't been proven in court."]]},
  "01":{say:["NVIDIA designs the chips but doesn't build them. Other companies make them, put them inside big computers, and sell those computers.",
             "A server is a computer with no screen or keyboard, about the size of a suitcase. Thousands of them sit in racks in huge warehouses called data centers, and people use them over the internet.",
             "When you ask an AI app a question, your phone doesn't do the thinking. A server in a data center does, and one AI server holds 8 NVIDIA chips.",
             "In every case on this site, the smuggling happened after a server was sold: the buyer lied about where it was going."],
        words:[["GPU","The chip itself (graphics processing unit). It's what makes AI fast."],["Server","A suitcase-sized computer with no screen that sits in a data center and does work over the internet."],["Data center","A warehouse full of servers."],["TSMC","The Taiwan company that actually manufactures NVIDIA's chips."]]},
  "02":{say:["Since 2022, U.S. companies need government permission to sell top AI chips to China, and the answer is usually no.",
             "The rules keep changing. Sometimes the government makes them stricter (bans more chips). Sometimes it makes them less strict (allows some sales again).",
             "Selling the same chips to Malaysia, Singapore or Thailand doesn't need permission. That's the loophole smugglers use: ship there legally, then move the chips to China."],
        words:[["Export license","Government permission to sell something to another country."],["Entity List","A U.S. government blacklist. Companies on it basically can't buy U.S. technology."],["Tightened / loosened","Made stricter / made less strict."]]},
  "03":{say:["Each case is a path: the chips start in the U.S. or Taiwan, stop in a \"middle\" country, then end up in China.",
             "The middle stop is used because shipping there is legal, so it doesn't look suspicious.",
             "Pick a case and press Play to watch it happen step by step."],
        words:[["Green line","Chips being shipped."],["Gold line","Money being paid."],["Red ✕","Police or customs stopped the shipment."],["Transship","Send goods to one country, then quietly send them on to another."]]},
  "04":{say:["Each card is one investigation by prosecutors (the government lawyers who bring criminal cases).",
             "Most cases are in U.S. courts. One is in Taiwan, and Megaspeed is being investigated by both the U.S. and Singapore.",
             "Most people here are only accused. One man admitted guilt."],
        words:[["Charged / indicted","Formally accused of a crime."],["Alleged","Accused, not proven."],["Guilty plea","The person admitted the crime in court."]]},
  "05":{say:["Megaspeed is a company in Singapore that bought huge numbers of NVIDIA chips. U.S. and Singapore investigators think some ended up in China. It hasn't been charged.",
             "This map shows who owns which company and who shipped goods to whom. Click a box to read about it.",
             "Smugglers often hide behind layers of companies, so it's hard to see who's really in charge. These records help peel those layers back."],
        words:[["Shell company","A company that exists mostly on paper, often used to hide who's really behind a deal."],["Subsidiary","A company owned by another company."],["Sayari","A database of company and trade records from around the world."]]},
  "06":{say:["These are the tricks that show up again and again across the cases.",
             "The big lesson: checking the buyer's name isn't enough. You also have to check who owns it, who supplies it, and whether its inspections are real."],
        words:[["Due diligence","Checking a business partner before you trade with them."],["Insider","Someone inside the company who helps break the rules."]]},
  "07":{say:["These are questions the records can't answer yet.",
             "They're listed separately so nothing is guessed at or presented as fact."],
        words:[["Cayman Islands","A place where companies can be registered without publicly naming their owners."]]},
  "§":{say:["This page shows where every fact came from and how much to trust each kind of source.",
            "The small numbers in brackets on other pages, like [3], link to a source here."],
        words:[]}
};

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

  const pl = PLAIN[cur];
  if (main && pl) {
    const box=document.createElement("details");
    box.className="plain"; box.open=true;
    box.innerHTML=`<summary><span class="pl-k">SUMMARY</span> What this page is saying</summary>
      <ul>${pl.say.map(s=>`<li>${s}</li>`).join("")}</ul>
      ${pl.words.length?`<div class="pl-words">${pl.words.map(([w,d])=>`<div><b>${w}</b><span>${d}</span></div>`).join("")}</div>`:""}`;
    main.prepend(box);
  }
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
