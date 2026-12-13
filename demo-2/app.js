(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const G = "https://lh3.googleusercontent.com/gps-";
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isNonVeg = n => /chicken|egg/i.test(n);

  /* ---------- flatten menu ---------- */
  const ITEMS = [];
  MENU.forEach((c, ci) => c.groups.forEach(g => g.items.forEach(([name, price, note]) =>
    ITEMS.push({ ci, cat: c.cat, sub: g.sub, name, price, note, nv: isNonVeg(name) }))));
  $("#menuCount").textContent = ITEMS.length;

  /* ---------- specials ---------- */
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
  $("#specGrid").innerHTML = ITEMS.filter(i => /^Halloween Special/i.test(i.name)).map((i, k) =>
    `<article class="spec reveal" style="transition-delay:${k * 60}ms"><span class="no">${roman[k]}</span>
     <div><h3>${esc(i.name.replace(/ \[9 inches\]/, ""))}</h3><span class="tag">${esc(i.cat)}${/9 inches/.test(i.name) ? " · 9 inch" : ""}</span></div><p>₹${i.price}</p></article>`).join("");

  /* ---------- menu render ---------- */
  const state = { q: "", diet: "all", cat: -1 };
  const openCats = new Set();
  const cats = $("#cats");
  cats.innerHTML = `<button class="on" data-c="-1">Everything</button>` +
    MENU.map((c, i) => `<button data-c="${i}">${esc(c.cat)}</button>`).join("");

  const hl = (t, q) => {
    const s = esc(t);
    if (!q) return s;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return s.replace(re, "<mark>$1</mark>");
  };

  function render() {
    const q = state.q.trim().toLowerCase();
    let html = "", shown = 0;
    MENU.forEach((c, ci) => {
      if (state.cat !== -1 && state.cat !== ci) return;
      let catHtml = "", catN = 0;
      c.groups.forEach(g => {
        const rows = g.items.map(([name, price, note]) => ({ name, price, note, nv: isNonVeg(name) }))
          .filter(i => (state.diet === "all" || (state.diet === "veg" ? !i.nv : i.nv)) &&
            (!q || i.name.toLowerCase().includes(q) || g.sub.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q)));
        if (!rows.length) return;
        catN += rows.length;
        const sub = g.sub !== c.cat ? `<p class="m-sub">${esc(g.sub)}</p>` : "";
        catHtml += sub + `<div class="m-list">` + rows.map(i =>
          `<div class="m-item"><span class="${i.nv ? "ndot" : "vdot"}" title="${i.nv ? "Egg / Chicken" : "Veg"}"></span>
           <span class="nm">${hl(i.name, q)}${/^Halloween Special/i.test(i.name) ? `<span class="sig">Signature</span>` : ""}${i.note ? `<small>${esc(i.note)}</small>` : ""}</span><span class="dots"></span><span class="pr">₹${i.price}</span></div>`).join("") + `</div>`;
      });
      if (!catN) return;
      shown += catN;
      const isOpen = !!q || state.cat !== -1 || openCats.has(ci);
      html += `<div class="m-cat${isOpen ? " open" : ""}" id="cat-${ci}" data-ci="${ci}"><h3 role="button" tabindex="0" aria-expanded="${isOpen}"><span class="ix">${String(ci + 1).padStart(2, "0")}</span><span class="cn">${esc(c.cat)}</span><span class="n">${catN} item${catN === 1 ? "" : "s"}</span><span class="chev" aria-hidden="true"></span></h3><div class="m-body">${catHtml}</div></div>`;
    });
    $("#menuBody").innerHTML = html;
    $("#empty").hidden = shown > 0;
  }
  render();

  // tap a category heading to open / close it
  const toggleCat = h => {
    const box = h.closest(".m-cat"), ci = +box.dataset.ci, open = !box.classList.contains("open");
    box.classList.toggle("open", open); h.setAttribute("aria-expanded", open);
    open ? openCats.add(ci) : openCats.delete(ci);
    if (open) { const r = h.getBoundingClientRect(); if (r.top < 140) scrollBy({ top: r.top - 150, behavior: "smooth" }); }
  };
  $("#menuBody").addEventListener("click", e => { const h = e.target.closest(".m-cat>h3"); if (h) toggleCat(h); });
  $("#menuBody").addEventListener("keydown", e => { const h = e.target.closest(".m-cat>h3"); if (h && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleCat(h); } });

  let t;
  $("#q").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value; render(); }, 120); });
  $$(".diet button").forEach(b => b.addEventListener("click", () => {
    $$(".diet button").forEach(x => x.classList.toggle("on", x === b));
    state.diet = b.dataset.diet; render();
  }));
  cats.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", cats).forEach(x => x.classList.toggle("on", x === b));
    state.cat = +b.dataset.c; render();
    b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    const top = $("#menuTools").getBoundingClientRect();
    if (top.top > 120 || top.top < 0) $("#menu").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- gallery ---------- */
  const PICS = [
    ["cs-s/ANWiy9StbPik92_ScMe43d-CJBG0PwtJQJAYavCAFC3-GtAMbqDxBrFZXq0seVps4G7tGd9pYdMPWxiWf4ACjqY-vfbuub0phv3Y0GTVxTdmOhQqAunjWlVMKTTc0NAJdXmNPQt__GKGEQ", "The pumpkin wall & neon lounge", "w"],
    ["cs-s/ANWiy9Qpfww8RBlxB075xhmQTwFg_BEnU_0r_tmH7h1mkY5W6ZblbFkXNqbi73nzlSBlEXYOsgGoS4RHa0uw0YLLOaSMTvPa4o-TDPwdqhP5b_eEgH3JdLaoDFLVQqqiKCi3qm_3PHA7mw", "Glowing umbrella ceiling", "t"],
    ["proxy/ALd4DhGCERMv91mOAESk9Y7E-Jss-oAs5MlVtLRVkrpmjtT2pI7LE2_0GElgMpKIUvwRPfvjVStmMttHgpeWhPiHlxPykJ6tqTx6KPGRXZorFhnm85XFIDr4lb5C8aJ79rcwsq_9nr9wgihbq4TfX35Sa2AMKxfgJ5k9jD7q8_j8amXfvJljGu6R0OmC", "Indo-Chinese starter", ""],
    ["cs-s/ANWiy9SNq4EJQy27if7xrGP4SsGySdKVtpTXXomWjZZUFQX9fvpe_dfiLJJoS3-6q-izk-t_bplO5dG-IGWQGRPA6xZFGSzrR9EJV082CzNz9aCvRhxP-wSssVQE2qRSwAYsKU4SEM_RKg", "Noodles, served hot", ""],
    ["cs-s/ANWiy9QpROyAwlqSm3rSyvqMEhr9okkmFFkdKkQlSqsXjKusb3hYute__QZaluhfDa4J2ams_lSnU2pYIrmEsjju57AlbKvt2somyXqLzIdKw5Aj3c_5k_dPJ_2yWak2Pw4_on_jVhiX", "The Joker wall", "t"],
    ["proxy/ALd4DhFt_Y9y4XSPsV20abhxc4DoBSLZwTwCcfChA-x_ck0lDJuht913vMB8z_xJLMVDMknzBM-8H5YVOrJagU01IIdErZ5zwyInX2iXuy9Dyn1Gra0b-Y9i8yBmoXbcWvakU9gJWpK5Pvz_Z6_F8DAjEmv7xqTofx7A2eVMgx5SFdtB9DgDco7Br_r2", "Noodles from the wok", ""],
    ["cs-s/ANWiy9RdLIYMCF9zHgybcC5afGXbGZ3ZJZzX0N0hLpbY6r2_uW4Ixjr0vvBJTvGz3dhINf7VhZVZCBxljLvDwS-CFdUfUasrb_hyhPXCO806qA-xNHvD08gDYy-B0K84dANjd3iXs0Pi", "Find us at Lal Gulab Tower", "w"]
  ].map(([p, cap, cls]) => ({ src: G + p, cap, cls }));
  $("#gGrid").innerHTML = PICS.map((p, i) =>
    `<figure class="${p.cls} reveal" data-i="${i}"><img loading="lazy" src="${p.src}=w${p.cls === "w" ? 1000 : 600}-h${p.cls ? 800 : 500}-k-no" alt="${esc(p.cap)}"><figcaption>${esc(p.cap)}</figcaption></figure>`).join("");

  const lb = $("#lb"), lbImg = $("img", lb), lbCap = $(".lb-c", lb); let cur = 0;
  const show = i => { cur = (i + PICS.length) % PICS.length; lbImg.src = PICS[cur].src + "=w1600-h1200-k-no"; lbImg.alt = PICS[cur].cap; lbCap.textContent = PICS[cur].cap; lb.hidden = false; };
  $("#gGrid").addEventListener("click", e => { const f = e.target.closest("figure"); if (f) show(+f.dataset.i); });
  $(".lb-x", lb).onclick = () => lb.hidden = true;
  $(".lb-p", lb).onclick = () => show(cur - 1);
  $(".lb-n", lb).onclick = () => show(cur + 1);
  lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
  addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });

  /* ---------- hours + live status (IST) ---------- */
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ist = new Date(Date.now() + (new Date().getTimezoneOffset() + 330) * 60000);
  const today = ist.getDay(), mins = ist.getHours() * 60 + ist.getMinutes();
  $("#hours").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<li class="${d === today ? "today" : ""}"><span>${days[d]}</span><span>11:00 AM – 10:30 PM</span></li>`).join("");
  const open = mins >= 660 && mins < 1350;
  const badge = $("#openBadge"), dot = $("#liveDot");
  badge.textContent = open ? "Open now" : "Closed now"; badge.className = "badge " + (open ? "open" : "closed");
  dot.className = "live-dot " + (open ? "open" : "closed");
  $("#liveText").textContent = open ? `Open now · closes 10:30 PM` : `Closed · opens 11 AM`;
  $("#yr").textContent = ist.getFullYear();

  /* ---------- nav ---------- */
  const nav = $(".nav"), burger = $("#burger");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  $$("#links a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.01, rootMargin: "0px 0px -20px 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- cursor glow ---------- */
  const glow = $(".glow-cursor");
  if (matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
})();
