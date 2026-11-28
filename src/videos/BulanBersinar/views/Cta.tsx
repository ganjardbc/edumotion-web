import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, Bulan, Langit, KOTAK, T } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Empat fase Bulan muncul berurutan pada kata "berubah-ubah".
export const Cta: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const mulai = at("berubah-ubah");
  const fase = [0, 0.45, 0.8, 1.05];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Lapis warna={T.tengah} isi={(w) => <rect x={60} y={620} width={960} height={300} rx={150} fill={w} />} />
      {fase.map((f, i) => (
        <Nyala key={i} warna={KOTAK.teks} nyala={interpolate(frame, [mulai + i * 10, mulai + i * 10 + 12], [0, 1], CLAMP)} isi={(w) => <Bulan x={180 + i * 240} y={770} r={90} warna={w} tutup={T.tengah} fase={f} />} />
      ))}
      <BukitDepan />
    </svg>
  );
};
