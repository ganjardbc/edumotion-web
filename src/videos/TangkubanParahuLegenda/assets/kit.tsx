// Kit TangkubanParahuLegenda (paper-cut-3d, gaya poster). Semua lapis digambar dalam PIKSEL LAYAR (1080×1920, y ke bawah) supaya bisa
// dicocokkan langsung dengan storyboard acuan (assets/referensi/), lalu dipetakan ke meter kotak 3D: x_m = (X-540)/3000, y_m = (960-Y)/3000.
// Dunia legenda = tangga `hutan`; dunia sains = `sains`; Kunci = `kunci` (semua di src/paper-cut/palette.ts).
import type React from "react";
import { KOTAK, TANGGA, WARNA } from "../../../paper-cut/palette";
import type { Ctx2D } from "../../../paper-cut/three/bahan";
import { Lembar } from "../../../paper-cut/three/objek3d";

export { KOTAK, TANGGA, WARNA };
export type { Ctx2D };
// Kamera: fov 26°, jarak 1,2 m (dolly 0). Piksel layar per meter bergantung kedalaman z, jadi tiap lapis memakai skalanya sendiri
// supaya gambar dalam piksel layar jatuh tepat di piksel itu (dolly masuk lalu sedikit memperbesar semuanya).
const TAN = Math.tan((13 * Math.PI) / 180);
export const skala = (z: number): number => 1920 / (2 * (1.2 - z) * TAN);
export const DOLLY = 0.35; // pengali dolly (0..1 sepanjang scene) supaya zoom halus
export const ease = (f: number, mulai: number, dur: number): number => Math.min(1, Math.max(0, (f - mulai) / dur));
export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;

type Kotak = readonly [number, number, number, number];
const PENUH: Kotak = [-240, -300, 1320, 2220];

// Satu lembar kertas dengan koordinat piksel layar. `kotak` = area kanvas [x0, y0, x1, y1] (kecilkan untuk lapis `hidup` supaya hemat).
export const LapisPx: React.FC<{ readonly z: number; readonly trans: number; readonly gambar: (c: Ctx2D) => void; readonly kotak?: Kotak; readonly hidup?: boolean; readonly tanpaTerima?: boolean; readonly tajam?: boolean }> = ({ z, trans, gambar, kotak = PENUH, hidup = false, tanpaTerima = false, tajam = false }) => {
  const [x0, y0, x1, y1] = kotak;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, s = skala(z);
  return (
    <Lembar tanpaBayangan z={z} trans={trans} w={(x1 - x0) / s} h={(y1 - y0) / s} x={(cx - 540) / s} y={(960 - cy) / s} hidup={hidup} tanpaTerima={tanpaTerima} ppm={tajam ? s : undefined}
      gambar={(c) => { c.save(); c.scale(1 / s, -1 / s); c.translate(-cx, -cy); gambar(c); c.restore(); }} />
  );
};

