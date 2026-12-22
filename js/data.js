/* =========================================================
   DATA.JS — teks, pengaturan, dan daftar karya. File yang paling sering diubah.
   ========================================================= */

/* ---------- TEKS UTAMA ----------
   Ubah ejaan nama, kalimat pembuka, dan paragraf Tentang di sini.
   Tulis bagian "about" dengan kata-kata Azra sendiri: mulai dari kapan berkarya,
   pernah mengerjakan apa, dan alat apa yang dipakai. */
const SITE = {
  firstName: "Muhammad",                 // baris pertama nama besar
  lastName:  "Azra Pranan",              // baris kedua
  short:     "Azra Pranan",              // nama pendek di menu & footer
  roles:     "Videografer · Fotografer · Editor · Desainer Grafis",
  lead:      "Video, foto, dan desain grafis untuk konten dan promosi, dari pengambilan gambar sampai hasil akhir.",
  about: [
    "Saya Azra, kreator visual yang bekerja di bidang videografi, fotografi, editing video, dan desain grafis.",
    "Saya menangani prosesnya dari awal: merekam atau memotret, menyunting, sampai materi siap dipublikasikan.",
    "Terbuka untuk proyek video, foto, konten media sosial, dan kebutuhan desain."
  ]
};

/* ---------- KONTAK, VIDEO UNGGULAN, FOTO PROFIL ---------- */

/* Kontak. Isi yang ada saja; yang kosong ("") tidak ditampilkan.
   Selama semuanya kosong, menu "Kontak" dan section Kontak disembunyikan.
   email     : "nama@gmail.com"
   whatsapp  : kode negara tanpa + dan tanpa 0 di depan, mis. "6281234567890"
   instagram : username saja tanpa @
   cv        : tautan CV (link Drive "Siapa saja yang memiliki link") */
const CONTACT = {
  email: "Azrasumi7@gmail.com",
  whatsapp: "6287865144624",
  instagram: "https://www.instagram.com/azurawaa/",
  cv: ""
};

/* Video unggulan di bagian atas. Isi ID video terbaik. Kosongkan ("") untuk
   memakai video pertama di daftar VIDEOS. */
const FEATURED = "1bqvj1ZkrgF8SdimieFZpgmcgNKMGRZuz"; // lv_0_20261114120148.mp4

/* Foto Azra untuk bagian Tentang (ID file Drive). Kosongkan ("") kalau belum ada. */
const PROFILE_PHOTO = "";

/* ---------- DAFTAR KARYA ----------
   Tambahkan  title: "Judul"  untuk memberi nama. Judul muncul saat kartu disorot,
   mis. { id: "ABC", title: "Iklan Setiajaya Autocars" }. Tanpa title, kartu tampil polos. */

const VIDEOS = [
  { id: "1a0OJ1q-Uiq_e7UQDWtgNT9ItNCOtaAs1" }, // 1000140951.mp4
  { id: "1ivxJHCgTJLz1m0KtwscqkuMkEyYCX75Z" }, // quality_restoration_20251211175522095.mp4
  { id: "1JaHGddSnz558KmhpnwhDmNo-D3JwOTmr" }, // VID-20251128-WA0020.mp4
  { id: "18CrW203hUd33bvtK0n6oMHbPP98iXWgX" }, // lv_0_20260103153024.mp4
  { id: "1n_MG-SjK1qRgPR3d9fWK-2iaCiyuYHPU", orient: "l" }, // quality_restoration_20260111094217006.mp4
  { id: "1auULyhIxTUNOF9ZhK7Z-RIWk3Rom2-3g" }, // quality_restoration_20251206235051273.mp4
  { id: "1sx2_PbHRcbUMZ6Bn8LGSWF_WhZepUttX" }, // 2025-09-06-213708935.mp4
  { id: "1gCaTWG53BJgQbT8fARwBCSFURwt5X5bL" }, // lv_0_20250423150729 (1).mp4
  { id: "1rE1Qy_njBLJL9KZv27ijpYwdxORp_iyf" }, // VID-20260307-WA0000.mp4
  { id: "1ZxO4FDkMbA2K1IjGESjKOnTPyPMAEksm" }, // VID-20251030-WA0011.mp4
  { id: "1JlkCVIMOixxrZm0ivSMAH2QFxDTmUZUo" }, // lv_0_20260619213530.mp4
  { id: "1G020K3qIjgPGqkBp1wucQ1PNJrbsG50A" }, // VID-20260908-WA0003.mp4
  { id: "1JBCBKqZuC9wNNvgQZ00j1_Om-XOvKEEt" }, // quality_restoration_20260914153010667.mp4
  { id: "1bqvj1ZkrgF8SdimieFZpgmcgNKMGRZuz" }, // lv_0_20261114120148.mp4
  { id: "1OpXBAcs-j5qmJyj9ilBc_9kgwkL0agdD" }, // lv_0_20261117152236.mp4
  { id: "1McFA6ax1mnOk5LmTGGBuq0Ap4GwcI7Uj", orient: "p" }, // IMG_0815.MOV (portrait)
  { id: "1kwVN66QVHIl8f_q7y2no4w2YVQoJfSiH" }, // lv_0_20261207212516.mp4
  { id: "1bYt009wG0qFyk7xU_axYnkAmyiowgPtA" }  // lv_0_20261210182327.mp4
];

const PHOTOS = [
  { id: "1sn8KcjDSOg2FWglqpw_u02JSaM1Ixv6K" }, // 1_20261215_150631_0000.png
  { id: "16rI2ys01kR26x5ekC6KGRglZHtf9Wm5-" }, // 2_20261215_150631_0001.png
  { id: "17VaCjvF45vT4PlqEm4xgtrJjetnbIn69" }, // 4_20261215_150631_0003.png
  { id: "1Eig0n5bQ13DHolff0o0mbofEV9w4iO04" }, // 6_20261215_150631_0004.png
  { id: "1VijUmCt0dqX25zu_JqQKayNBfQrnBKOk" }, // IMG_0166.jpg
  { id: "1OCO4qytjs8_y3FrQjnpPF2g-x9hrbQFo" }, // IMG_0167.jpg
  { id: "1x8r53Ycg4MOhEsYDsOqj76PxU5KAPNJ5" }, // IMG_0169.jpg
  { id: "1MpL1gPPXti5Iq6PycNEpe6_2sFrmHslm" }, // IMG_0171 (1).jpg
  { id: "1aUSTQ-1B2RWk9ZRgO0iHNAPvUG525zTJ" }, // IMG_0174.jpg
  { id: "1deWtSA84bALX7V9IkFRYs2lLxsEPaHFC" }  // IMG_0182.jpg
];

const DESIGNS = [
  { id: "1HMLTbICYZg0ubo6ZMUpQVNzxwaZn-VV2" }, // B_20260614_150643_0000.png
  { id: "1Bea3jFiP_oAkyVAGcZNRYh2Atqu-1PLM" }, // B_20260614_150725_0000.png
  { id: "1yyMZQ8isf_mBTOoa3_gO4320LENkKeHp" }  // B_20260614_150803_0000.png
];
