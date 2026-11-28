import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, Jalur, Latar, Pekerja, Tanah } from "../assets/kit";

// Matahari turun pelan di atas jalur yang sudah jadi.
export const Cta: React.FC<SceneProps> = ({ frames }) => {
  const frame = useCurrentFrame();
  return (
    <Kotak3D tangga="senja" bloom={0.12} dolly={frame / frames}>
      <Latar matahariY={760 + frame * 1.1} />
      <Tanah />
      <Jalur />
      <Pekerja x={760} y={1400} t={frame} arah={-1} />
      <Pekerja x={840} y={1396} t={frame} arah={-1} />
      <BandaDepan />
    </Kotak3D>
  );
};
