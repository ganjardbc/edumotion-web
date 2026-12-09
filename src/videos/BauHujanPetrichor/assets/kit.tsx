import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";

// Kit kapur khusus video BauHujanPetrichor.

export const TanahKering: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly aerosol?: boolean;
  readonly mulai?: number;
}> = ({ x, y, size = 1, aerosol = false, mulai = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M-185 35 L185 35 L185 110 L-185 110 Z" mulai={mulai} lama={14} warna={KAPUR.coklat} tebal={8} isi={KAPUR.debuIsi} />
      {/* Retakan tanah */}
      <Garis d="M-95 35 L-75 72 L-105 105 M0 35 L18 68 L-8 105 M95 35 L78 75 L102 105" mulai={mulai + 4} lama={12} warna={KAPUR.coklatTua} tebal={6} />
      {aerosol
        ? [[-85, -35], [-25, -65], [30, -45], [85, -70], [0, -100]].map(([ax, ay], i) => {
            const naik = ((frame * 0.16 + i * 0.4) % 1) * 45;
            return <circle key={i} cx={ax} cy={ay - naik} r={8 + (i % 2) * 3} fill={KAPUR.gold} opacity={0.9 - naik / 60} />;
          })
        : null}
    </g>
  );
};

export const TetesHujan: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M0 -70 C-48 -10 -44 45 0 55 C44 45 48 -10 0 -70 Z" mulai={mulai} lama={14} warna={KAPUR.es} tebal={8} isi={KAPUR.esIsi} />
  </g>
);

export const BakteriTanah: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-55 -25 Q0 -60 55 -25 Q75 0 55 25 Q0 60 -55 25 Q-75 0 -55 -25 Z" mulai={mulai} lama={14} warna={KAPUR.daun} tebal={7} isi={KAPUR.daunIsi} />
    <circle cx={-18} cy={0} r={8} fill={KAPUR.gold} />
    <circle cx={18} cy={-6} r={7} fill={KAPUR.gold} />
    <circle cx={6} cy={14} r={6} fill={KAPUR.gold} />
  </g>
);

export const HidungKapur: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-20 -95 Q-10 -20 -45 35 Q-65 65 -20 78 Q20 82 35 55" mulai={mulai} lama={14} warna={KAPUR.chalk} tebal={8} />
    <Garis d="M-95 45 Q-65 30 -40 50 M-90 75 Q-60 65 -35 72" mulai={mulai + 5} lama={10} warna={KAPUR.gold} tebal={5} />
  </g>
);

export const OtakMemori: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly nyala?: boolean; readonly mulai?: number }> = ({ x, y, size = 1, nyala = true, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-85 15 Q-105 -55 -40 -75 Q0 -95 45 -70 Q105 -55 85 15 Q80 65 25 65 Q0 50 -25 65 Q-80 65 -85 15 Z" mulai={mulai} lama={16} warna={KAPUR.chalk} tebal={8} isi="rgba(242, 240, 232, 0.1)" />
    <Garis d="M0 -72 L0 50 M-55 -20 Q-25 -35 -15 -5 M55 -20 Q25 -35 15 -5" mulai={mulai + 5} lama={10} warna={KAPUR.abu} tebal={5} />
    {nyala ? <circle cx={22} cy={18} r={22} fill="rgba(244, 185, 66, 0.35)" stroke={KAPUR.gold} strokeWidth={6} /> : null}
  </g>
);
