import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../Garis";
import { patah } from "../gerak";
import { KAPUR } from "../palette";

// Objek kapur video seri Lembang (KenapaLembangDingin, TeropongBintangLembang, TangkubanParahuPerahu, SesarLembang).
// Semua berpusat di (cx, cy); `size` = lebar kira-kira (lebar lokal ±200). Path digambar di titik asal lalu digeser
// lewat transform supaya goresan kasar stabil. Status props: draf (menunggu tinjauan Ganjar).

const ISI = "rgba(242, 240, 232, 0.14)";
const CLAMP_L = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BELUM = 99999; // frame yang tidak pernah tercapai: aksi belum terjadi

// Kubah observatorium: setengah lingkaran dengan celah teropong dan alas.
export const Kubah: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number }> = ({ cx, cy, size = 400, mulai = 0 }) => {
  const s = size / 400;
  const t = 6 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.8} d="M-150 100 L-150 20 A150 150 0 0 1 150 20 L150 100 Z" mulai={mulai} lama={30} tebal={t} isi={ISI} />
      <Garis kasar={0.6} d="M-18 -126 L-30 -20 L30 -20 L18 -126" mulai={mulai + 18} lama={14} tebal={t} warna={KAPUR.gold} />
      <Garis kasar={0.6} d="M-190 100 L190 100" mulai={mulai + 24} lama={14} tebal={t} warna={KAPUR.abu} />
    </g>
  );
};

// Teleskop Zeiss: dua tabung sejajar di atas tiang, mengarah ke kanan atas. `lensa`: dua ujung lensa menyala emas.
export const Teleskop: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly lensa?: number }> = ({ cx, cy, size = 400, mulai = 0, lensa = BELUM }) => {
  const s = size / 400;
  const t = 6 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.7} d="M-30 150 L-12 40 L12 40 L30 150 Z M-70 150 L70 150" mulai={mulai} lama={20} tebal={t} isi={ISI} />
      <g transform="rotate(-32 0 24)">
        <Garis kasar={0.7} d="M-30 -2 L190 -2 L190 22 L-30 22 Z" mulai={mulai + 10} lama={20} tebal={t} isi={ISI} />
        <Garis kasar={0.7} d="M-30 28 L190 28 L190 52 L-30 52 Z" mulai={mulai + 16} lama={20} tebal={t} isi={ISI} />
        <Garis kasar={0.5} d="M190 -2 L190 22" mulai={lensa} lama={8} tebal={t * 1.8} warna={KAPUR.gold} />
        <Garis kasar={0.5} d="M190 28 L190 52" mulai={lensa + 6} lama={8} tebal={t * 1.8} warna={KAPUR.gold} />
      </g>
      <circle cx={0} cy={36} r={22} fill="none" stroke={KAPUR.chalk} strokeWidth={t} />
    </g>
  );
};

// Kebun teh berteras: empat baris rumpun melengkung. `tumbuh`: frame baris pertama mulai tumbuh (tiap baris +10).
// `petak`: frame petak emas (baris 2-3) digambar untuk menyorot lahan.
export const KebunTeh: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly tumbuh?: number; readonly petak?: number }> = ({ cx, cy, size = 400, mulai = 0, tumbuh = 0, petak = BELUM }) => {
  const s = size / 400;
  const t = 5 / s;
  const baris = [0, 1, 2, 3].map((k) => {
    const y = -60 + k * 55;
    const awal = -170 + k * 10;
    const jumlah = 9 - (k % 2);
    let d = `M${awal} ${y}`;
    for (let i = 0; i < jumlah; i++) d += ` a20 20 0 0 1 40 0`;
    return d;
  });
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.7} d="M-200 150 Q-60 130 200 150" mulai={mulai} lama={18} tebal={t} warna={KAPUR.abu} />
      {baris.map((d, k) => (
        <Garis key={k} kasar={0.6} d={d} mulai={Math.max(mulai, tumbuh) + k * 10} lama={24} tebal={t} warna={KAPUR.daun} isi={KAPUR.daunIsi} />
      ))}
      <Garis kasar={0.5} d="M-190 40 L190 40 L190 135 L-190 135 Z" mulai={petak} lama={22} tebal={t * 1.4} warna={KAPUR.gold} />
    </g>
  );
};

