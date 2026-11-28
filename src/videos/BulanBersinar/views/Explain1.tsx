import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cahaya, Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, Langit, KOTAK, T } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Matahari (kiri atas) menyinari Bulan abu-abu (kanan bawah). Pada kata "memantulkan" Bulan ikut menyala, separuh yang menghadap Matahari.
export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const sinar = interpolate(frame, [at("Matahari"), at("Matahari") + 25], [0, 1], CLAMP);
  const pantul = interpolate(frame, [at("memantulkan"), at("memantulkan") + 18], [0, 1], CLAMP);
  const [sx, sy, bx, by] = [230, 560, 790, 1020];
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Lapis warna={T.jauh} isi={(w) => <circle cx={bx} cy={by} r={190} fill={w} />} />
      <g opacity={pantul}>
        <Nyala warna={KOTAK.teks} nyala={pantul} isi={(w) => <path d={`M ${bx} ${by - 190} A 190 190 0 0 0 ${bx} ${by + 190} A 120 190 0 0 1 ${bx} ${by - 190} Z`} fill={w} />} />
      </g>
      <g transform={`rotate(${frame * 0.5} ${sx} ${sy})`}>
        {rays.map((a) => (
          <polygon key={a} points={`${sx - 26},${sy - 190} ${sx + 26},${sy - 190} ${sx},${sy - 300}`} fill={T.cahaya} transform={`rotate(${a} ${sx} ${sy})`} />
        ))}
      </g>
      <Nyala warna={T.cahaya} isi={(w) => <circle cx={sx} cy={sy} r={150} fill={w} />} />
      <g opacity={sinar}>
        {[-70, 0, 70].map((d) => (
          <line key={d} x1={sx + 150} y1={sy + 60 + d} x2={sx + 150 + (bx - sx - 340) * sinar} y2={sy + 60 + d + (by - sy - 60) * 0.8 * sinar} stroke={T.cahaya} strokeWidth={16} strokeLinecap="round" opacity={0.85} />
        ))}
      </g>
      <Cahaya x={sx} y={sy} jari={900} warna={T.cahaya} kuat={0.35} />
      <BukitDepan />
    </svg>
  );
};
