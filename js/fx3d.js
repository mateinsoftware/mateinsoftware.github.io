/* 3D effects, plain CSS 3D without a library:
   1. home page: a ring of the programs that turns by itself, by swipe or by the dots; it never holds the scroll (section #ring)
   2. the hero laptop leans with the pointer and as it scrolls away
   3. cards lean toward the pointer
   4. videos and screenshots stand up from the page as they come into view
   With "reduce motion" turned on none of this runs, and the ring is not added. */
{
const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm && "IntersectionObserver" in window && window.CSS && CSS.supports("transform-style", "preserve-3d")) {
  const root = document.documentElement, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  root.classList.add("fx3d");
  const jobs = [];            /* each job: run() moves one step and returns true while it still has to move */
  let raf = 0;
  let then = 0, dt = 1;   /* time since the last step, in 60ths of a second: same speed on slow and fast screens */
  const ease = k => 1 - Math.pow(1 - k, dt);
  const loop = now => { raf = 0; dt = then ? clamp((now - then) / 16.7, .3, 12) : 1; let more = false; for (const j of jobs) if (j()) more = true; then = more ? now : 0; if (more) kick(); };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", kick);
  let px = 0, py = 0;         /* pointer, -1..1 */
  if (fine) addEventListener("pointermove", e => { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; kick(); }, { passive: true });

  /* ---------- 1. ring ---------- */
  const strip = document.getElementById("strip");
  if (strip && document.body.dataset.page === "home") {
    const { P, esc, tile, t, url, ROOT } = window.M, N = P.length, A = 360 / N;
    /* parts of each screen that float in front of it: left, top, right, bottom in % */
    const POP = { dentacare: [[2, 18.5, 80.5, 30.5], [41.5, 68, 80.5, 97.5]], lab: [[1.5, 12.5, 82, 23], [1.5, 44, 82.5, 54.5]], maternity: [[33, 15.5, 75.5, 27.5], [26, 71, 75, 98]], market: [[37, 27.5, 80, 41], [5, 89, 33, 97.6]], municipality: [[22.9, 15, 95.9, 30], [22.9, 34, 95.9, 67]] };
    const SLOT = { dentacare: "#e6edf4", lab: "#e6edf4", maternity: "#ead9e6", market: "#e3ebf0", municipality: "#131b27" };   /* the empty place a floating part leaves behind */
    const pic = p => `<img src="${ROOT}img/ring/${p.id}.webp?v=1" width="1200" height="750" alt="" loading="lazy" decoding="async" draggable="false">`;   /* small copies of the program screens */
    const sec = document.createElement("section");
    sec.className = "ring3"; sec.id = "ring"; sec.style.setProperty("--n", N); sec.setAttribute("aria-label", t("ring.title"));
    sec.innerHTML = `<div class="r3-pin"><h2 class="h2">${esc(t("ring.title"))}</h2>
<div class="r3-stage" aria-hidden="true"><div class="r3-floor"></div><div class="r3-ring">${P.map((p, i) => `<div class="r3-p" style="--c:${p.neon || p.color}">
<div class="r3-f r3-back">${tile(p, "lg")}</div>${[-4, 2].map(z => `<i class="r3-e" style="transform:translateZ(${z}px)"></i>`).join("")}
<div class="r3-f r3-front">${pic(p)}${(POP[p.id] || []).map(c => `<i class="r3-slot" style="left:${c[0]}%;top:${c[1]}%;right:${100 - c[2]}%;bottom:${100 - c[3]}%;background:${SLOT[p.id] || "var(--scr)"}"></i>`).join("")}<i class="r3-shade"></i></div>
${(POP[p.id] || []).map((c, k) => { const w = c[2] - c[0], h = c[3] - c[1]; return `<div class="r3-pop k${k}" style="left:${c[0]}%;top:${c[1]}%;width:${w}%;height:${h}%"><div style="left:${-c[0] / w * 100}%;top:${-c[1] / h * 100}%;width:${1e4 / w}%;height:${1e4 / h}%">${pic(p)}</div></div>`; }).join("")}
<div class="r3-logo">${tile(p, "lg")}</div></div>`).join("")}</div></div>
<div class="r3-cap">${P.map(p => `<div class="r3-c"><h3>${esc(p.name)}</h3><p>${esc(p.tagline)}</p><div class="actions"><a class="pill blue" href="${url(p)}">${t("card.learn")}</a>${p.soon ? "" : `<a class="pill line" href="${url(p)}#get">${t("card.download")}</a>`}</div></div>`).join("")}</div>
<div class="r3-dots">${P.map((p, i) => `<button type="button" data-i="${i}" aria-label="${esc(p.name)}"></button>`).join("")}</div></div>`;
    strip.after(sec);
    const ring = sec.querySelector(".r3-ring"), ps = [...sec.querySelectorAll(".r3-p")], caps = [...sec.querySelectorAll(".r3-c")], dots = [...sec.querySelectorAll(".r3-dots button")];
    const dir = root.dir === "rtl" ? 1 : -1, stage = sec.querySelector(".r3-stage");
    ps.forEach((el, k) => { el.style.transform = `rotateY(${-dir * k * A}deg) translateZ(var(--r))`; });
    /* each turn is one CSS transition, so the browser animates it apart from the scroll */
    let pos = 0, live = false, seen = false, held = false, timer = 0;
    const place = () => {
      const on = ((pos % N) + N) % N;
      ring.style.transform = `translateY(calc(var(--r) * -.075)) translateZ(calc(var(--r) * -1 - ${live ? 0 : 400}px)) rotateX(${live ? -5 : 22}deg) rotateY(${dir * (pos * A - (live ? 0 : 60))}deg)`;
      sec.style.setProperty("--hot", P[on].neon || P[on].color);
      ps.forEach((el, k) => el.classList.toggle("on", live && k === on));
      caps.forEach((c, k) => { c.classList.toggle("on", k === on); c.inert = k !== on; });
      dots.forEach((c, k) => c.setAttribute("aria-current", k === on));
    };
    const play = () => { clearInterval(timer); if (seen && !held) timer = setInterval(() => { if (!document.hidden) { pos++; place(); } }, 4500); };
    const take = n => { held = true; play(); pos += n; place(); };      /* the reader took over: no more turning by itself */
    dots.forEach((b, k) => b.addEventListener("click", () => { let d = (k - pos) % N; if (d > N / 2) d -= N; if (d < -N / 2) d += N; take(d); }));
    let x0 = null;
    stage.addEventListener("pointerdown", e => { x0 = e.clientX; });
    stage.addEventListener("pointercancel", () => { x0 = null; });
    addEventListener("pointerup", e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 36) take(Math.sign(d) * dir); });
    sec.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") clearInterval(timer); });
    sec.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") play(); });
    sec.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) { held = true; play(); } });
    place();
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen && !live) { live = true; place(); } play(); }, { threshold: .3 }).observe(sec);
  }

  /* ---------- 2. hero laptop ---------- */
  const dev = document.querySelector(".hero .device");
  if (dev) {
    dev.parentElement.classList.add("p3d-hero");
    let a = 0, b = 0, c = 0;
    jobs.push(() => {
      const r = dev.parentElement.getBoundingClientRect(); if (r.bottom < 0) return false;
      const out = clamp((innerHeight * .1 - r.top) / (r.height || 1), 0, 1);
      a += (px - a) * ease(.08); b += (py - b) * ease(.08); c += (out - c) * ease(.18);
      dev.style.transform = `rotateX(${(c * 26 - b * 4).toFixed(2)}deg) rotateY(${(a * 8).toFixed(2)}deg) translateZ(${(-c * 160).toFixed(1)}px)`;
      if (fine) dev.style.setProperty("--lx", (a * 14).toFixed(1) + "px"); if (fine) dev.style.setProperty("--ly", (b * 8).toFixed(1) + "px");
      return Math.abs(px - a) + Math.abs(py - b) > .004 || Math.abs(out - c) > .001;
    });
  }

  /* ---------- 3. cards lean toward the pointer ---------- */
  if (fine) {
    const SEL = ".card,.sup,.step,.plat,.lic-card,.plan";
    let last = null;
    const rest = () => { if (last) { last.classList.remove("lean"); last.style.removeProperty("--rx"); last.style.removeProperty("--ry"); last = null; } };
    document.addEventListener("pointermove", e => {
      const el = e.target.closest ? e.target.closest(SEL) : null;
      if (el !== last) rest();
      if (!el || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, k = clamp(360 / r.width, .45, 1);
      last = el; el.classList.add("lean");
      el.style.setProperty("--ry", (x * 14 * k).toFixed(2) + "deg"); el.style.setProperty("--rx", (-y * 12 * k).toFixed(2) + "deg");
    }, { passive: true });
    root.addEventListener("pointerleave", rest);
  }

  /* ---------- 4. videos and screenshots stand up as they arrive ---------- */
  const up = [...document.querySelectorAll(".vbox, .shots .sh")].map(el => { el.parentElement.classList.add("p3d"); return { el, v: -1 }; });
  if (up.length) jobs.push(() => {
    let more = false;
    const m = up.map(u => u.el.getBoundingClientRect().top);
    up.forEach((u, i) => {
      if (m[i] > innerHeight * 1.3 && u.v === 1) return;
      const want = clamp((m[i] - innerHeight * .45) / (innerHeight * .55), 0, 1);
      if (u.v === want) return;
      if (u.v < 0) u.v = want;
      u.v += (want - u.v) * ease(.2); if (Math.abs(want - u.v) < .004) u.v = want; else more = true;
      u.el.style.rotate = u.v ? `x ${(u.v * 24).toFixed(2)}deg` : "none"; u.el.style.scale = u.v ? (1 - u.v * .07).toFixed(4) : "none";
    });
    return more;
  });
  kick();
}
}
