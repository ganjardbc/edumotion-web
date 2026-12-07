import type React from "react";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { GelasAir, Microwave } from "../assets/kit";

export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const seluruhAt = at("seluruh air");
  return (
    <Sorot
      judul="Panas dari dalam"
      sorotJudul="dalam"
      cepat
      lensaAt={0}
      penanda={{ teks: "panas merata", dari: { x: 250, y: 570 }, ke: { x: 495, y: 840 }, at: seluruhAt }}
      gambar={({ x, y }) => (
        <g>
          <Microwave x={x} y={y + 10} size={1.05} gelombang mulai={0} />
          <GelasAir x={x - 35} y={y + 25} size={0.65} mulai={0} />
        </g>
      )}
    />
  );
};
