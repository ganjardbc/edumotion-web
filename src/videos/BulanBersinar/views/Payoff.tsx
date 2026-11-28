import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cahaya, Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, Langit, KOTAK, T } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Langit gelap dulu, lalu Bulan menyala terang; pada "matamu" denyut cahaya berjalan dari Bulan ke Bumi.
export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const terang = interpolate(frame, [at("terang"), at("terang") + 20], [0, 1], CLAMP);
  const jalan = interpolate(frame, [at("matamu") - 20, at("matamu") + 30], [0, 1], CLAMP);
  const [bx, by, ex, ey] = [250, 640, 830, 1080];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Lapis warna={T.jauh} isi={(w) => <circle cx={bx} cy={by} r={150} fill={w} />} />
      <Nyala warna={KOTAK.teks} nyala={terang} isi={(w) => <circle cx={bx} cy={by} r={150} fill={w} />} />
      <Lapis warna={T.tengah} isi={(w) => <circle cx={ex} cy={ey} r={190} fill={w} />} />
      <line x1={bx + 150} y1={by + 60} x2={ex - 170} y2={ey - 50} stroke={KOTAK.teks} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.6 * terang} />
      <Nyala warna={KOTAK.teks} nyala={jalan > 0 && jalan < 1 ? 1 : 0} isi={(w) => <circle cx={bx + 150 + (ex - 170 - bx - 150) * jalan} cy={by + 60 + (ey - 50 - by - 60) * jalan} r={26} fill={w} />} />
      <Nyala warna={T.cahaya} nyala={interpolate(jalan, [0.9, 1], [0, 1], CLAMP)} isi={(w) => <rect x={ex - 90} y={ey + 20} width={70} height={56} fill={w} />} />
      <Cahaya x={bx} y={by} jari={800} warna={KOTAK.teks} kuat={0.3 * terang} />
      <BukitDepan />
    </svg>
  );
};