// ---- bentuk dasar (piksel layar) ----
export const awan = (c: Ctx2D, x: number, y: number, w: number, warna: string, alpha = 0.55): void => {
  c.save(); c.fillStyle = warna; c.globalAlpha = alpha; c.beginPath();
  c.roundRect(x, y - 0.22 * w, w, 0.22 * w, 0.11 * w);
  for (const [dx, dy, r] of [[0.28, -0.2, 0.19], [0.55, -0.27, 0.25], [0.8, -0.2, 0.15]] as const) { c.moveTo(x + dx * w + r * w, y + dy * w); c.arc(x + dx * w, y + dy * w, r * w, 0, 6.283); }
  c.fill(); c.restore();
};
// Pinus ramping: batang + lima tingkat segitiga yang makin lebar ke bawah, ujung tingkat sedikit melengkung ke bawah.
export const pinus = (c: Ctx2D, x: number, dasar: number, h: number, warna: string): void => {
  c.fillStyle = warna; c.fillRect(x - h * 0.025, dasar - h * 0.1, h * 0.05, h * 0.1);
  for (let i = 0; i < 5; i++) {
    const atas = dasar - h + i * h * 0.17, tinggi = h * 0.3, lebar = h * (0.07 + 0.034 * i);
    c.beginPath(); c.moveTo(x, atas); c.lineTo(x + lebar, atas + tinggi); c.quadraticCurveTo(x, atas + tinggi * 0.85, x - lebar, atas + tinggi); c.closePath(); c.fill();
  }
};
export const rumput = (c: Ctx2D, y: number, warna: string, langkah: number, tinggi: number): void => {
  c.fillStyle = warna;
  for (let i = 0, x = -30; x < 1120; i++, x += langkah) { const h = tinggi * (0.45 + ((i * 7) % 5) / 6), geser = (((i * 3) % 5) - 2) * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + langkah * 0.5 + geser, y - h); c.lineTo(x + langkah, y); c.closePath(); c.fill(); }
};
export const sinar = (c: Ctx2D, x: number, y: number, jumlah: number, alpha: number, warna: string): void => {
  c.save(); c.translate(x, y); c.fillStyle = warna; c.globalAlpha = alpha;
  for (let i = 0; i < jumlah; i++) { const a = (i / jumlah) * Math.PI * 2, b = a + (Math.PI / jumlah) * 0.9; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 3000, Math.sin(a) * 3000); c.lineTo(Math.cos(b) * 3000, Math.sin(b) * 3000); c.closePath(); c.fill(); }
  c.restore();
};

const OFS = [0, 0.5, 0.76, 0.92, 1] as const; // stop gradien langit: gelap lama di atas, hangat hanya dekat cakrawala
type Tangga = { readonly langitSusun: ReadonlyArray<string> };
// Langit gradien + berkas sinar dari titik terbit (sx, sy).
export const Langit: React.FC<{ readonly T: Tangga; readonly sx?: number; readonly sy?: number; readonly alphaSinar?: number }> = ({ T, sx = 540, sy = 1100, alphaSinar = 0.13 }) => (
  <LapisPx z={-0.14} trans={0.9} gambar={(c) => {
    const g = c.createLinearGradient(0, 0, 0, sy + 60);
    T.langitSusun.forEach((w, i) => g.addColorStop(OFS[i] ?? 1, w));
    c.fillStyle = g; c.fillRect(-300, -400, 1700, 2900);
    sinar(c, sx, sy, 16, alphaSinar, KOTAK.teks);
  }} />
);

export const Matahari: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly z?: number; readonly alpha?: number }> = ({ x, y, r, z = -0.125, alpha = 0.85 }) => (
  <LapisPx z={z} trans={0.5} gambar={(c) => { c.fillStyle = WARNA.matahari; c.globalAlpha = alpha; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }} />
);

// Tanah depan: tanah pekat bergelombang, hutan pinus di kiri dan kanan, jumbai rumput.
export const Depan: React.FC<{ readonly tanah: string; readonly pohon: string; readonly atas?: number }> = ({ tanah, pohon, atas = 1490 }) => (
  <>
    <LapisPx z={-0.036} trans={0.1} tajam kotak={[-140, 1350, 380, 1990]} gambar={(c) => { for (const [x, d, h] of [[60, 1900, 450], [150, 1900, 420], [-20, 1900, 520], [215, 1720, 270], [-40, 1700, 320]] as const) pinus(c, x, d, h, pohon); }} />
    <LapisPx z={-0.036} trans={0.1} tajam kotak={[700, 1350, 1220, 1990]} gambar={(c) => { for (const [x, d, h] of [[1010, 1900, 440], [925, 1900, 410], [1095, 1900, 520], [865, 1720, 270], [1120, 1700, 320]] as const) pinus(c, x, d, h, pohon); }} />
    <LapisPx z={-0.04} trans={0.06} gambar={(c) => {
      c.fillStyle = tanah; c.beginPath(); c.moveTo(-300, atas + 20); c.quadraticCurveTo(200, atas + 60, 540, atas + 30); c.quadraticCurveTo(900, atas, 1400, atas + 40); c.lineTo(1400, 2300); c.lineTo(-300, 2300); c.closePath(); c.fill();
      for (let i = 0; i < 12; i++) pinus(c, 260 + i * 52 + ((i * 17) % 23), atas + 175, 110 + ((i * 37) % 70), pohon);
      rumput(c, atas + 190, pohon, 20, 130);
      rumput(c, atas + 175, tanah, 16, 105);
    }} />
  </>
);

