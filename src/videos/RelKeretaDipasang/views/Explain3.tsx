import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Pekerja, TumpukanRel } from "../../../paper-cut/objek";
import type { SceneProps } from "../../_shared/types";
import { Zoom, Jalur, KOTAK, Latar, Tanah, T, bantalanX } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Rel baja meluncur ke atas bantalan (kata "diletakkan"); lalu pekerja memalu dan satu per satu baut menyala (kata "Baut").
export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const rel = interpolate(frame, [at("diletakkan"), at("diletakkan") + 55], [-20, 1100], CLAMP);
  const baut = interpolate(frame, [at("Baut"), at("Baut") + 13 * 6], [2, 12], CLAMP);
  const px = Math.max(190, bantalanX(Math.max(0, Math.floor(baut) - 1)) - 40);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Zoom>
      <Latar />
      <Jalur rel={rel} baut={baut} />
      <Tanah />
      <TumpukanRel x={590} y={1420} warna={KOTAK.teks} />
      <Pekerja x={frame < at("Baut") ? 500 : px} y={1400} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} aksi={frame < at("Baut") ? "diam" : "palu"} />
      </Zoom>
    </svg>
  );
};
