import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, CLAMP, Ekskavator, Jalur, Latar, Pekerja, Tanah, sumberMatahari } from "../assets/kit";

// Ekskavator menggali di kiri; hamparan kerikil tumbuh dari kiri ke kanan mulai kata "kerikil".
export const Explain1: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const kerikil = interpolate(frame, [at("kerikil"), at("kerikil") + 90], [-20, 1100], CLAMP);
  return (
    <Kotak3D tangga="senja" bloom={0.12} dolly={frame / frames} sumber={sumberMatahari()} lampu={[0.1, 0.14, 0.35]}>
      <Latar />
      <Tanah />
      <Jalur kerikil={kerikil} bantalan={0} rel={0} hidup />
      <Ekskavator x={175} y={1400} t={frame} />
      <Pekerja x={860} y={1400} t={frame} arah={-1} />
      <BandaDepan />
    </Kotak3D>
  );
};
