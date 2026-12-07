import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Pop } from "../../../dark-chalk/Kanvas";
import { KAPUR } from "../../../dark-chalk/palette";

// Props kapur khusus video GelasBerembun; koordinat pusat memakai kanvas 1080 × 1920.
export const GelasDingin: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly drops?: number; readonly mulai?: number; readonly tetesMulai?: number }> = ({ x, y, size = 1, drops = 0, mulai = 0, tetesMulai }) => {
  const frame = useCurrentFrame();
  const tetes = [[-83, -104], [77, -52], [-92, 9], [91, 70], [-62, 132], [71, 166]] as const;
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M-125 -220 L-98 185 Q0 218 98 185 L125 -220" mulai={mulai} lama={18} tebal={9} />
      <Garis d="M-125 -220 Q0 -190 125 -220 M-98 185 Q0 217 98 185" mulai={mulai + 4} lama={10} tebal={7} warna={KAPUR.es} />
      <Garis d="M-74 -110 L74 -110 L66 -25 L-66 -25 Z" mulai={mulai + 4} lama={12} tebal={5} warna={KAPUR.es} isi={KAPUR.esIsi} />
      {tetes.slice(0, drops).map(([dx, dy], i) => (
        <g key={i} opacity={tetesMulai === undefined || i < 4 ? 0.95 : interpolate(frame, [tetesMulai + (i - 4) * 7, tetesMulai + (i - 4) * 7 + 4], [0, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <path d={`M${dx} ${dy - 17} C${dx - 13} ${dy + 1} ${dx - 12} ${dy + 16} ${dx} ${dy + 16} C${dx + 13} ${dy + 16} ${dx + 13} ${dy + 1} ${dx} ${dy - 17} Z`} fill={KAPUR.esIsi} stroke={KAPUR.es} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};

const TITIK_UAP = [[-150, -110], [142, -145], [-160, 0], [164, 20], [-132, 112], [135, 130], [-10, -190], [15, 185], [-80, 172], [86, -180]] as const;
export const MolekulUap: React.FC<{ readonly x: number; readonly y: number; readonly count?: number; readonly mulai?: number; readonly menuju?: boolean; readonly frame?: number; readonly scale?: number; readonly jarak?: number }> = ({ x, y, count = 6, mulai = 0, menuju = false, frame = 0, scale = 1, jarak = 140 }) => (
  <g opacity={frame < mulai ? 0 : 1}>
    {TITIK_UAP.slice(0, count).map(([dx, dy], i) => {
      const bergerak = menuju ? Math.min(1, Math.max(0, (frame - mulai) / 24)) : 0;
      const px = x + (dx * (1 - bergerak) + (menuju ? jarak * bergerak : Math.sin(frame / 10 + i) * 5)) * scale;
      const py = y + (dy * (1 - bergerak) + (menuju ? -dy * bergerak * 0.25 : Math.cos(frame / 11 + i) * 5)) * scale;
      return <g key={i} opacity={count < 5 && i % 2 === 0 ? 0.52 : 0.95}><circle cx={px} cy={py} r={(17 + (i % 3) * 3) * scale} fill={KAPUR.es} /><circle cx={px + 5 * scale} cy={py - 5 * scale} r={5 * scale} fill={KAPUR.chalk} /></g>;
    })}
  </g>
);

export const TetesEmbun: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <Pop at={mulai}>
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[-54, 0, 54].map((dx, i) => <path key={i} d={`M${dx} -50 C${dx - 25} -16 ${dx - 21} 18 ${dx} 22 C${dx + 22} 18 ${dx + 25} -16 ${dx} -50 Z`} fill={KAPUR.esIsi} stroke={KAPUR.es} strokeWidth={6} opacity={1 - i * 0.12} />)}
      <Garis d="M-72 68 Q0 95 72 68" mulai={mulai} lama={10} warna={KAPUR.gold} tebal={6} />
    </g>
  </Pop>
);

export const DaunEmbun: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-150 80 Q-70 -145 150 -95 Q126 110 -150 80 Z M-145 77 Q-24 -4 135 -85" mulai={mulai} lama={18} warna={KAPUR.daun} tebal={8} isi={KAPUR.daunIsi} />
    {[-40, 26, 88].map((dx, i) => <circle key={i} cx={dx} cy={-56 + i * 18} r={10} fill={KAPUR.es} stroke={KAPUR.chalk} strokeWidth={3} />)}
  </g>
);

export const TermometerBanding: React.FC<{ readonly x: number; readonly y: number; readonly level: number; readonly awal?: number; readonly mulai?: number; readonly turunMulai?: number }> = ({ x, y, level, awal = level, mulai = 0, turunMulai }) => {
  const frame = useCurrentFrame();
  const mulaiTurun = turunMulai ?? mulai;
  const suhu = interpolate(frame, [mulaiTurun, mulaiTurun + 28], [awal, level], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <g>
    <Garis d={`M${x} ${y - 135} L${x} ${y + 80} M${x - 26} ${y + 52} A42 42 0 1 0 ${x + 26} ${y + 52} L${x + 26} ${y - 135} Q${x} ${y - 165} ${x - 26} ${y - 135} Z`} mulai={mulai} lama={14} warna={KAPUR.chalk} tebal={8} />
    <Garis d={`M${x} ${y + 47} L${x} ${y - 135 + (1 - suhu) * 170}`} mulai={mulai} lama={8} warna={suhu < 0.5 ? KAPUR.es : KAPUR.orange} tebal={16} />
    {[0, 1, 2, 3].map((i) => <Garis key={i} d={`M${x + 35} ${y - 115 + i * 52} L${x + 55} ${y - 115 + i * 52}`} mulai={mulai + 3 + i} lama={4} warna={KAPUR.chalk} tebal={5} />)}
  </g>;
};
