import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Pop } from "../../../dark-chalk/Kanvas";
import { KAPUR } from "../../../dark-chalk/palette";

// Props kapur khusus video GaramEs; koordinat pusat memakai kanvas 1080 × 1920.

export const BalokEs: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly melt?: number;
  readonly mulai?: number;
  readonly puddle?: boolean;
}> = ({ x, y, size = 1, melt = 0, mulai = 0, puddle = false }) => {
  const s = size * (1 - melt * 0.42);
  const dy = melt * 32;
  return (
    <g transform={`translate(${x} ${y})`}>
      {puddle || melt > 0.05 ? (
        <ellipse cx={0} cy={78 * size} rx={125 * size * (0.7 + melt * 0.4)} ry={20 * size} fill={KAPUR.airIsi} stroke={KAPUR.es} strokeWidth={4} />
      ) : null}
      <g transform={`translate(0 ${dy}) scale(${s})`}>
        {/* Balok es 3D kapur */}
        <Garis d="M-95 -45 L0 -85 L95 -45 L95 55 L0 95 L-95 55 Z" mulai={mulai} lama={16} warna={KAPUR.es} tebal={8} isi={KAPUR.esIsi} />
        <Garis d="M-95 -45 L0 -5 L95 -45 M0 -5 L0 95" mulai={mulai + 4} lama={12} warna={KAPUR.es} tebal={6} />
        {/* Kilau es */}
        <Garis d="M-55 -28 L-20 -42 M-62 5 L-35 -6" mulai={mulai + 7} lama={8} warna={KAPUR.chalk} tebal={4} />
      </g>
    </g>
  );
};

const BUTIR_GARAM = [
  [-24, 20],
  [8, 32],
  [28, 18],
  [-12, 54],
  [18, 64],
  [-32, 82],
  [4, 92],
  [30, 86],
] as const;

export const Garam: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly sprinkle?: number;
  readonly mulai?: number;
  readonly jar?: boolean;
}> = ({ x, y, size = 1, sprinkle = 0, mulai = 0, jar = true }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {jar ? (
        <g transform="rotate(-28)">
          <Garis d="M-36 -65 L36 -65 L42 35 Q0 48 -42 35 Z" mulai={mulai} lama={14} warna={KAPUR.chalk} tebal={7} isi="rgba(242, 240, 232, 0.14)" />
          <Garis d="M-32 -65 L-26 -90 L26 -90 L32 -65" mulai={mulai + 3} lama={10} warna={KAPUR.gold} tebal={6} />
        </g>
      ) : null}
      {sprinkle > 0
        ? BUTIR_GARAM.map(([bx, by], i) => {
            const jatuh = ((frame * 0.14 + i * 0.35) % 1) * 55 * sprinkle;
            return (
              <rect
                key={i}
                x={bx}
                y={by + jatuh}
                width={9}
                height={9}
                rx={2}
                fill={KAPUR.chalk}
                opacity={0.92 - jatuh / 85}
              />
            );
          })
        : null}
    </g>
  );
};

export const MangkukEsKrim: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly mulai?: number;
  readonly padat?: boolean;
}> = ({ x, y, size = 1, mulai = 0, padat = true }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    {/* Wadah luar es + garam */}
    <Garis d="M-135 -25 L-110 85 Q0 110 110 85 L135 -25" mulai={mulai} lama={14} warna={KAPUR.es} tebal={7} isi={KAPUR.airIsi} />
    {/* Mangkuk dalam */}
    <Garis d="M-85 -35 L-68 50 Q0 68 68 50 L85 -35 Z" mulai={mulai + 4} lama={14} warna={KAPUR.chalk} tebal={7} isi="rgba(242, 240, 232, 0.16)" />
    {/* Es krim di dalam mangkuk */}
    {padat ? (
      <Garis d="M-66 -35 Q-45 -88 0 -86 Q45 -88 66 -35 Q0 -20 -66 -35 Z" mulai={mulai + 8} lama={12} warna={KAPUR.gold} tebal={7} isi="rgba(244, 185, 66, 0.28)" />
    ) : null}
  </g>
);

export const TermometerBeku: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly level: number;
  readonly awal?: number;
  readonly mulai?: number;
  readonly gerakMulai?: number;
  readonly size?: number;
  readonly nolY?: number;
}> = ({ x, y, level, awal = level, mulai = 0, gerakMulai, size = 1 }) => {
  const frame = useCurrentFrame();
  const mulaiGerak = gerakMulai ?? mulai;
  const suhu = interpolate(frame, [mulaiGerak, mulaiGerak + 24], [awal, level], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis
        d="M0 -145 L0 80 M-26 52 A42 42 0 1 0 26 52 L26 -145 Q0 -175 -26 -145 Z"
        mulai={mulai}
        lama={14}
        warna={KAPUR.chalk}
        tebal={8}
      />
      <Garis
        d={`M0 47 L0 ${-138 + (1 - suhu) * 175}`}
        mulai={mulai}
        lama={8}
        warna={suhu < 0.45 ? KAPUR.es : KAPUR.gold}
        tebal={16}
      />
      {/* Garis patokan 0°C di tengah */}
      <Garis d="M-38 -35 L58 -35" mulai={mulai + 4} lama={6} warna={KAPUR.gold} tebal={5} />
      {[0, 1, 2, 3].map((i) => (
        <Garis key={i} d={`M34 ${-115 + i * 52} L54 ${-115 + i * 52}`} mulai={mulai + 3 + i} lama={4} warna={KAPUR.chalk} tebal={5} />
      ))}
    </g>
  );
};

export const ApiKecil: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis
      d="M-55 55 Q-65 0 -15 -45 Q-5 -85 15 -95 Q10 -45 45 -25 Q70 5 52 55 Z"
      mulai={mulai}
      lama={12}
      warna={KAPUR.orange}
      tebal={8}
      isi="rgba(237, 120, 83, 0.25)"
    />
  </g>
);

export const CrossMarkKapur: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <Pop at={mulai}>
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M-40 -40 L40 40 M40 -40 L-40 40" mulai={mulai} lama={10} warna={KAPUR.orange} tebal={11} />
    </g>
  </Pop>
);

export const StarKapur: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <Pop at={mulai}>
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M0 -36 L10 -10 L38 -8 L16 10 L24 38 L0 22 L-24 38 L-16 10 L-38 -8 L-10 -10 Z" mulai={mulai} lama={12} warna={KAPUR.gold} tebal={6} isi="rgba(244, 185, 66, 0.25)" />
    </g>
  </Pop>
);
