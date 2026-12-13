// Light ambient embers: few particles, pre-drawn sprite, ~30fps, paused when off-screen/hidden.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.getElementById("fx"), x = c.getContext("2d");
  let W, H;
  const resize = () => { W = innerWidth; H = innerHeight; c.width = W; c.height = H; };
  resize(); addEventListener("resize", resize);

  // one small glowing dot drawn once, then reused
  const sp = document.createElement("canvas"); sp.width = sp.height = 16;
  const sx = sp.getContext("2d"), g = sx.createRadialGradient(8, 8, 0, 8, 8, 8);
  g.addColorStop(0, "rgba(255,220,150,1)"); g.addColorStop(.35, "rgba(255,160,40,.7)"); g.addColorStop(1, "rgba(255,120,20,0)");
  sx.fillStyle = g; sx.fillRect(0, 0, 16, 16);

  const N = W < 700 ? 16 : 30;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ember = (init) => ({ x: rnd(0, W), y: init ? rnd(0, H) : H + 10, s: rnd(4, 9), vy: rnd(.4, 1.1), ph: rnd(0, 6.28), a: rnd(.25, .6) });
  const E = Array.from({ length: N }, () => ember(true));

  let last = 0, t = 0, visible = true, running = true;
  document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(loop); });
  // only animate while the hero area (first screen) is on screen — the rest of the page stays static
  const hero = document.getElementById("hero");
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; c.style.opacity = visible ? 1 : 0; if (visible && running) requestAnimationFrame(loop); }).observe(hero);

  function loop(now) {
    if (!running || !visible) return;
    if (now - last > 33) {           // ~30fps
      last = now; t++;
      x.clearRect(0, 0, W, H);
      for (const e of E) {
        e.y -= e.vy; e.x += Math.sin(t / 30 + e.ph) * .35;
        if (e.y < -10) Object.assign(e, ember(false));
        x.globalAlpha = e.a * (.6 + .4 * Math.sin(t / 6 + e.ph));
        x.drawImage(sp, e.x, e.y, e.s, e.s);
      }
      x.globalAlpha = 1;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // soft lantern light follows the pointer inside the hero (desktop only)
  const lan = document.getElementById("lantern");
  if (hero && lan && matchMedia("(hover:hover)").matches) {
    let raf = 0, px = 0, py = 0;
    hero.addEventListener("pointermove", e => {
      px = e.clientX; py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; const r = hero.getBoundingClientRect();
        lan.style.setProperty("--lx", ((px - r.left) / r.width * 100) + "%");
        lan.style.setProperty("--ly", ((py - r.top) / r.height * 100) + "%"); });
    }, { passive: true });
  }
})();
