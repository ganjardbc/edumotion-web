import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { TermometerCuaca } from "../assets/kit";

export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const indonesiaAt = at("Indonesia");
  const lautAt = at("laut hangat");
  const panasAt = at("lembap");
  return (
    <SebabAkibat
      judul="Dikelilingi laut hangat"
      sorotJudul="hangat"
      cepat
      sebab={{
        teks: "laut hangat",
        at: indonesiaAt,
        gambar: ({ x, y }) => (
          <g>
            <Garis d={`M${x - 150} ${y + 15} Q${x - 75} ${y - 10} ${x} ${y + 15} Q${x + 75} ${y + 40} ${x + 150} ${y + 15}`} mulai={indonesiaAt} lama={10} warna={KAPUR.es} tebal={8} />
            <Garis d={`M${x - 140} ${y + 45} Q${x - 70} ${y + 20} ${x} ${y + 45} Q${x + 70} ${y + 70} ${x + 140} ${y + 45}`} mulai={indonesiaAt + 3} lama={10} warna={KAPUR.es} tebal={7} />
            <Garis d={`M${x - 125} ${y + 75} Q${x - 60} ${y + 52} ${x} ${y + 75} Q${x + 60} ${y + 98} ${x + 125} ${y + 75}`} mulai={indonesiaAt + 5} lama={10} warna={KAPUR.es} tebal={6} />
            <Garis d={`M${x - 65} ${y - 15} Q${x - 80} ${y - 50} ${x - 60} ${y - 82} M${x} ${y - 20} Q${x - 15} ${y - 55} ${x + 5} ${y - 88} M${x + 60} ${y - 15} Q${x + 45} ${y - 50} ${x + 65} ${y - 82}`} mulai={lautAt} lama={10} warna={KAPUR.orange} tebal={7} />
          </g>
        ),
      }}
      akibat={{
        teks: "udara hangat",
        at: panasAt,
        gambar: ({ x, y }) => <TermometerCuaca x={x} y={y} level={0.85} awal={0.5} mulai={panasAt} size={0.85} />,
      }}
    />
  );
};
