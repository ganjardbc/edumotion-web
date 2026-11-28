// Kit RelKeretaDipasang (tema paper-cut-3d). Semua bentuk digambar dalam koordinat piksel adegan lama (kanvas 1080 lebar, y ke
// bawah; permukaan atas bantalan RY = 1150), lalu dipetakan ke meter kotak 3D: x_m = (px - 540)·K, y_m = RAIL_Y - (py - RY)·K.
// K = 1,45 / 3560 (zoom ×1,45 adegan lama). Hanya objek yang berubah tiap frame memakai `hidup` (dilukis ulang).
import type React from "react";
import { KOTAK, TANGGA } from "../../../paper-cut/palette";
import type { Ctx2D } from "../../../paper-cut/three/bahan";
import { Lembar, Pijar } from "../../../paper-cut/three/objek3d";

export const T = TANGGA.senja;
export { KOTAK };
export const K = 1.45 / 3560;
export const RY = 1150; // permukaan atas bantalan (px adegan)
export const RAIL_Y = 0.0475; // RY dalam meter
export const JARAK = 88;
export const N_BANTALAN = 13;
export const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const bantalanX = (i: number): number => 20 + i * JARAK;
export const mx = (px: number): number => (px - 540) * K;
export const my = (py: number): number => RAIL_Y - (py - RY) * K;

type Px = { readonly ox: number; readonly oy: number; readonly lebar: number; readonly tinggi: number };
const kerangka = (c: Ctx2D, ox: number, oy: number, gambar: (c: Ctx2D) => void) => { c.save(); c.scale(K, -K); c.translate(-ox, -oy); gambar(c); c.restore(); };

// Lembar yang dipasang dengan koordinat piksel adegan: (ox, oy) = pusat lembar, lebar/tinggi dalam px; `geser` = geser x (px).
export const LapisPx: React.FC<Px & { readonly z: number; readonly trans: number; readonly gambar: (c: Ctx2D) => void; readonly geser?: number; readonly hidup?: boolean; readonly tanpaBayangan?: boolean }> = ({ ox, oy, lebar, tinggi, z, trans, gambar, geser = 0, hidup, tanpaBayangan }) => (
  <Lembar z={z} trans={trans} w={lebar * K} h={tinggi * K} x={mx(ox)} y={my(oy)} geser={geser * K} hidup={hidup} tanpaBayangan={tanpaBayangan} gambar={(c) => kerangka(c, ox, oy, gambar)} />
);
export const PijarPx: React.FC<Px & { readonly z: number; readonly bentuk: (c: Ctx2D) => void; readonly nyala?: number; readonly geser?: number; readonly warna?: string; readonly hidup?: boolean }> = ({ ox, oy, lebar, tinggi, z, bentuk, nyala, geser = 0, warna, hidup }) => (
  <Pijar z={z} w={lebar * K} h={tinggi * K} x={mx(ox)} y={my(oy)} geser={geser * K} nyala={nyala} warna={warna} hidup={hidup} bentuk={(c) => kerangka(c, ox, oy, bentuk)} />
);

const lereng = (c: Ctx2D, titik: ReadonlyArray<readonly [number, number]>, bawah: number, warna: string) => {
  c.fillStyle = warna; c.beginPath(); c.moveTo(titik[0][0], bawah);
  for (const p of titik) c.lineTo(p[0], p[1]);
  c.lineTo(titik[titik.length - 1][0], bawah); c.closePath(); c.fill();
};

// Senja: langit hangat, matahari rendah (Pijar), bukit jauh.
export const Latar: React.FC<{ readonly matahariY?: number }> = ({ matahariY = 760 }) => (
  <>
    <LapisPx ox={540} oy={RY} lebar={2000} tinggi={2400} z={-0.14} trans={0.9} tanpaBayangan gambar={(c) => { c.fillStyle = T.langit; c.fillRect(-900, -600, 2700, 3600); }} />
    <PijarPx ox={540} oy={RY} lebar={1300} tinggi={1700} z={-0.13} warna={KOTAK.teks} hidup bentuk={(c) => { c.beginPath(); c.arc(680, matahariY, 110, 0, 6.283); c.fill(); }} />
    <LapisPx ox={540} oy={RY} lebar={1300} tinggi={1700} z={-0.1} trans={0.75} gambar={(c) => lereng(c, [[-80, 1080], [180, 900], [440, 1060], [700, 860], [960, 1040], [1160, 920]], 2000, T.jauh)} />
  </>
);

// Tanah tempat pekerja berdiri (di belakang jalur dan pekerja).
export const Tanah: React.FC = () => (
  <LapisPx ox={540} oy={RY} lebar={1300} tinggi={1700} z={-0.07} trans={0.45} gambar={(c) => { c.fillStyle = T.tengah; c.fillRect(-20, 1215, 1120, 1400); }} />
);