const rad = (d: number) => (d * Math.PI) / 180;
const ujung = (sudut: number, panjang: number, ox: number, oy: number) => [ox + Math.sin(rad(sudut)) * panjang, oy + Math.cos(rad(sudut)) * panjang] as const;

export type Aksi = "diam" | "jalan" | "kerja" | "tendang" | "angkat";
// Siluet orang bersendi (rig dari Pekerja RelKeretaDipasang). Kaki di (x, y) piksel, tinggi tubuh `tinggi` px. `t` = frame, `k` 0..1 = kemajuan tendangan.
// `rok` = berkain dan bersanggul (Dayang Sumbi), `pita` = ikat kepala (Sangkuriang).
export const Orang: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly aksi?: Aksi; readonly arah?: 1 | -1; readonly tinggi?: number; readonly rok?: boolean; readonly warna: string; readonly pita?: string; readonly k?: number; readonly z?: number }> = ({ x, y, t, aksi = "diam", arah = 1, tinggi = 200, rok = false, warna, pita, k = 0, z = -0.06 }) => {
  const u = tinggi / 200;
  return (
    <LapisPx z={z} trans={0.06} tanpaTerima tajam hidup={aksi !== "diam"} kotak={[x - 300 * u, y - 280 * u, x + 300 * u, y + 40 * u]} gambar={(c) => {
      const ayun = aksi === "jalan" ? Math.sin(t * 0.35) * 28 : 0;
      const palu = Math.max(0, Math.sin(t * 0.4));
      const lengan = aksi === "jalan" ? -ayun * 0.9 : aksi === "kerja" ? 40 + 110 * palu : aksi === "angkat" ? 150 + 12 * Math.sin(t * 0.25) : aksi === "tendang" ? -50 * k : 0;
      const siku = ujung(lengan * 0.7, 38, 0, -142);
      const [hx, hy] = ujung(lengan * 0.7 + 14, 36, siku[0], siku[1]);
      c.save(); c.translate(x, y); c.scale(arah * u, u);
      c.strokeStyle = warna; c.fillStyle = warna; c.lineWidth = 17; c.lineCap = "round"; c.lineJoin = "round";
      if (!rok) {
        const kaki: ReadonlyArray<number> = aksi === "tendang" ? [-8, 75 * k] : [ayun + 7, -ayun - 7];
        for (const a of kaki) {
          const lutut = ujung(a, 44, 0, -88);
          const tapak = ujung(a * 0.3 - (a < 0 && aksi !== "tendang" ? Math.abs(a) * 0.9 : 0), 44, lutut[0], lutut[1]);
          c.beginPath(); c.moveTo(0, -88); c.lineTo(lutut[0], lutut[1]); c.lineTo(tapak[0], tapak[1]); c.stroke();
          c.beginPath(); c.roundRect(tapak[0] - 8, tapak[1] - 5, 26, 11, 5); c.fill();
        }
      }
      c.beginPath(); c.moveTo(0, -142); c.lineTo(siku[0], siku[1]); c.lineTo(hx, hy); c.stroke();
      if (aksi === "angkat") { const s2 = ujung(-lengan * 0.7, 38, 0, -142); const [h2x, h2y] = ujung(-lengan * 0.7 - 14, 36, s2[0], s2[1]); c.beginPath(); c.moveTo(0, -142); c.lineTo(s2[0], s2[1]); c.lineTo(h2x, h2y); c.stroke(); }
      c.beginPath(); c.arc(hx, hy, 9, 0, 6.283); c.fill();
      c.beginPath(); c.roundRect(-21, -158, 42, 76, 16); c.fill();
      c.beginPath(); c.arc(0, -182, 21, 0, 6.283); c.fill();
      if (rok) { c.beginPath(); c.moveTo(-20, -110); c.lineTo(20, -110); c.lineTo(46, 0); c.lineTo(-46, 0); c.closePath(); c.fill(); c.beginPath(); c.arc(-4, -212, 14, 0, 6.283); c.fill(); }
      if (pita) { c.fillStyle = pita; c.fillRect(-23, -194, 46, 8); }
      c.restore();
    }} />
  );
};