// Perahu terbalik: lambung membalik (haluan dan buritan naik di sisi). Ukuran dan tapak sama dengan GunungApi supaya bisa ditumpuk.
export const PerahuTerbalik: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly warna?: string }> = ({ cx, cy, size = 400, mulai = 0, warna = KAPUR.coklat }) => {
  const s = size / 400;
  const t = 6 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.8} d="M-200 100 Q-190 -40 -70 -92 L70 -92 Q190 -40 200 100 Z" mulai={mulai} lama={30} tebal={t} warna={warna} isi={ISI} />
      <Garis kasar={0.6} d="M-150 30 Q0 -10 150 30" mulai={mulai + 18} lama={14} tebal={t * 0.7} warna={warna} />
      <Garis kasar={0.6} d="M-110 -30 Q0 -62 110 -30" mulai={mulai + 24} lama={14} tebal={t * 0.7} warna={warna} />
    </g>
  );
};

// Kaldera: gunung purba yang runtuh jadi cekungan lebar. `baru`: frame gunung kecil mulai tumbuh di dalamnya.
export const Kaldera: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly baru?: number }> = ({ cx, cy, size = 400, mulai = 0, baru = BELUM }) => {
  const s = size / 400;
  const t = 6 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.8} d="M-200 100 L-130 -70 L-70 -30 L-30 20 Q0 40 30 20 L70 -30 L130 -70 L200 100 Z" mulai={mulai} lama={32} tebal={t} warna={KAPUR.coklat} isi={ISI} />
      <Garis kasar={0.7} d="M-70 22 L-12 -30 L12 -30 L70 22" mulai={baru} lama={22} tebal={t} warna={KAPUR.gold} isi="rgba(244, 185, 66, 0.2)" />
    </g>
  );
};

// Peta sederhana sekitar Bandung: garis sesar (kiri ke kanan) dengan titik barat (Padalarang) dan titik pusat Bandung di selatannya.
// `garis`: frame garis sesar tumbuh. Titik barat di lokal (-180,-40); Bandung di (-40,100).
export const PetaBandung: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly garis?: number }> = ({ cx, cy, size = 400, mulai = 0, garis = 0 }) => {
  const s = size / 400;
  const t = 6 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.8} d="M-200 -110 L200 -110 L200 150 L-200 150 Z" mulai={mulai} lama={22} tebal={t * 0.7} warna={KAPUR.abu} isi="rgba(0, 0, 0, 0.12)" />
      <Garis kasar={0.8} d="M-180 -40 L-60 -62 L60 -48 L170 -82" mulai={Math.max(mulai, garis)} lama={36} tebal={t * 1.4} warna={KAPUR.orange} />
      <circle cx={-180} cy={-40} r={10} fill={KAPUR.gold} />
      <circle cx={-40} cy={100} r={12} fill={KAPUR.chalk} />
    </g>
  );
};

// Tas siaga bencana: badan, tutup, tali, dan tanda tambah di depan.
export const TasSiaga: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number }> = ({ cx, cy, size = 400, mulai = 0 }) => {
  const s = size / 400;
  const t = 7 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.8} d="M-110 120 L-110 -40 Q-110 -120 0 -120 Q110 -120 110 -40 L110 120 Z" mulai={mulai} lama={26} tebal={t} warna={KAPUR.coklat} isi="rgba(185, 138, 90, 0.16)" />
      <Garis kasar={0.7} d="M-110 -10 Q0 30 110 -10" mulai={mulai + 14} lama={14} tebal={t} warna={KAPUR.coklat} />
      <Garis kasar={0.7} d="M-40 -120 Q-40 -170 0 -170 Q40 -170 40 -120" mulai={mulai + 20} lama={12} tebal={t} warna={KAPUR.coklatTua} />
      <Garis kasar={0.6} d="M0 40 L0 100 M-30 70 L30 70" mulai={mulai + 28} lama={10} tebal={t * 1.3} warna={KAPUR.orange} />
    </g>
  );
};

// ---- Objek video SesarLembang (30 Nov 2026) ----

