#!/usr/bin/env node
// Ambil foto dari internet untuk satu video: unduh, kecilkan, simpan di public/<Nama>/, catat sumbernya di script.md.
//
//   npm run foto:ambil -- <Nama> --cari "teropong bintang Bosscha" [--hasil 8]      daftar kandidat Wikimedia Commons
//   npm run foto:ambil -- <Nama> --cari "..." --pilih 2 [--nama kubah]               unduh kandidat nomor 2
//   npm run foto:ambil -- <Nama> <url> [--nama kubah] [--paham-risiko]               unduh dari url (gambar atau halaman)
//
// Bawaan hanya menerima sumber berlisensi bebas (Wikimedia Commons, Unsplash, Pexels, Pixabay, NASA). Url lain
// ditolak kecuali --paham-risiko; fotonya lalu dicatat "hak cipta belum dicek". Butuh ImageMagick (`magick`).
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const UA = "edumotion-foto/1.0 (alat internal pembuatan video edukasi)";
const BEBAS = ["upload.wikimedia.org", "commons.wikimedia.org", "images.unsplash.com", "unsplash.com", "images.pexels.com", "www.pexels.com", "pixabay.com", "cdn.pixabay.com", "images-assets.nasa.gov", "images.nasa.gov", "www.nasa.gov", "science.nasa.gov"];
const LEBAR_MAKS = 1200;
const MAKS_BYTE = 20 * 1024 * 1024;

const gagal = (pesan) => {
  console.error(`foto-ambil: ${pesan}`);
  process.exit(1);
};

// Argumen: posisional dan flag (--cari "x", --paham-risiko).
const args = process.argv.slice(2);
const flag = (nama) => {
  const i = args.indexOf(`--${nama}`);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, v && !v.startsWith("--") ? 2 : 1);
  return v && !v.startsWith("--") ? v : true;
};
const cari = flag("cari");
const pilih = flag("pilih");
const hasil = Number(flag("hasil") ?? 8);
const nama = flag("nama");
const paham = flag("paham-risiko") === true;
const [video, url] = args;
if (!video || (!url && !cari)) gagal('pakai: npm run foto:ambil -- <NamaVideo> (<url> | --cari "kata kunci" [--pilih n]) [--nama berkas] [--paham-risiko]');
const videoDir = join(ROOT, "src/videos", video);
if (!existsSync(videoDir)) gagal(`video ${video} tidak ada di src/videos`);

