import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, Langit, KOTAK, T } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Seratus kotak kertas: 12 menyala satu per satu pada kata "dua belas"; sisanya gelap.
export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const mulai = at("dua");
  const kotak = Array.from({ length: 100 }, (_, i) => i);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Lapis warna={T.tengah} isi={(w) => <rect x={150} y={450} width={780} height={780} rx={24} fill={w} />} />
      {kotak.map((i) => {
        const x = 190 + (i % 10) * 76;
        const y = 490 + Math.floor(i / 10) * 76;
        const terang = i < 12;
        const nyala = terang ? interpolate(frame, [mulai + i * 4, mulai + i * 4 + 8], [0, 1], CLAMP) : 0;
        return (
          <g key={i}>
            <rect x={x} y={y} width={58} height={58} rx={8} fill={T.langit} opacity={0.75} />
            {terang ? <Nyala warna={KOTAK.teks} nyala={nyala} isi={(w) => <rect x={x} y={y} width={58} height={58} rx={8} fill={w} />} /> : null}
          </g>
        );
      })}
      <BukitDepan />
    </svg>
  );
};
