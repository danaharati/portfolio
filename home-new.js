/* New home page: cursor trail, HELLO wave, dark↔light scroll transitions */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hero = document.querySelector(".hero--home");
  if (!hero) return;

  /* ---- 1. thin smooth purple trail ---- */
  var cv = hero.querySelector(".trail");
  if (false && cv && fine && !reduce) {
    var ctx = cv.getContext("2d"), pts = [], dpr = 1, W = 0, H = 0, LIFE = 750, running = false;
    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size(); addEventListener("resize", size);
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
      if (!running) { running = true; requestAnimationFrame(draw); }
    });
    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      if (pts.length > 2) {
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        var wScale = W / 1920;
        for (var i = 1; i < pts.length - 1; i++) {
          var a = pts[i - 1], b = pts[i], c = pts[i + 1];
          var age = 1 - (now - b.t) / LIFE;            /* 1 new → 0 old */
          ctx.strokeStyle = "rgba(151,71,255," + (age * 0.6).toFixed(3) + ")";
          ctx.lineWidth = Math.max(0.6, (6 + age * 26) * Math.max(0.6, wScale));
          ctx.beginPath();
          ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
          ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
          ctx.stroke();
        }
      }
      if (pts.length) requestAnimationFrame(draw); else { running = false; ctx.clearRect(0, 0, W, H); }
    }
  }

  /* ---- 2. HELLO: gentle wave while hovered ---- */
  var hello = document.getElementById("hello");
  var turb = document.getElementById("wave-turb"), disp = document.getElementById("wave-disp");
  if (false && hello && turb && disp && fine && !reduce) {
    var amp = 0, target = 0, ph = 0, on = false, MAX = 40;
    hello.style.pointerEvents = "auto";
    hello.addEventListener("pointerenter", function () { target = MAX; kick(); });
    hello.addEventListener("pointerleave", function () { target = 0; kick(); });
    function kick() { if (!on) { on = true; requestAnimationFrame(step); } }
    function step() {
      amp += (target - amp) * 0.08;
      ph += 0.012;
      var u = innerWidth / 1920;
      turb.setAttribute("baseFrequency", (0.0042 + Math.sin(ph) * 0.0009).toFixed(5) + " " + (0.014 + Math.cos(ph * 1.3) * 0.003).toFixed(5));
      disp.setAttribute("scale", (amp * u).toFixed(2));
      if (target === 0 && amp < 0.05) { disp.setAttribute("scale", "0"); on = false; return; }
      requestAnimationFrame(step);
    }
  }

  /* ---- 3. dark ↔ light transitions, linked to scroll ---- */
  if (reduce) return;
  var sheet = document.querySelector(".sheet"), foot = document.querySelector(".footer--home");
  var ticking = false;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t * t * (3 - 2 * t); }
  function update() {
    ticking = false;
    var m = innerWidth <= 800, u = innerWidth / (m ? 390 : 1920), vh = innerHeight;
    var maxIn = (m ? 24 : 110) * u;
    var hh = hero.offsetHeight, y = Math.max(0, scrollY);
    /* the navy hero stays put behind; the light sheet starts narrower and grows to full width as it slides over it */
    var p = ease(clamp(y / (hh * 0.8)));
    hero.style.visibility = y > hh * 0.85 ? "hidden" : "visible";   /* fully covered: nothing of it may peek out at the sides */
    var fr = foot.getBoundingClientRect();
    var q = ease(clamp((vh - fr.top) / vh));   /* footer rising: sheet narrows again */
    sheet.style.setProperty("--inset", (maxIn * Math.max(1 - p, q)).toFixed(1) + "px");
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();

/* split link labels into letters for the roll-up hover */
(function () {
  document.querySelectorAll(".flinks a, .hero--home .nav a").forEach(function (a) {
    var t = a.textContent, w = document.createElement("span");
    w.className = "roll"; w.setAttribute("aria-hidden", "true");
    a.setAttribute("aria-label", t);
    t.split("").forEach(function (ch, i) {
      var s = document.createElement("span"); s.className = "rl"; s.style.setProperty("--i", i);
      var c = ch === " " ? " " : ch;
      s.innerHTML = "<i></i><i></i>"; s.children[0].textContent = c; s.children[1].textContent = c;
      w.appendChild(s);
    });
    a.textContent = ""; a.appendChild(w);
  });
})();