// Pita gelap depan (paling depan): latar gelap untuk caption.
export const BandaDepan: React.FC = () => (
  <LapisPx ox={540} oy={RY} lebar={1300} tinggi={1700} z={-0.03} trans={0.06} gambar={(c) => lereng(c, [[-80, 1500], [360, 1450], [760, 1510], [1160, 1460]], 2600, T.depan)} />
);

// Jalur: kerikil sampai x = `kerikil`, `bantalan` buah bantalan, rel baja sampai x = `rel`. `hidup` bila salah satunya berubah.
export const Jalur: React.FC<{ readonly kerikil?: number; readonly bantalan?: number; readonly rel?: number; readonly hidup?: boolean }> = ({ kerikil = 1100, bantalan = N_BANTALAN, rel = 1100, hidup = false }) => (
  <LapisPx
    ox={540}
    oy={RY + 10}
    lebar={1200}
    tinggi={140}
    z={-0.06}
    trans={0.3}
    hidup={hidup}
    gambar={(c) => {
      const titik: Array<readonly [number, number]> = [];
      for (let x = -20; x < kerikil; x += 22) titik.push([x, RY + 24 + ((Math.round(x / 22) * 7) % 3) * 5]);
      titik.push([kerikil, RY + 28]);
      if (titik.length > 1) lereng(c, titik, 1215, T.jauh);
      c.fillStyle = T.depan;
      for (let i = 0; i < Math.min(N_BANTALAN, Math.floor(bantalan)); i++) { c.beginPath(); c.roundRect(bantalanX(i) - 28, RY, 56, 24, 4); c.fill(); }
      if (rel > 0) { c.fillStyle = KOTAK.teks; c.beginPath(); c.roundRect(-20, RY - 14, rel + 20, 14, 3); c.fill(); }
    }}
  />
);

// Penambat (baut) yang menyala di tiap bantalan sampai `baut`.
export const Baut: React.FC<{ readonly baut: number }> = ({ baut }) => (
  <PijarPx
    ox={540}
    oy={RY}
    lebar={1200}
    tinggi={60}
    z={-0.059}
    hidup
    bentuk={(c) => {
      for (let i = 0; i < Math.min(N_BANTALAN, Math.floor(baut)); i++) { c.beginPath(); c.arc(bantalanX(i), RY - 7, 6, 0, 6.283); c.fill(); }
    }}
  />
);

const rad = (d: number) => (d * Math.PI) / 180;
const ujung = (sudut: number, panjang: number, ox: number, oy: number) => [ox + Math.sin(rad(sudut)) * panjang, oy + Math.cos(rad(sudut)) * panjang] as const;

// Pekerja siluet bersendi: kaki di (x, y), tinggi ≈ 200 px. aksi: diam, jalan, angkat, palu. `t` = frame. `arah` -1 = menghadap kiri.
export const Pekerja: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly aksi?: "diam" | "jalan" | "angkat" | "palu"; readonly arah?: 1 | -1 }> = ({ x, y, t, aksi = "diam", arah = 1 }) => (
  <LapisPx
    ox={x}
    oy={y - 100}
    lebar={340}
    tinggi={300}
    z={-0.05}
    trans={0.06}
    hidup={aksi !== "diam"}
    gambar={(c) => {
      const ayun = aksi === "jalan" || aksi === "angkat" ? Math.sin(t * 0.35) * 28 : 0;
      const palu = Math.max(0, Math.sin(t * 0.4));
      const lengan = aksi === "angkat" ? 100 : aksi === "palu" ? 25 + 110 * palu : -ayun * 0.9;
      const [hx, hy] = ujung(lengan, 72, 0, -142);
      c.save(); c.translate(x, y); c.scale(arah, 1);
      c.strokeStyle = T.depan; c.fillStyle = T.depan; c.lineWidth = 18; c.lineCap = "round";
      const sela = aksi === "diam" ? 7 : 0; // kaki sedikit terbuka saat diam
      for (const [sx, sy] of [ujung(ayun + sela, 86, 0, -88), ujung(-ayun - sela, 86, 0, -88)]) { c.beginPath(); c.moveTo(0, -88); c.lineTo(sx, sy); c.stroke(); }
      c.beginPath(); c.moveTo(0, -142); c.lineTo(hx, hy); c.stroke();
      c.beginPath(); c.roundRect(-21, -158, 42, 76, 14); c.fill();
      c.beginPath(); c.arc(0, -182, 21, 0, 6.283); c.fill();
      c.fillStyle = T.cahaya; c.beginPath(); c.roundRect(-21, -146, 42, 24, 6); c.fill();
      c.fillStyle = KOTAK.aksen; c.beginPath(); c.arc(0, -186, 26, Math.PI, 0); c.closePath(); c.fill();
      c.beginPath(); c.roundRect(-28, -188, 56, 7, 3); c.fill();
      if (aksi === "palu") { c.save(); c.translate(hx, hy); c.rotate(rad(lengan)); c.globalAlpha = 0.85; c.fillStyle = KOTAK.teks; c.beginPath(); c.roundRect(-4, -4, 26, 16, 3); c.fill(); c.restore(); }
      c.restore();
    }}
  />
);

