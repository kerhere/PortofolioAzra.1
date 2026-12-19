/* =========================================================
   APP.JS — logika halaman (animasi, pin horizontal, kursor, isi konten)
   Teks & data ada di data.js; helper & lightbox ada di core.js.
   ========================================================= */
(async () => {
  /* teks utama dari SITE (data.js) */
  if(typeof SITE !== "undefined"){
    const S = SITE, full = S.firstName + " " + S.lastName;
    $("#nameA").textContent = S.firstName;
    $("#nameB").textContent = S.lastName;
    $("#logo").textContent  = S.short || full;
    $("#footName").textContent = full;
    $("#roles").textContent = S.roles;
    $("#lead").textContent  = S.lead;
    $("h1").setAttribute("aria-label", full);
    document.title = full + " — " + S.roles.replace(/ · /g, ", ");
    $("#aboutText").innerHTML = (S.about || []).map((t, i) =>
      `<p class="rv" style="--d:${(i * .1).toFixed(1)}s"></p>`).join("");
    $$("#aboutText p").forEach((p, i) => p.textContent = S.about[i]);
  }

  const vids = await loadVideos();
  const port = vids.filter(v => v.orient === "p");
  const land = vids.filter(v => v.orient !== "p");
  const photos = asImages(PHOTOS), designs = asImages(DESIGNS);
  const all = [...port, ...land, ...photos, ...designs];

  const card = (it, n, cls = "") => {
    const b = document.createElement("button");
    b.className = "card " + cls;
    b.dataset.cur = it.type === "video" ? "Putar" : "Lihat";
    b.setAttribute("aria-label", it.title || (it.type === "video" ? "Putar video " + n : "Lihat gambar " + n));
    b.innerHTML = `<img src="${thumb(it.id, 700)}" alt="${it.title || ""}" loading="lazy" referrerpolicy="no-referrer">`
      + `<span class="n">${pad(n)}</span>` + (it.type === "video" ? `<span class="pl"></span>` : "");
    b.onclick = () => openLightbox(all, all.indexOf(it));
    return b;
  };

  /* isi halaman */
  port.forEach((v, i) => $("#track").appendChild(card(v, i + 1)));
  land.forEach((v, i) => $("#landGrid").appendChild(card(v, i + 1, "clip")));
  photos.forEach((p, i)  => $("#photoGrid").appendChild(card(p, i + 1, "clip")));
  /* atur kotak foto: tinggi baris = lebar kolom, lalu jadikan foto 1 besar & beberapa lebar
     agar tidak ada sel kosong di baris terakhir (hitungan otomatis dari jumlah foto & kolom) */
  function packGrid(grid){
    const cards = Array.from(grid.children), n = cards.length;
    if(!n || !grid.clientWidth) return;
    const cs = getComputedStyle(grid);
    const cols = cs.gridTemplateColumns.split(" ").length;
    const gap = parseFloat(cs.columnGap) || 0;
    grid.style.gridAutoRows = ((grid.clientWidth - (cols - 1) * gap) / cols) + "px";
    const big = cols >= 2 && n >= 3;
    const wide = big ? (cols - ((n + 3) % cols)) % cols : 0;
    cards.forEach((c, i) => {
      c.classList.toggle("big",  big && i === 0);
      c.classList.toggle("wide", big && i >= 1 && i <= wide);
    });
  }
  const pg = $("#photoGrid");
  packGrid(pg);
  if("ResizeObserver" in window) new ResizeObserver(() => packGrid(pg)).observe(pg);
  else addEventListener("resize", () => packGrid(pg));
  designs.forEach((p, i) => $("#designGrid").appendChild(card(p, i + 1, "clip")));
  $$(".clip").forEach((c, i) => c.style.setProperty("--d", ((i % 3) * 0.1) + "s"));

  $("#pc").textContent = port.length; $("#lc").textContent = land.length;
  $("#vcount").textContent = vids.length + " karya";
  $("#phc").textContent = photos.length + " karya"; $("#dc").textContent = designs.length + " karya";
  $("#yr").textContent = new Date().getFullYear();

  /* marquee */
  const words = ["Videografi", "Fotografi", "Editing video", "Desain grafis"];
  const seq = words.map(w => `<b>${w}</b><em>✦</em>`).join("");
  $("#mq").innerHTML = seq + seq + seq + seq;

  /* hero: latar dari video unggulan */
  const feat = await loadFeatured(vids);
  if(feat){
    $("#heroBg").style.backgroundImage = `url(${thumb(feat.id, 1600)})`;
    $("#playFeat").onclick = () => openLightbox([feat], 0);
  }else $("#playFeat").hidden = true;

  /* tentang: foto profil (opsional) */
  if(CFG.profile){
    $("#aboutPh").innerHTML = `<img src="${thumb(CFG.profile, 800)}" alt="Muhammad Azra Pranan" referrerpolicy="no-referrer">`;
    $("#aboutPh").hidden = false;
  }

  /* kontak: tampil hanya kalau CONTACT di data.js diisi */
  const cl = contactLinks();
  $("#clinks").innerHTML = cl.map((c, i) =>
    `<a class="btn ${i ? "ghost" : "main"}" href="${c.href}" target="_blank" rel="noopener">${c.label}</a>`).join("");
  $("#kontak").hidden = !cl.length;
  $("#navContact").hidden = !cl.length;

  reveal(".rv"); reveal(".clip", { threshold: 0.08 });

  /* ---------- scroll horizontal ---------- */
  const pin = $("#pin"), track = $("#track"), barI = $("#barI");
  const desktop = () => innerWidth > 860;
  let dist = 0;
  function measure(){
    if(!desktop()){ pin.style.height = ""; track.style.transform = ""; return; }
    dist = Math.max(0, track.scrollWidth - innerWidth);
    pin.style.height = (dist + innerHeight) + "px";
  }
  function onScroll(){
    /* bar progres atas */
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#prog").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if(!desktop()) return;
    const r = pin.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, pin.offsetHeight - innerHeight)));
    track.style.transform = `translate3d(${-p * dist}px,0,0)`;
    barI.style.transform = `scaleX(${p})`;
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { measure(); onScroll(); });
  addEventListener("load", () => { measure(); onScroll(); });
  /* gambar vertikal memengaruhi lebar track, ukur ulang saat termuat */
  $$("#track img").forEach(im => im.addEventListener("load", () => { measure(); onScroll(); }));
  measure(); onScroll();

  /* ---------- kursor kustom ---------- */
  if(fine && !calm){
    const cur = $("#cur"), t = $("#curT");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; cur.classList.add("on"); });
    (function loop(){ cx = lerp(cx, x, .22); cy = lerp(cy, y, .22); cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", e => {
      const el = e.target.closest("[data-cur]");
      if(el){ t.textContent = el.dataset.cur; cur.classList.add("big"); } else cur.classList.remove("big");
    });
    document.addEventListener("mouseleave", () => cur.classList.remove("on"));
  }else document.body.classList.remove("has-cur");
  /* ---------- latar gradien yang berubah saat scroll ----------
     Tiap bagian punya 3 warna (atas, tengah, bawah gradien). Warna berpindah halus
     ketika bagian berganti. Ubah warna di PALETTE (pakai warna gelap supaya teks tetap terbaca). */
  const PALETTE = {
    hero:    ["#0a0a0a", "#0a0a0a", "#0a0a0a"],
    video:   ["#05141b", "#0b2d38", "#0a1116"],   // biru-hijau tua
    foto:    ["#1b0a15", "#3a1226", "#100a0e"],   // merah anggur
    desain:  ["#0d0a22", "#1f1650", "#0a0a16"],   // indigo
    tentang: ["#08170f", "#16382a", "#09110c"],   // hijau tua
    kontak:  ["#0a0a0a", "#222c0a", "#0a0a0a"]    // zaitun dengan nuansa limau
  };
  (function bgGradient(){
    const fx = $("#bgfx");
    const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const toHex = c => "#" + c.map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
    const pal = k => PALETTE[k].map(hex);
    const anchors = [[".hero", "hero"], ["#video", "video"], ["#foto", "foto"], ["#desain", "desain"], ["#tentang", "tentang"], ["#kontak", "kontak"]]
      .map(([s, k]) => ({ el: $(s), k })).filter(a => a.el && !a.el.hidden);
    let cur = pal(anchors[0].k), target = pal(anchors[0].k), ang = 160, tAng = 160, raf = 0;
    const ease = t => t * t * (3 - 2 * t);

    function aim(){
      const mid = scrollY + innerHeight * 0.5;
      const tops = anchors.map(a => a.el.getBoundingClientRect().top + scrollY);
      let i = 0; while(i < anchors.length - 1 && mid >= tops[i + 1]) i++;
      const n = Math.min(i + 1, anchors.length - 1);
      /* warna bertahan di separuh awal bagian, lalu berpindah ke bagian berikutnya */
      const t = i === n ? 0 : ease(Math.min(1, Math.max(0, ((mid - tops[i]) / ((tops[n] - tops[i]) || 1) - 0.4) / 0.6)));
      const a = pal(anchors[i].k), b = pal(anchors[n].k);
      target = a.map((c, j) => c.map((v, m) => lerp(v, b[j][m], t)));
      tAng = 150 + 60 * (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    }
    function frame(){
      const k = calm ? 1 : 0.08; let moving = false;
      cur = cur.map((c, j) => c.map((v, m) => {
        const x = lerp(v, target[j][m], k);
        if(Math.abs(x - target[j][m]) > 0.4) moving = true;
        return x;
      }));
      ang = lerp(ang, tAng, k);
      fx.style.setProperty("--g1", toHex(cur[0]));
      fx.style.setProperty("--g2", toHex(cur[1]));
      fx.style.setProperty("--g3", toHex(cur[2]));
      fx.style.setProperty("--ang", ang.toFixed(1) + "deg");
      raf = moving ? requestAnimationFrame(frame) : 0;
    }
    const go = () => { aim(); if(!raf) raf = requestAnimationFrame(frame); };
    addEventListener("scroll", go, { passive: true });
    addEventListener("resize", go);
    addEventListener("load", go);
    go();
  })();
})();
