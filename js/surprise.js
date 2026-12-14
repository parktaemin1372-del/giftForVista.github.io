(() => {
const UNLOCK = new Date(2026, 11, 25), START = new Date(2026, 9, 17);
const $ = id => document.getElementById(id), L = window.LETTER;
const song = $("song"), enter = $("enterButton");
const introEl = $("introLine"), env = $("envelope"), letter = $("letter");
const lang = () => (document.documentElement.lang === "fa" ? "fa" : "en");
const pad = n => String(n).padStart(2, "0");
const wait = ms => new Promise(r => setTimeout(r, ms));
const q = location.search, test = q.includes("test"), demoVal = new URLSearchParams(q).get("demo"), demo = demoVal !== null;
const LAB = { en: ["days", "hours", "min", "sec"], fa: ["روز", "ساعت", "دقیقه", "ثانیه"] };
const TITLE = { en: "until Christmas", fa: "تا کریسمس" };
const TAP = { en: "tap the gift", fa: "روی کادو بزن" };

function tickCounter() {
  const c = $("counter");
  if (letter.classList.contains("hidden")) return;
  const n = new Date(), s = Math.floor((n - START) / 1000);
  let m = (n.getFullYear() - 2026) * 12 + n.getMonth() - 9, d = n.getDate() - 17;
  if (d < 0) { m--; d += new Date(n.getFullYear(), n.getMonth(), 0).getDate(); }
  c.textContent = `${m} ماه و ${d} روز و ${pad(Math.floor(s % 86400 / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
}
setInterval(tickCounter, 1000);

async function countdown() {
  const wrap = $("countdown"), cd = $("cd"), g = $("gift"), l = lang();
  const target = demo ? new Date(Date.now() + (parseFloat(demoVal) || 2) * 60000) : UNLOCK;
  wrap.classList.remove("hidden");
  if (!test && target - Date.now() > 0) {
    $("cdTitle").textContent = TITLE[l];
    cd.replaceChildren(...LAB[l].map(t => {
      const d = document.createElement("div"); d.innerHTML = "<b>0</b><small></small>"; d.lastChild.textContent = t; return d;
    }));
    const upd = ms => {
      const s = Math.max(0, Math.floor(ms / 1000));
      [Math.floor(s / 86400), pad(Math.floor(s % 86400 / 3600)), pad(Math.floor(s % 3600 / 60)), pad(s % 60)]
        .forEach((v, i) => cd.children[i].firstChild.textContent = v);
    };
    upd(target - Date.now());
    await new Promise(res => {
      const t = setInterval(() => { const ms = target - Date.now(); upd(ms); if (ms <= 0) { clearInterval(t); res(); } }, 250);
    });
  }
  cd.classList.add("hidden");
  $("cdTitle").textContent = TAP[l];
  g.classList.add("ready"); g.setAttribute("role", "button");
  await new Promise(res => g.addEventListener("click", () => { song.play().catch(() => {}); res(); }, { once: true }));
  $("muteBtn").classList.remove("hidden");
  g.classList.remove("ready"); g.classList.add("open"); await wait(1500);
  wrap.classList.add("out"); await wait(900); wrap.classList.add("hidden");
}

// name gate between the gift and the first message
async function gate() {
  const form = document.createElement("form"); form.className = "gate"; form.dir = "ltr";
  form.setAttribute("role", "dialog"); form.setAttribute("aria-labelledby", "gateTitle");
  form.innerHTML = `<span class="gate-star">✦</span>
    <label class="gate-title" id="gateTitle" for="gateName">What's your name?</label>
    <input id="gateName" type="text" autocomplete="off" autocapitalize="words" spellcheck="false">
    <button type="submit" class="gate-btn">UNLOCK ↗</button>
    <p class="gate-error" aria-live="polite"></p>`;
  document.querySelector(".stage").append(form);
  const input = form.querySelector("input"), error = form.querySelector(".gate-error");
  input.focus();
  await new Promise(res => form.addEventListener("submit", e => {
    e.preventDefault();
    if (input.value.trim().toLowerCase() === "vista") return res();
    error.textContent = "This universe isn't yours… try again ♥";
    form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake");
    input.select();
  }));
  input.blur();
  form.classList.add("out"); await wait(900); form.remove();
}

async function english() {
  const box = $("enMsg"), lines = [...L.en.split("\n"), L.sign.en];
  const btn = document.createElement("button"); btn.className = "next-btn"; btn.textContent = "Next, darling ♥";
  box.replaceChildren(...lines.map((t, i) => {
    const p = document.createElement("p"); p.textContent = t;
    if (i === lines.length - 1) p.className = "sig"; return p;
  }), btn);
  box.classList.remove("hidden", "out");
  for (const p of [...box.children].slice(0, -1)) { await wait(1800); p.classList.add("on"); }
  await wait(1200); btn.classList.add("on");
  await new Promise(res => btn.addEventListener("click", res, { once: true }));
  box.classList.add("out"); await wait(1000); box.classList.add("hidden");
}

async function intro() {
  const lines = (window.INTRO_LINES || []).filter(l => l && !l.startsWith("PASTE"));
  for (const l of lines) {
    introEl.replaceChildren(...l.split(" ").flatMap((w, i) => {
      const s = document.createElement("span"); s.textContent = w; s.style.setProperty("--i", i);
      return [s, " "];
    }));
    introEl.classList.add("on"); await wait(4800);
    introEl.classList.remove("on"); await wait(1000);
  }
  $("envHint").textContent = L.hint.fa;
  env.classList.remove("hidden");
}

function render() {
  const box = $("letterText"), io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
  }), { root: letter, threshold: 0.3 });
  box.replaceChildren(...L.fa.split("\n").map(t => {
    const p = document.createElement("p"); p.textContent = t; io.observe(p); return p;
  }));
  $("signature").textContent = L.sign.fa;
  $("anniv").textContent = L.anniv.fa;
}

enter.addEventListener("click", async () => {
  await wait(1300);
  await countdown(); await gate(); await english(); await intro();
});
env.addEventListener("click", async () => {
  env.classList.add("open"); await wait(1100);
  env.classList.add("hidden"); render();
  letter.classList.remove("hidden"); tickCounter();
});
$("muteBtn").addEventListener("click", e => {
  song.paused ? song.play() : song.pause();
  e.currentTarget.classList.toggle("off", song.paused);
});
})();