// Penampang dua blok batu dengan lapisan tanah; retakan di tengah; setelah `geser` kedua blok bergeser berlawanan arah
// (gerak patah-patah, ~10 gambar/dtk lewat `patah`). Lebar lokal ±200, permukaan y=0, dasar y=120.
export const BlokSesar: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly retak?: number; readonly geser?: number }> = ({ cx, cy, size = 400, mulai = 0, retak = BELUM, geser = BELUM }) => {
  const frame = useCurrentFrame();
  const s = size / 400;
  const t = 5 / s;
  const p = interpolate(patah(frame), [geser, geser + 36], [0, 1], CLAMP_L);
  const ISI_BLOK = "rgba(242, 240, 232, 0.14)";
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <g transform={`translate(0 ${12 * p})`}>
        <Garis d="M-200 0 L-6 0 L-6 120 L-200 120 Z" mulai={mulai} lama={16} tebal={t} kasar={0.8} isi={ISI_BLOK} />
        <Garis d="M-200 42 L-6 42 M-200 82 L-6 82" mulai={mulai + 10} lama={14} tebal={t * 0.6} kasar={0.6} warna={KAPUR.coklat} />
      </g>
      <g transform={`translate(0 ${-26 * p})`}>
        <Garis d="M6 0 L200 0 L200 120 L6 120 Z" mulai={mulai + 4} lama={16} tebal={t} kasar={0.8} isi={ISI_BLOK} />
        <Garis d="M6 42 L200 42 M6 82 L200 82" mulai={mulai + 14} lama={14} tebal={t * 0.6} kasar={0.6} warna={KAPUR.coklat} />
      </g>
      <Garis d="M0 -4 L-9 28 L8 58 L-8 90 L0 124" mulai={retak} lama={14} tebal={t * 1.3} warna={KAPUR.orange} />
    </g>
  );
};

// Kalender kapur: bingkai, pita judul, dua cincin, dan kisi tanggal kosong. Lebar lokal ±150, tinggi ±150.
export const KalenderKapur: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number }> = ({ cx, cy, size = 300, mulai = 0 }) => {
  const s = size / 300;
  const t = 6 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.8} d="M-150 -130 L150 -130 L150 150 L-150 150 Z" mulai={mulai} lama={20} tebal={t} isi="rgba(0, 0, 0, 0.12)" />
      <Garis kasar={0.6} d="M-150 -70 L150 -70" mulai={mulai + 10} lama={10} tebal={t} warna={KAPUR.orange} />
      <Garis kasar={0.5} d="M-80 -150 L-80 -110 M80 -150 L80 -110" mulai={mulai + 14} lama={8} tebal={t * 1.2} warna={KAPUR.coklat} />
      <Garis kasar={0.5} d="M-50 -70 L-50 150 M50 -70 L50 150 M-150 0 L150 0 M-150 75 L150 75" mulai={mulai + 18} lama={14} tebal={t * 0.6} warna={KAPUR.abu} />
    </g>
  );
};

// Dua bidang tanah tampak dari atas, dipisah retakan sesar (garis oranye). Sebuah jalan lurus memotong keduanya; setelah `geser`
// blok atas bergeser ke kanan dan blok bawah ke kiri (patah-patah), sehingga jalannya terputus dan bergeser. Panah emas menunjukkan arah.
// Lebar lokal ±200, tinggi ±135.
export const SesarAtas: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly geser?: number }> = ({ cx, cy, size = 400, mulai = 0, geser = BELUM }) => {
  const frame = useCurrentFrame();
  const s = size / 400;
  const t = 5 / s;
  const p = interpolate(patah(frame), [geser, geser + 36], [0, 1], CLAMP_L);
  const dx = 30 * p;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <g transform={`translate(${dx} 0)`}>
        <Garis d="M-200 -135 L200 -135 L200 -6 L-200 -6 Z" mulai={mulai} lama={16} tebal={t} kasar={0.8} isi="rgba(143, 203, 122, 0.16)" warna={KAPUR.daun} />
        <Garis d="M-30 -135 L-30 -6 M30 -135 L30 -6" mulai={mulai + 10} lama={12} tebal={t * 0.9} kasar={0.5} warna={KAPUR.chalk} />
        <Garis d="M0 -130 L0 -100 M0 -85 L0 -55 M0 -40 L0 -10" mulai={mulai + 14} lama={10} tebal={t * 0.7} warna={KAPUR.gold} />
      </g>
      <g transform={`translate(${-dx} 0)`}>
        <Garis d="M-200 6 L200 6 L200 135 L-200 135 Z" mulai={mulai + 4} lama={16} tebal={t} kasar={0.8} isi="rgba(143, 203, 122, 0.16)" warna={KAPUR.daun} />
        <Garis d="M-30 6 L-30 135 M30 6 L30 135" mulai={mulai + 12} lama={12} tebal={t * 0.9} kasar={0.5} warna={KAPUR.chalk} />
        <Garis d="M0 10 L0 40 M0 55 L0 85 M0 100 L0 130" mulai={mulai + 16} lama={10} tebal={t * 0.7} warna={KAPUR.gold} />
      </g>
      <Garis d="M-200 0 L-120 -5 L-40 4 L40 -4 L120 4 L200 0" mulai={mulai + 8} lama={14} tebal={t * 1.3} warna={KAPUR.orange} />
      <Garis kasar={0.6} d="M90 -70 L170 -70 M150 -88 L172 -70 L150 -52" mulai={geser} lama={10} tebal={t * 1.3} warna={KAPUR.gold} />
      <Garis kasar={0.6} d="M-90 70 L-170 70 M-150 52 L-172 70 L-150 88" mulai={geser} lama={10} tebal={t * 1.3} warna={KAPUR.gold} />
    </g>
  );
};

