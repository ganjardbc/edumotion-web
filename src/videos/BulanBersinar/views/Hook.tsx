import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cahaya, Lapis, Nyala, lereng } from "../../../paper-cut/Kertas";
import { FONT_KAPUR } from "../../../dark-chalk/font";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, Langit, KOTAK, T } from "../assets/kit";

// Bulan terbit dari balik gunung kertas; cahayanya menyala. Judul video penuh sejak frame 1 (untuk sampul).
export const Hook: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const naik = interpolate(frame, [0, 45], [260, 0], { extrapolateRight: "clamp" });
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Nyala warna={KOTAK.teks} nyala={interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" })} isi={(w) => <circle cx={540} cy={780 + naik} r={250} fill={w} />} />
      <Lapis warna={T.jauh} isi={(w) => <path d={lereng([[-80, 1180], [200, 980], [480, 1160], [760, 940], [1160, 1140]])} fill={w} />} />
      <Cahaya x={540} y={900} jari={1000} warna={T.cahaya} kuat={0.4} />
      <Lapis warna={T.tengah} geser={-frame * 0.3} isi={(w) => <path d={lereng([[-120, 1360], [300, 1200], [620, 1350], [900, 1220], [1200, 1340]])} fill={w} />} />
      {["Kenapa Bulan", "bersinar?"].map((teks, k) => (
        <g key={teks}>
          <Lapis warna={KOTAK.teks} isi={(w) => <rect x={210} y={250 + k * 140} width={660} height={120} rx={8} fill={w} />} />
          <text x={540} y={250 + k * 140 + 60} textAnchor="middle" dominantBaseline="central" fontFamily={FONT_KAPUR} fontSize={78} fill={T.depan}>{teks}</text>
        </g>
      ))}
      <BukitDepan />
    </svg>
  );
};
