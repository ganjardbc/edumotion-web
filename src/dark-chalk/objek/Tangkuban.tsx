import type React from "react";
import { Garis } from "../Garis";
import { KAPUR } from "../palette";

// Objek kapur video TangkubanParahuLegenda: gunung berbentuk perahu terbalik, perahu kayu, figur Sangkuriang,
// dan penampang Gunung Sunda (meletus lalu kaldera dengan gunung kecil). Dirender di titik asal lalu digeser
// lewat transform (goresan kasar stabil). Gerak (putar, tendang) lewat props, bukan lewat path yang berubah.

const ISI = "rgba(242, 240, 232, 0.14)";

// Gunung bersiluet perahu terbalik. Lebar lokal ±350, dasar y=140.
export const GunungPerahu: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly warna?: string }> = ({ cx, cy, size = 700, mulai = 0, warna = KAPUR.chalk }) => {
  const s = size / 700;
  const tebal = 7 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.9} d="M-350 140 L-260 20 L-150 -70 L-70 -85 L10 -60 L90 -95 L190 -50 L350 140 Z" mulai={mulai} lama={34} tebal={tebal} warna={warna} isi={ISI} />
      <Garis kasar={0.6} d="M-420 140 H420" mulai={mulai + 10} lama={22} tebal={tebal} warna={KAPUR.abu} />
    </g>
  );
};

// Perahu kayu tegak (lambung trapesium, tiang, layar segitiga). Lebar lokal ±150. `putar` (derajat) memutar seluruh perahu.
export const PerahuKayu: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly putar?: number; readonly warna?: string }> = ({ cx, cy, size = 300, mulai = 0, putar = 0, warna = KAPUR.chalk }) => {
  const s = size / 300;
  const tebal = 7 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${putar} 0 -10)`}>
      <Garis kasar={0.9} d="M-150 0 L150 0 L100 70 L-100 70 Z" mulai={mulai} lama={22} tebal={tebal} warna={warna} isi={ISI} />
      <Garis kasar={0.6} d="M0 0 V-140" mulai={mulai + 8} lama={14} tebal={tebal} warna={warna} />
      <Garis kasar={0.9} d="M0 -140 L85 -30 L0 -30 Z" mulai={mulai + 14} lama={16} tebal={tebal} warna={warna} isi={ISI} />
    </g>
  );
};

// Figur garis Sangkuriang, berdiri di (cx, cy) = telapak kaki. `tendang` 0..1 mengayunkan kaki kanan ke depan.
export const Sangkuriang: React.FC<{ readonly cx: number; readonly cy: number; readonly tinggi?: number; readonly mulai?: number; readonly tendang?: number; readonly warna?: string }> = ({ cx, cy, tinggi = 260, mulai = 0, tendang = 0, warna = KAPUR.gold }) => {
  const s = tinggi / 260;
  const tebal = 8 / s;
  const fx = 22 + tendang * 90;
  const fy = -tendang * 75;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.7} d="M-24 -235 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0" mulai={mulai} lama={14} tebal={tebal} warna={warna} />
      <Garis kasar={0.6} d="M0 -210 L0 -100" mulai={mulai + 6} lama={12} tebal={tebal} warna={warna} />
      <Garis kasar={0.6} d="M0 -190 L-50 -135 M0 -190 L55 -140" mulai={mulai + 10} lama={14} tebal={tebal} warna={warna} />
      <Garis kasar={0.6} d="M0 -100 L-24 0" mulai={mulai + 14} lama={12} tebal={tebal} warna={warna} />
      <path d={`M0 -100 L${fx} ${fy}`} stroke={warna} strokeWidth={tebal} strokeLinecap="round" fill="none" opacity={mulai >= 0 ? 1 : 0} />
    </g>
  );
};

// Penampang Gunung Sunda. tahap "letus": kerucut tinggi berpuncak datar dengan semburan di atasnya.
// tahap "kaldera": puncak runtuh membentuk cekungan dan gunung kecil tumbuh di dalamnya. Lebar lokal ±280, dasar y=120.
export const PenampangGunung: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly mulai?: number; readonly tahap: "letus" | "kaldera"; readonly warna?: string }> = ({ cx, cy, size = 560, mulai = 0, tahap, warna = KAPUR.chalk }) => {
  const s = size / 560;
  const tebal = 8 / s;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Garis kasar={0.6} d="M-340 120 H340" mulai={mulai} lama={18} tebal={tebal} warna={KAPUR.abu} />
      {tahap === "letus" ? (
        <>
          <Garis kasar={0.9} d="M-280 120 L-80 -160 L80 -160 L280 120 Z" mulai={mulai + 6} lama={26} tebal={tebal} warna={warna} isi={ISI} />
          <Garis kasar={0.6} d="M-60 -190 L-100 -280 M0 -200 V-310 M60 -190 L100 -280" mulai={mulai + 24} lama={16} tebal={tebal} warna={KAPUR.orange} />
        </>
      ) : (
        <>
          <Garis kasar={0.9} d="M-280 120 L-150 -40 Q0 40 150 -40 L280 120 Z" mulai={mulai + 6} lama={26} tebal={tebal} warna={warna} isi={ISI} />
          <Garis kasar={0.9} d="M-30 30 L30 -50 L90 30" mulai={mulai + 26} lama={18} tebal={tebal} warna={KAPUR.gold} />
        </>
      )}
    </g>
  );
};