// Punggung Gunung Tangkuban Parahu dijiplak dari foto public/TangkubanParahuPerahu/gunung.webp (614×461 px): lereng kiri landai-cekung, puncak datar lebar
// (seperti lunas perahu terbalik), lereng kanan lebih curam lalu punggungan menurun. Titik foto → piksel layar (lebar 1,76×, tinggi diperbesar `tegak`).
const FOTO: ReadonlyArray<readonly [number, number]> = [[0, 236], [40, 222], [85, 208], [130, 198], [170, 193], [260, 190], [350, 192], [420, 196], [455, 208], [490, 228], [540, 234], [614, 242]];
export const titikTP = (puncak: number, tegak = 2.3, geser = 0): ReadonlyArray<readonly [number, number]> => FOTO.map(([px, py]) => [px * 1.76 + geser, puncak + (py - 190) * 1.76 * tegak] as const);
export const lerengTP = (c: Ctx2D, puncak: number, dasar: number, tegak = 2.3, geser = 0, turun = 0): void => {
  const t = titikTP(puncak + turun, tegak, geser);
  c.beginPath(); c.moveTo(-300, dasar); c.lineTo(-300, t[0][1]); c.lineTo(t[0][0], t[0][1]);
  for (let i = 1; i < t.length - 1; i++) c.quadraticCurveTo(t[i][0], t[i][1], (t[i][0] + t[i + 1][0]) / 2, (t[i][1] + t[i + 1][1]) / 2);
  c.lineTo(t[t.length - 1][0], t[t.length - 1][1]); c.lineTo(1400, t[t.length - 1][1]); c.lineTo(1400, dasar); c.closePath();
};

// Panggung dunia sains untuk Payoff dan Cta (storyboard panel 06 dan 07): langit plum-oranye, matahari di balik bukit perahu terbalik, awan merah muda, hutan pinus gelap.
export const BukitSains: React.FC = () => {
  const T = TANGGA.sains;
  return (
    <>
      <Langit T={T} sy={1130} alphaSinar={0.09} />
      <Matahari x={543} y={983} r={190} />
      <LapisPx z={-0.115} trans={0.8} tajam kotak={[-100, 700, 1200, 1150]} gambar={(c) => { awan(c, 100, 1000, 180, WARNA.awanSains, 0.5); awan(c, 690, 852, 300, WARNA.awanSains, 0.5); }} />
      <LapisPx z={-0.1} trans={0.6} gambar={(c) => { c.fillStyle = T.jauh; c.beginPath(); c.moveTo(-300, 1250); c.quadraticCurveTo(300, 1200, 640, 1190); c.quadraticCurveTo(1000, 1180, 1400, 1230); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill(); }} />
      <LapisPx z={-0.07} trans={0.3} gambar={(c) => {
        const g = c.createLinearGradient(0, 1150, 0, 1520); g.addColorStop(0, T.bukit); g.addColorStop(1, T.bukitGelap);
        c.fillStyle = g; lerengTP(c, 1160, 1560); c.fill();
        c.strokeStyle = T.jauh; c.globalAlpha = 0.35; c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round";
        for (const turun of [75, 165]) { const t = titikTP(1160 + turun, 2.3); c.beginPath(); c.moveTo(t[1][0] + 40, t[1][1]); for (let i = 2; i < 10; i++) c.lineTo(t[i][0], t[i][1]); c.stroke(); }
      }} />
      <Depan tanah={T.depan} pohon={T.pohon} atas={1500} />
    </>
  );
};
