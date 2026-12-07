import type React from "react";
import { useCurrentFrame } from "remotion";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { MolekulUap } from "../assets/kit";

export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const uap = at("uap air");
  const hilang = at("tidak terlihat");
  const opacity = frame >= hilang && frame < hilang + 20 ? 0.08 : 1;
  return <Sorot judul="Uap air" sorotJudul="Uap" lensaAt={0} cepat
    gambar={({ x, y }) => <g transform="translate(0 -60)" opacity={opacity}><MolekulUap x={x} y={y} count={6} scale={1.25} mulai={uap} frame={frame} /></g>} />;
};
