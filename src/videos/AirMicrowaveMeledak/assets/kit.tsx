import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";

// Kit kapur khusus video AirMicrowaveMeledak.

export const GelasAir: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly boil?: number;
  readonly sembur?: boolean;
  readonly goresan?: boolean;
  readonly mulai?: number;
}> = ({ x, y, size = 1, boil = 0, sembur = false, goresan = false, mulai = 0 }) => {
  const frame = useCurrentFrame();
  const fase = frame * 0.28;
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M-85 -110 L-70 95 Q0 115 70 95 L85 -110" mulai={mulai} lama={14} warna={KAPUR.chalk} tebal={8} />
      <Garis d="M-85 -110 Q0 -95 85 -110" mulai={mulai + 2} lama={8} warna={KAPUR.chalk} tebal={6} />
      <Garis d="M-76 -25 Q0 -34 76 -25 L68 92 Q0 110 -68 92 Z" mulai={mulai + 3} lama={12} warna={KAPUR.es} tebal={5} isi={KAPUR.airIsi} />
      {goresan ? (
        <g>
          <Garis d="M-68 30 L-52 44 M-64 46 L-50 32" mulai={mulai + 4} lama={8} warna={KAPUR.gold} tebal={5} />
          <circle cx={-59} cy={38} r={22} fill="none" stroke={KAPUR.gold} strokeWidth={4} strokeDasharray="6 6" />
        </g>
      ) : null}
      {boil > 0
        ? [[-30, 50], [18, 60], [-8, 25], [35, 32]].map(([bx, by], i) => {
            const naik = ((fase + i * 1.4) % 3.5) * 18 * boil;
            return <circle key={i} cx={bx} cy={by - naik} r={7 + (i % 2) * 3} fill={KAPUR.esIsi} stroke={KAPUR.es} strokeWidth={4} />;
          })
        : null}
      {sembur ? (
        <g>
          <Garis d="M-20 -45 Q-60 -165 -115 -225 M0 -50 L0 -255 M20 -45 Q60 -165 115 -225" mulai={mulai} lama={10} warna={KAPUR.orange} tebal={9} />
          {[[-105, -205], [-35, -245], [38, -235], [105, -195], [-60, -155], [65, -155]].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={10} fill={KAPUR.es} stroke={KAPUR.gold} strokeWidth={3} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

export const PanciKompor: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => {
  const frame = useCurrentFrame();
  const fase = frame * 0.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M-110 -75 L-100 80 Q0 100 100 80 L110 -75 Z" mulai={mulai} lama={14} warna={KAPUR.chalk} tebal={8} />
      <Garis d="M-98 -15 Q0 -25 98 -15 L92 78 Q0 95 -92 78 Z" mulai={mulai + 3} lama={10} warna={KAPUR.es} tebal={5} isi={KAPUR.airIsi} />
      {[[-40, 60], [-10, 65], [22, 60], [45, 65]].map(([bx, by], i) => {
        const naik = ((fase + i * 1.1) % 3) * 20;
        return <circle key={i} cx={bx} cy={by - naik} r={7} fill={KAPUR.esIsi} stroke={KAPUR.es} strokeWidth={4} />;
      })}
      <Garis d="M-60 120 Q-40 92 -20 118 Q0 88 20 118 Q40 92 60 120" mulai={mulai + 4} lama={10} warna={KAPUR.orange} tebal={7} />
    </g>
  );
};

export const Microwave: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly gelombang?: boolean; readonly mulai?: number }> = ({ x, y, size = 1, gelombang = true, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-190 -120 L190 -120 L190 120 L-190 120 Z" mulai={mulai} lama={16} warna={KAPUR.chalk} tebal={8} />
    <Garis d="M-165 -95 L90 -95 L90 95 L-165 95 Z" mulai={mulai + 4} lama={12} warna={KAPUR.abu} tebal={6} isi="rgba(0,0,0,0.16)" />
    <Garis d="M120 -75 L160 -75 M120 -40 L160 -40 M140 35 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0" mulai={mulai + 6} lama={10} warna={KAPUR.gold} tebal={6} />
    {gelombang ? (
      <Garis d="M-145 -45 Q-120 -65 -95 -45 Q-70 -25 -45 -45 M65 -45 Q40 -65 15 -45 Q-10 -25 -35 -45" mulai={mulai + 7} lama={12} warna={KAPUR.orange} tebal={5} />
    ) : null}
  </g>
);

export const Sendok: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size}) rotate(22)`}>
    <Garis d="M0 -130 L0 35" mulai={mulai} lama={10} warna={KAPUR.gold} tebal={8} />
    <Garis d="M-18 35 A18 28 0 1 0 18 35 A18 28 0 1 0 -18 35" mulai={mulai + 4} lama={10} warna={KAPUR.gold} tebal={7} isi="rgba(244, 185, 66, 0.22)" />
  </g>
);

export const TermometerAir: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly level: number;
  readonly awal?: number;
  readonly mulai?: number;
  readonly gerakMulai?: number;
  readonly size?: number;
}> = ({ x, y, level, awal = level, mulai = 0, gerakMulai, size = 1 }) => {
  const frame = useCurrentFrame();
  const mulaiGerak = gerakMulai ?? mulai;
  const suhu = interpolate(frame, [mulaiGerak, mulaiGerak + 24], [awal, level], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M0 -145 L0 80 M-26 52 A42 42 0 1 0 26 52 L26 -145 Q0 -175 -26 -145 Z" mulai={mulai} lama={14} warna={KAPUR.chalk} tebal={8} />
      <Garis d={`M0 47 L0 ${-138 + (1 - suhu) * 175}`} mulai={mulai} lama={8} warna={suhu > 0.8 ? KAPUR.orange : KAPUR.gold} tebal={16} />
      <Garis d="M-38 -95 L58 -95" mulai={mulai + 4} lama={6} warna={KAPUR.gold} tebal={5} />
    </g>
  );
};
