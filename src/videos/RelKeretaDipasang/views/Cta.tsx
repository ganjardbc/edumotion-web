import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, CLAMP, Jalur, Latar, Pekerja, Tanah, sumberMatahari } from "../assets/kit";

// Matahari terbenam di balik gunung: cahaya belakang ikut turun dan meredup.
export const Cta: React.FC<SceneProps> = ({ frames }) => {
  const frame = useCurrentFrame();
  // Matahari (r 110) hilang di balik puncak (y ≈ 860) sekitar akhir scene.
  const matahariY = interpolate(frame, [0, frames], [760, 1010], CLAMP);
  return (
    <Kotak3D tangga="senja" bloom={0.12} dolly={frame / frames} sumber={sumberMatahari(matahariY)} lampu={[0.1, 0.14, 0.35]} nyala={interpolate(frame, [0, frames], [1, 0.45], CLAMP)}>
      <Latar matahariY={matahariY} />
      <Tanah />
      <Jalur />
      <Pekerja x={760} y={1400} t={frame} arah={-1} />
      <Pekerja x={840} y={1396} t={frame} arah={-1} />
      <BandaDepan />
    </Kotak3D>
  );
};