const host = (u) => new URL(u).hostname;
const bebas = (u) => BEBAS.some((h) => host(u) === h);
const bersih = (s) => String(s ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

async function ambil(u) {
  const r = await fetch(u, { headers: { "user-agent": UA }, redirect: "follow" });
  if (!r.ok) gagal(`${u} -> HTTP ${r.status}`);
  return r;
}

// Cari di Wikimedia Commons (namespace berkas); hanya gambar raster/JPEG/PNG/WebP.
async function cariCommons(kata) {
  const q = new URLSearchParams({ action: "query", format: "json", generator: "search", gsrnamespace: "6", gsrsearch: `${kata} filetype:bitmap`, gsrlimit: String(hasil), prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: String(LEBAR_MAKS) });
  const data = await (await ambil(`https://commons.wikimedia.org/w/api.php?${q}`)).json();
  return Object.values(data.query?.pages ?? {})
    .sort((a, b) => a.index - b.index)
    .map((p) => {
      const i = p.imageinfo?.[0];
      const m = i?.extmetadata ?? {};
      return { judul: p.title.replace(/^File:/, ""), url: i?.thumburl ?? i?.url, halaman: i?.descriptionurl, lisensi: bersih(m.LicenseShortName?.value) || "tidak diketahui", pembuat: bersih(m.Artist?.value) || "tidak diketahui", lebar: i?.width, tinggi: i?.height };
    })
    .filter((k) => k.url);
}

// Halaman HTML (artikel) -> gambar utamanya lewat og:image.
async function ogImage(u) {
  const html = await (await ambil(u)).text();
  const m = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ?? html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
  if (!m) gagal(`tidak menemukan og:image di ${u}; beri url gambar langsung`);
  return new URL(m[1].replace(/&amp;/g, "&"), u).href;
}

let sumber; // { url, halaman, judul, lisensi, pembuat }
if (cari) {
  const daftar = await cariCommons(cari);
  if (!daftar.length) gagal(`Commons tidak punya hasil untuk "${cari}"`);
  if (!pilih) {
    daftar.forEach((k, i) => console.log(`${i + 1}. ${k.judul}\n   ${k.lebar}x${k.tinggi} | ${k.lisensi} | ${k.pembuat}\n   ${k.halaman}`));
    console.log(`\nPilih satu: npm run foto:ambil -- ${video} --cari "${cari}" --pilih <nomor> [--nama berkas]`);
    process.exit(0);
  }
  const k = daftar[Number(pilih) - 1];
  if (!k) gagal(`nomor ${pilih} tidak ada (1-${daftar.length})`);
  sumber = { url: k.url, halaman: k.halaman, judul: k.judul, lisensi: k.lisensi, pembuat: k.pembuat };
} else {
  let u = url;
  if (!/^https?:\/\//.test(u)) gagal("url harus diawali http:// atau https://");
  if (!bebas(u) && !paham) gagal(`${host(u)} bukan sumber berlisensi bebas (Wikimedia Commons, Unsplash, Pexels, Pixabay, NASA). Cari lewat --cari, atau tambah --paham-risiko bila kamu yang menanggung hak ciptanya.`);
  const r = await ambil(u);
  if ((r.headers.get("content-type") ?? "").includes("text/html")) {
    u = await ogImage(u);
    if (!bebas(u) && !paham) gagal(`gambar utama halaman itu ada di ${host(u)}, bukan sumber berlisensi bebas; tambah --paham-risiko bila perlu`);
  }
  sumber = { url: u, halaman: url, judul: url, lisensi: bebas(u) ? "lisensi bebas (cek halaman sumber)" : "hak cipta belum dicek", pembuat: "tidak diketahui" };
}

// Unduh ke berkas sementara, lalu kecilkan dan ubah ke webp.
const tmpDir = join(ROOT, "out/foto-tmp");
mkdirSync(tmpDir, { recursive: true });
const mentah = join(tmpDir, `${video}-${Date.now()}`);
const res = await ambil(sumber.url);
if (!(res.headers.get("content-type") ?? "").startsWith("image/")) gagal(`${sumber.url} bukan gambar (${res.headers.get("content-type")})`);
const buf = Buffer.from(await res.arrayBuffer());
if (buf.length > MAKS_BYTE) gagal(`gambar ${(buf.length / 1048576).toFixed(1)} MB, melebihi 20 MB`);
writeFileSync(mentah, buf);

const slug = (nama ?? bersih(sumber.judul).replace(/\.[a-z]+$/i, "")).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "foto";
const outDir = join(ROOT, "public", video);
mkdirSync(outDir, { recursive: true });
const berkas = `${video}/${slug}.webp`;
const keluar = join(ROOT, "public", berkas);
if (existsSync(keluar)) gagal(`public/${berkas} sudah ada; pilih --nama lain atau hapus dulu`);
try {
  execFileSync("magick", [mentah, "-auto-orient", "-resize", `${LEBAR_MAKS}x${LEBAR_MAKS}>`, "-strip", "-quality", "82", keluar], { stdio: "pipe" });
} catch (e) {
  gagal(`ImageMagick gagal (${e.message.split("\n")[0]}); pasang dengan: brew install imagemagick`);
}
const [w, h] = execFileSync("magick", ["identify", "-format", "%w %h", keluar]).toString().trim().split(" ").map(Number);
const rasio = Number((h / w).toFixed(3));

// Catat sumber di script.md (bagian "Sumber foto"; dibuat bila belum ada).
const tanggal = new Date().toISOString().slice(0, 10);
const catatan = `- \`public/${berkas}\` (${w}x${h}): ${sumber.judul}. Sumber: ${sumber.halaman}. Lisensi: ${sumber.lisensi}. Pembuat: ${sumber.pembuat}. Diambil ${tanggal}.${sumber.lisensi.startsWith("hak cipta") ? " Hak cipta belum dicek." : ""}\n`;
const naskah = join(videoDir, "script.md");
if (!existsSync(naskah)) gagal("script.md tidak ada");
const isi = readFileSync(naskah, "utf8");
if (/^## Sumber foto/m.test(isi)) {
  // sisipkan di akhir bagian itu: sebelum judul "## " berikutnya, atau di akhir berkas
  const mulai = isi.search(/^## Sumber foto/m);
  const sisa = isi.slice(mulai + 3);
  const berikut = sisa.search(/^## /m);
  const akhir = berikut < 0 ? isi.length : mulai + 3 + berikut;
  writeFileSync(naskah, `${isi.slice(0, akhir).replace(/\n*$/, "\n")}${catatan}${akhir < isi.length ? "\n" : ""}${isi.slice(akhir)}`);
} else {
  appendFileSync(naskah, `${isi.endsWith("\n") ? "" : "\n"}\n## Sumber foto\n${catatan}`);
}

console.log(`Tersimpan: public/${berkas} (${w}x${h}, ${(statSync(keluar).size / 1024).toFixed(0)} KB)`);
console.log(`Lisensi: ${sumber.lisensi} | Pembuat: ${sumber.pembuat}`);
console.log(`Tercatat di src/videos/${video}/script.md\n`);
console.log(`<FotoPin berkas="${berkas}" cx={540} cy={900} lebar={780} rasio={${rasio}} mulai={at("kata")} />`);
