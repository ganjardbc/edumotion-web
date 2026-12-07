import type React from "react";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { GelasAir } from "../assets/kit";

export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const titikAt = at("titik awal");
  const goresanAt = at("goresan kecil");
  return (
    <SebabAkibat
      judul="Butuh titik awal"
      sorotJudul="awal"
      cepat
      sebab={{
        teks: "goresan kecil",
        at: titikAt,
        gambar: ({ x, y }) => <GelasAir x={x} y={y} size={0.8} goresan mulai={titikAt} />,
      }}
      akibat={{
        teks: "gelembung terbentuk",
        at: goresanAt,
        gambar: ({ x, y }) => <GelasAir x={x} y={y} size={0.8} boil={1} goresan mulai={goresanAt} />,
      }}
    />
  );
};
