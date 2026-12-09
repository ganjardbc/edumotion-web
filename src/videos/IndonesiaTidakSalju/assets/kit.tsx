import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";

// Kit kapur khusus video IndonesiaTidakSalju.

export const BolaBumi: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly sorotKhatulistiwa?: boolean; readonly mulai?: number }> = ({ x, y, size = 1, sorotKhatulistiwa = true, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-135 0 A135 135 0 1 0 135 0 A135 135 0 1 0 -135 0" mulai={mulai} lama={16} warna={KAPUR.es} tebal={8} isi={KAPUR.airIsi} />
    {/* Benua sederhana */}
    <Garis d="M-75 -55 Q-30 -75 -10 -30 Q-40 15 -80 -5 Z M25 -35 Q85 -50 95 10 Q55 35 20 10 Z" mulai={mulai + 4} lama={12} warna={KAPUR.daun} tebal={6} isi={KAPUR.daunIsi} />
    {sorotKhatulistiwa ? <Garis d="M-148 0 L148 0" mulai={mulai + 6} lama={10} warna={KAPUR.gold} tebal={9} /> : null}
  </g>
);

export const KepingSalju: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number; readonly warna?: string }> = ({ x, y, size = 1, mulai = 0, warna = KAPUR.es }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M0 -65 L0 65 M-56 -32 L56 32 M-56 32 L56 -32" mulai={mulai} lama={14} warna={warna} tebal={7} />
    <Garis d="M-15 -45 L0 -30 L15 -45 M-15 45 L0 30 L15 45" mulai={mulai + 5} lama={8} warna={warna} tebal={5} />
  </g>
);

export const AwanCuaca: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly tipe: "salju" | "hujan"; readonly mulai?: number }> = ({ x, y, size = 1, tipe, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-95 20 Q-125 20 -125 -10 Q-125 -45 -85 -45 Q-70 -85 -25 -85 Q20 -85 35 -55 Q80 -65 105 -30 Q125 0 95 20 Z" mulai={mulai} lama={16} warna={KAPUR.chalk} tebal={8} isi={KAPUR.debuIsi} />
    {tipe === "salju" ? (
      <g>
        <KepingSalju x={-45} y={70} size={0.35} mulai={mulai + 6} />
        <KepingSalju x={15} y={95} size={0.35} mulai={mulai + 8} />
        <KepingSalju x={65} y={65} size={0.35} mulai={mulai + 10} />
      </g>
    ) : (
      <Garis d="M-50 45 L-60 85 M0 50 L-10 90 M50 45 L40 85" mulai={mulai + 6} lama={10} warna={KAPUR.es} tebal={7} />
    )}
  </g>
);

export const DaunEmbunEs: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-130 60 Q-50 -110 130 -60 Q95 90 -130 60 Z M-125 58 Q0 0 115 -50" mulai={mulai} lama={16} warna={KAPUR.daun} tebal={8} isi={KAPUR.daunIsi} />
    {[[-35, -30], [20, -15], [70, -25]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={11} fill={KAPUR.esBeku} stroke={KAPUR.es} strokeWidth={4} />
    ))}
  </g>
);

export const PuncakEs: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-160 110 L0 -130 L160 110 Z" mulai={mulai} lama={16} warna={KAPUR.chalk} tebal={8} isi={KAPUR.debuIsi} />
    <Garis d="M-65 -32 L0 -130 L65 -32 Q0 -10 -65 -32 Z" mulai={mulai + 6} lama={10} warna={KAPUR.es} tebal={6} isi={KAPUR.esBeku} />
  </g>
);

export const TermometerCuaca: React.FC<{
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
      <Garis d={`M0 47 L0 ${-138 + (1 - suhu) * 175}`} mulai={mulai} lama={8} warna={suhu < 0.45 ? KAPUR.es : KAPUR.orange} tebal={16} />
      <Garis d="M-38 -35 L58 -35" mulai={mulai + 4} lama={6} warna={KAPUR.gold} tebal={5} />
    </g>
  );
};
