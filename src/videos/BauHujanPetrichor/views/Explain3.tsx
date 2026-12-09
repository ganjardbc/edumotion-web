import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { BakteriTanah } from "../assets/kit";

export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const geosminAt = at("geosmin");
  const tumbuhanAt = at("tumbuhan");
  return (
    <Langkah
      judul="Asal aroma tanah"
      sorotJudul="aroma"
      butir={[
        {
          teks: "bakteri tanah",
          at: 0,
          gambar: ({ x, y }) => <BakteriTanah x={x} y={y} size={0.9} mulai={0} />,
        },
        {
          teks: "senyawa geosmin",
          at: geosminAt,
          gambar: ({ x, y }) => (
            <g>
              <Garis d={`M${x - 32} ${y + 4} L${x + 28} ${y - 22} L${x + 16} ${y + 28} Z`} mulai={geosminAt} lama={10} warna={KAPUR.chalk} tebal={5} />
              <circle cx={x - 32} cy={y + 4} r={18} fill={KAPUR.gold} />
              <circle cx={x + 28} cy={y - 22} r={16} fill={KAPUR.gold} />
              <circle cx={x + 16} cy={y + 28} r={14} fill={KAPUR.gold} />
            </g>
          ),
        },
        {
          teks: "minyak tumbuhan",
          at: tumbuhanAt,
          gambar: ({ x, y }) => (
            <g>
              <Garis d={`M${x - 72} ${y + 32} Q${x - 22} ${y - 50} ${x + 72} ${y - 28} Q${x + 50} ${y + 50} ${x - 72} ${y + 32} Z`} mulai={tumbuhanAt} lama={12} warna={KAPUR.daun} tebal={7} isi={KAPUR.daunIsi} />
              <circle cx={x - 10} cy={y - 4} r={10} fill={KAPUR.gold} />
              <circle cx={x + 25} cy={y + 12} r={9} fill={KAPUR.gold} />
            </g>
          ),
        },
      ]}
    />
  );
};