const LEBAR_GERBONG = 312;
const GERBONG = 3;
const PANJANG_KERETA = GERBONG * LEBAR_GERBONG + 330;

// Kereta menghadap kanan; `kiri` = x tepi kiri (px adegan). Digambar sekali, digeser murah. Jendela menyala = Pijar.
export const Kereta: React.FC<{ readonly kiri: number }> = ({ kiri }) => {
  const xl = GERBONG * LEBAR_GERBONG;
  const tengah = PANJANG_KERETA / 2;
  return (
    <>
      <LapisPx
        ox={tengah}
        oy={RY - 100}
        lebar={PANJANG_KERETA + 40}
        tinggi={240}
        z={-0.055}
        trans={0.06}
        geser={kiri}
        gambar={(c) => {
          c.fillStyle = T.depan;
          for (let g = 0; g < GERBONG; g++) {
            const m = g * LEBAR_GERBONG;
            c.beginPath(); c.roundRect(m, RY - 190, 300, 140, 22); c.fill();
            for (const rx of [40, 220]) { c.beginPath(); c.arc(m + rx, RY - 24, 24, 0, 6.283); c.fill(); }
          }
          c.beginPath(); c.moveTo(xl, RY - 190); c.lineTo(xl + 250, RY - 190); c.lineTo(xl + 330, RY - 100); c.lineTo(xl + 330, RY - 50); c.lineTo(xl, RY - 50); c.closePath(); c.fill();
          for (const rx of [50, 250]) { c.beginPath(); c.arc(xl + rx, RY - 24, 24, 0, 6.283); c.fill(); }
          c.fillStyle = KOTAK.aksen; c.fillRect(xl, RY - 140, 330, 14);
        }}
      />
      <PijarPx
        ox={tengah}
        oy={RY - 100}
        lebar={PANJANG_KERETA + 40}
        tinggi={240}
        z={-0.054}
        geser={kiri}
        bentuk={(c) => {
          for (let g = 0; g < GERBONG; g++) for (let i = 0; i < 5; i++) { c.beginPath(); c.roundRect(g * LEBAR_GERBONG + 24 + i * 54, RY - 160, 38, 44, 5); c.fill(); }
          c.beginPath(); c.roundRect(xl + 60, RY - 170, 70, 44, 5); c.fill();
          c.beginPath(); c.arc(xl + 326, RY - 90, 12, 0, 6.283); c.fill();
        }}
      />
    </>
  );
};

// Ekskavator menghadap kanan; lengan menggali mengikuti `t`.
export const Ekskavator: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <LapisPx
    ox={x + 200}
    oy={y - 130}
    lebar={640}
    tinggi={500}
    z={-0.05}
    trans={0.06}
    hidup
    gambar={(c) => {
      const gali = Math.sin(t * 0.12);
      const [px, py] = [x + 150, y - 105];
      c.fillStyle = T.depan; c.strokeStyle = T.depan; c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath(); c.roundRect(x, y - 46, 230, 46, 23); c.fill();
      c.beginPath(); c.roundRect(x + 20, y - 120, 150, 78, 10); c.fill();
      c.beginPath(); c.roundRect(x + 30, y - 190, 80, 72, 10); c.fill();
      c.save(); c.translate(px, py); c.rotate(rad(-38 + gali * 8));
      c.lineWidth = 24; c.beginPath(); c.moveTo(0, 0); c.lineTo(200, 0); c.stroke();
      c.translate(200, 0); c.rotate(rad(70 + gali * 25));
      c.lineWidth = 18; c.beginPath(); c.moveTo(0, 0); c.lineTo(140, 0); c.stroke();
      c.translate(140, 0); c.rotate(rad(30 - gali * 20));
      c.beginPath(); c.moveTo(-10, -22); c.lineTo(60, -10); c.lineTo(50, 40); c.lineTo(-14, 30); c.closePath(); c.fill();
      c.restore();
      c.globalAlpha = 0.8; c.fillStyle = T.cahaya; c.beginPath(); c.roundRect(x + 44, y - 176, 52, 40, 6); c.fill();
    }}
  />
);

// Tumpukan batang rel baja tampak samping.
export const TumpukanRel: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <LapisPx ox={x + 150} oy={y - 44} lebar={340} tinggi={110} z={-0.05} trans={0.06} gambar={(c) => { c.fillStyle = KOTAK.teks; for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(x, y - 22 * (i + 1), 300, 18, 5); c.fill(); } }} />
);
