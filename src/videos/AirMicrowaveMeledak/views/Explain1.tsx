import type React from "react";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { PanciKompor } from "../assets/kit";

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const dasarAt = at("dasar panci");
  return (
    <Sorot
      judul="Panas dari dasar"
      sorotJudul="dasar"
      cepat
      lensaAt={0}
      penanda={{ teks: "dasar panci", dari: { x: 240, y: 1090 }, ke: { x: 520, y: 970 }, at: dasarAt }}
      gambar={({ x, y }) => <PanciKompor x={x} y={y + 10} size={1.2} mulai={0} />}
    />
  );
};
