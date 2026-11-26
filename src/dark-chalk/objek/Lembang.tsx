import type React from "react";
import { Garis } from "../Garis";
import { KAPUR } from "../palette";

// Objek kapur video seri Lembang (KenapaLembangDingin, TeropongBintangLembang, TangkubanParahuPerahu, SesarLembang).
// Semua berpusat di (cx, cy); `size` = lebar kira-kira (lebar lokal ±200). Path digambar di titik asal lalu digeser
// lewat transform supaya goresan kasar stabil. Status props: draf (menunggu tinjauan Ganjar).

const ISI = "rgba(242, 240, 232, 0.14)";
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
