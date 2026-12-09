import type React from "react";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { AwanCuaca, DaunEmbunEs } from "../assets/kit";

export const Explain5: React.FC<SceneProps> = ({ at }) => {
  const embunAt = at("embun");
  return (
    <Bandingkan
      judul="Embun es bukan salju"
      sorotJudul="Embun"
      cepat
      kiri={{
        teks: "salju awan",
        at: 0,
        gambar: ({ x, y }) => <AwanCuaca x={x} y={y} tipe="salju" size={0.95} mulai={0} />,
      }}
      kanan={{
        teks: "embun es Dieng",
        at: embunAt,
        gambar: ({ x, y }) => <DaunEmbunEs x={x} y={y + 15} size={1.0} mulai={embunAt} />,
      }}
    />
  );
};
