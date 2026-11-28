import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, Jalur, Kereta, Latar, Pekerja, Tanah, sumberMatahari } from "../assets/kit";

// Jalur sudah jadi: kereta melintas, dua pekerja menonton dari depan. Judul video penuh sejak frame 1 (untuk sampul).
export const Hook: React.FC<SceneProps> = ({ frames }) => {
  const frame = useCurrentFrame();
  return (
    <Kotak3D tangga="senja" bloom={0.12} dolly={frame / frames} sumber={sumberMatahari()} lampu={[0.1, 0.14, 0.35]}>
      <Latar />
      <Tanah />
      <Jalur />
      <Kereta kiri={-1250 + frame * 22} />
      <Pekerja x={200} y={1390} t={frame} />
      <Pekerja x={290} y={1400} t={frame} arah={-1} />
      <Judul3D teks="Bagaimana rel" muncul={1} y={0.16} w={0.26} />
      <Judul3D teks="kereta dipasang?" muncul={1} y={0.105} w={0.26} />
      <BandaDepan />
    </Kotak3D>
  );
};
