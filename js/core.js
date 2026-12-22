/* =========================================================
   CORE.JS — bagian bersama untuk semua desain preview
   (alamat Drive, deteksi vertikal/horizontal, lightbox, helper animasi)
   Biasanya tidak perlu diubah. Data ada di data.js.
   ========================================================= */

const thumb   = (id, w) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
const preview = id => `https://drive.google.com/file/d/${id}/preview`;
const openUrl = id => `https://drive.google.com/file/d/${id}/view`;

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const pad = n => String(n).padStart(2, "0");
const lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer:fine)").matches;

/* Pengaturan opsional dari data.js */
const CFG = {
  contact:  typeof CONTACT       !== "undefined" ? CONTACT       : {},
  featured: typeof FEATURED      !== "undefined" ? FEATURED      : "",
  profile:  typeof PROFILE_PHOTO !== "undefined" ? PROFILE_PHOTO : ""
};

/* ---------- Data ---------- */
function probe(id){
  return new Promise(res => {
    const im = new Image();
    im.referrerPolicy = "no-referrer";
    im.onload  = () => res(im.naturalHeight > im.naturalWidth ? "p" : "l");
    im.onerror = () => res("l");
    im.src = thumb(id, 320);
  });
}
async function loadVideos(){
  const o = await Promise.all(VIDEOS.map(v => v.orient || probe(v.id)));
  return VIDEOS.map((v, i) => ({ ...v, type: "video", orient: o[i] }));
}
const asImages = list => list.map(x => ({ ...x, type: "image" }));

/* Video unggulan: cari di daftar, kalau tidak ada tebak orientasinya */
async function loadFeatured(vids){
  const id = CFG.featured || (vids[0] && vids[0].id);
  if(!id) return null;
  return vids.find(v => v.id === id) || { id, type: "video", orient: await probe(id) };
}

/* Daftar kontak yang terisi → [{label, href}] */
function contactLinks(){
  const c = CFG.contact, out = [];
  if(c.email)     out.push({ label: "Email",    href: "mailto:" + c.email });
  if(c.whatsapp)  out.push({ label: "WhatsApp", href: "https://wa.me/" + c.whatsapp.replace(/\D/g, "") });
  if(c.instagram) out.push({ label: "Instagram", href: /^https?:/i.test(c.instagram) ? c.instagram : "https://instagram.com/" + c.instagram.replace(/^@/, "") });
  if(c.cv)        out.push({ label: "Unduh CV", href: c.cv });
  return out;
}

/* ---------- Animasi bantu ---------- */
/* Tambahkan class "in" ketika elemen masuk layar */
function reveal(sel, opts = {}){
  const els = $$(sel);
  if(!("IntersectionObserver" in window) || calm){ els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: opts.threshold ?? 0.12, rootMargin: opts.margin || "0px 0px -6% 0px" });
  els.forEach(e => io.observe(e));
}
/* Hitung naik angka */
function counters(sel = "[data-count]"){
  const run = el => {
    const to = +el.dataset.count, t0 = performance.now(), d = 1400;
    const tick = t => {
      const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e);
      if(p < 1) requestAnimationFrame(tick);
    };
    calm ? (el.textContent = to) : requestAnimationFrame(tick);
  };
  const els = $$(sel);
  if(!("IntersectionObserver" in window)){ els.forEach(run); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting){ run(e.target); io.unobserve(e.target); }
  }), { threshold: 0.5 });
  els.forEach(e => io.observe(e));
}

/* ---------- Lightbox ---------- */
(function(){
  const css = document.createElement("style");
  css.textContent = `
  #lb{position:fixed;inset:0;background:rgba(8,8,8,.96);display:none;align-items:center;justify-content:center;z-index:9999;padding:20px;opacity:0;transition:opacity .25s}
  #lb.open{display:flex}#lb.vis{opacity:1}
  #lb .stage{width:min(1200px,100%);max-height:100%;display:flex;flex-direction:column;align-items:center;gap:12px}
  #lb #lbMedia{width:100%;display:flex;justify-content:center}
  #lb img{max-width:100%;max-height:82vh;border-radius:6px;background:#000}
  #lb iframe{border:0;border-radius:6px;background:#000}
  #lb iframe.l{width:min(100%,calc(82vh * 16 / 9));aspect-ratio:16/9}
  #lb iframe.p{width:min(100%,calc(82vh * 9 / 16));aspect-ratio:9/16}
  #lb .title{color:#b5b3ad;font:400 .92rem/1.4 system-ui,sans-serif;text-align:center}
  #lb .title a{color:#fff;margin-left:10px;opacity:.7}
  #lb button{position:absolute;background:rgba(255,255,255,.09);border:0;color:#fff;font-size:1.6rem;width:46px;height:46px;border-radius:50%;cursor:pointer;transition:background .2s}
  #lb button:hover{background:rgba(255,255,255,.2)}
  #lb .x{top:16px;right:16px}#lb .prev{left:16px;top:50%}#lb .next{right:16px;top:50%}
  @media(max-width:600px){#lb .prev,#lb .next{top:auto;bottom:16px}}`;
  document.head.appendChild(css);

  const box = document.createElement("div");
  box.id = "lb";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML = `<button class="x" aria-label="Tutup">×</button><button class="prev" aria-label="Sebelumnya">‹</button><button class="next" aria-label="Berikutnya">›</button><div class="stage"><div id="lbMedia"></div><div class="title" id="lbTitle"></div></div>`;
  document.body.appendChild(box);

  let list = [], cur = 0;
  const media = $("#lbMedia"), title = $("#lbTitle");

  function show(i){
    cur = (i + list.length) % list.length;
    const d = list[cur];
    media.innerHTML = "";
    let el;
    if(d.type === "video"){
      el = document.createElement("iframe");
      el.src = preview(d.id);
      el.className = d.orient === "p" ? "p" : "l";
      el.allow = "autoplay; fullscreen";
      el.allowFullscreen = true;
      el.title = d.title || "Video";
    }else{
      el = document.createElement("img");
      el.src = thumb(d.id, 2000);
      el.alt = d.title || "";
      el.referrerPolicy = "no-referrer";
    }
    media.appendChild(el);
    title.textContent = d.title || "";
    const a = document.createElement("a");
    a.href = openUrl(d.id); a.target = "_blank"; a.rel = "noopener"; a.textContent = "Buka di Drive ↗";
    title.appendChild(a);
  }
  window.openLightbox = (items, i = 0) => {
    list = items; show(i);
    box.classList.add("open");
    requestAnimationFrame(() => box.classList.add("vis"));
    document.body.style.overflow = "hidden";
  };
  function close(){
    box.classList.remove("vis");
    setTimeout(() => { box.classList.remove("open"); media.innerHTML = ""; }, 200);
    document.body.style.overflow = "";
  }
  $(".x", box).onclick = close;
  $(".prev", box).onclick = () => show(cur - 1);
  $(".next", box).onclick = () => show(cur + 1);
  box.addEventListener("click", e => { if(e.target === box) close(); });
  document.addEventListener("keydown", e => {
    if(!box.classList.contains("open")) return;
    if(e.key === "Escape") close();
    if(e.key === "ArrowLeft")  show(cur - 1);
    if(e.key === "ArrowRight") show(cur + 1);
  });
})();