// Peta 29 km (tampak dari atas) dalam bingkai satu panel besar (koordinat kanvas): garis sesar dari Padalarang (barat) ke timur,
// kota Bandung di selatan, kompas utara, bingkai ukuran 29 km, dan garis jarak dari Bandung ke sesar. `ukur`, `barat`, `jarak`: frame aksi.
export const PetaSesar: React.FC<{ readonly mulai?: number; readonly ukur?: number; readonly barat?: number; readonly jarak?: number }> = ({ mulai = 0, ukur = BELUM, barat = BELUM, jarak = BELUM }) => {
  const frame = useCurrentFrame();
  const ring = frame >= barat && frame < barat + 54 ? 16 + (patah(frame - barat) / 3) * 3 : 0;
  return (
    <g>
      <Garis kasar={0.8} d="M140 560 L940 560 L940 1180 L140 1180 Z" mulai={mulai} lama={22} tebal={6} warna={KAPUR.abu} isi="rgba(0, 0, 0, 0.14)" />
      <Garis kasar={0.8} d="M230 800 L400 772 L580 790 L760 748 L900 722" mulai={Math.max(mulai + 12, ukur - 20)} lama={36} tebal={12} warna={KAPUR.orange} />
      <circle cx={230} cy={800} r={13} fill={KAPUR.gold} />
      {ring > 0 ? <circle cx={230} cy={800} r={ring} fill="none" stroke={KAPUR.gold} strokeWidth={5} opacity={1 - (ring - 16) / 60} /> : null}
      <Garis kasar={0.6} d="M230 652 L230 688 M900 652 L900 688 M230 670 L900 670" mulai={ukur} lama={22} tebal={7} warna={KAPUR.gold} />
      <Garis kasar={0.7} d="M440 1010 L440 960 L500 960 L500 1010 Z M510 1010 L510 975 L560 975 L560 1010 Z M385 1010 L385 985 L430 985 L430 1010 Z" mulai={mulai + 18} lama={18} tebal={6} warna={KAPUR.chalk} isi="rgba(242, 240, 232, 0.2)" />
      <Garis kasar={0.6} d="M470 950 L470 790" mulai={jarak} lama={16} tebal={7} warna={KAPUR.gold} />
      <Garis kasar={0.6} d="M880 1130 L880 1055 M858 1078 L880 1052 L902 1078" mulai={mulai + 24} lama={12} tebal={7} warna={KAPUR.chalk} />
    </g>
  );
};

// Tanda satu gempa di garis waktu: retakan zig-zag dengan dua busur getaran di kiri-kanan; bergetar patah-patah mulai `getar`. Tinggi lokal ±60.
export const TandaGempa: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly warna?: string; readonly getar?: number }> = ({ cx, cy, size = 120, mulai = 0, warna = KAPUR.chalk, getar = BELUM }) => {
  const frame = useCurrentFrame();
  const s = size / 120;
  const t = 7 / s;
  const g = frame >= getar && frame < getar + 24 ? ((patah(frame - getar) / 3) % 2 === 0 ? 6 : -6) : 0;
  return (
    <g transform={`translate(${cx + g} ${cy}) scale(${s})`}>
      <Garis d="M-6 -60 L10 -30 L-10 0 L10 30 L-4 60" mulai={mulai} lama={12} tebal={t * 1.2} warna={warna} />
      <Garis kasar={0.5} d="M-34 -22 Q-44 0 -34 22 M-52 -34 Q-68 0 -52 34 M30 -22 Q40 0 30 22 M48 -34 Q64 0 48 34" mulai={mulai + 6} lama={10} tebal={t * 0.8} warna={warna} />
    </g>
  );
};
