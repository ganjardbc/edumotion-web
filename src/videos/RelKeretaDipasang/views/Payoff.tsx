import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, Jalur, Kereta, Latar, Pekerja, Tanah, sumberMatahari } from "../assets/kit";

// Jalur selesai; kereta melintas tepat di kata "kereta", tiga pekerja menonton.
export const Payoff: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const x = -1300 + Math.max(0, frame - (at("kereta") - 30)) * 20;
  return (
    <Kotak3D tangga="senja" bloom={0.12} dolly={frame / frames} sumber={sumberMatahari()} lampu={[0.1, 0.14, 0.35]}>
      <Latar />
      <Tanah />
      <Jalur />
      <Kereta kiri={x} />
      {[200, 290, 380].map((px, i) => (
        <Pekerja key={px} x={px} y={1390 + i * 6} t={frame} arah={i === 1 ? -1 : 1} />
      ))}
      <BandaDepan />
    </Kotak3D>
  );
};
