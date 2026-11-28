import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, Baut, CLAMP, Jalur, Latar, Pekerja, Tanah, TumpukanRel, bantalanX, sumberMatahari } from "../assets/kit";

// Rel baja meluncur ke atas bantalan (kata "diletakkan"); lalu pekerja memalu dan satu per satu baut menyala (kata "Baut").
export const Explain3: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const rel = interpolate(frame, [at("diletakkan"), at("diletakkan") + 55], [-20, 1100], CLAMP);
  const baut = interpolate(frame, [at("Baut"), at("Baut") + 13 * 6], [2, 12], CLAMP);
  const px = Math.max(190, bantalanX(Math.max(0, Math.floor(baut) - 1)) - 40);
  const palu = frame >= at("Baut");
  return (
    <Kotak3D tangga="senja" bloom={0.12} dolly={frame / frames} sumber={sumberMatahari()} lampu={[0.1, 0.14, 0.35]}>
      <Latar />
      <Tanah />
      <Jalur rel={rel} hidup />
      {palu ? <Baut baut={baut} /> : null}
      <TumpukanRel x={590} y={1420} />
      <Pekerja x={palu ? px : 500} y={1400} t={frame} aksi={palu ? "palu" : "diam"} />
      <BandaDepan />
    </Kotak3D>
  );
};
