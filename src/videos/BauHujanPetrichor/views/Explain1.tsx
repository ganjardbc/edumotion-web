import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { HidungKapur, TetesHujan } from "../assets/kit";

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const tidakBau = at("tidak punya bau");
  return (
    <Bandingkan
      judul="Air hujan tak berbau"
      sorotJudul="tak berbau"
      cepat
      kiri={{
        teks: "air murni",
        at: 0,
        gambar: ({ x, y }) => <TetesHujan x={x} y={y + 15} size={1.45} mulai={0} />,
      }}
      kanan={{
        teks: "tanpa bau",
        at: tidakBau,
        gambar: ({ x, y }) => (
          <g>
            <HidungKapur x={x + 25} y={y + 15} size={1.1} mulai={tidakBau} />
            <Garis d={`M${x - 75} ${y - 40} L${x + 65} ${y + 70} M${x + 65} ${y - 40} L${x - 75} ${y + 70}`} mulai={tidakBau + 6} lama={10} warna={KAPUR.orange} tebal={10} />
          </g>
        ),
      }}
    />
  );
};
