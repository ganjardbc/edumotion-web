import type React from "react";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { AwanCuaca, TermometerCuaca } from "../assets/kit";

export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const hangatAt = at("terlalu hangat");
  return (
    <KunciPola
      judul="Awan kita terlalu hangat"
      sorotJudul="hangat"
      keterangan="hujan, bukan salju"
      keteranganAt={hangatAt}
      cepat
      gambar={
        <g>
          <AwanCuaca x={430} y={880} tipe="hujan" size={1.25} mulai={0} />
          <TermometerCuaca x={740} y={880} level={0.85} awal={0.5} mulai={0} gerakMulai={hangatAt} size={1.2} />
        </g>
      }
    />
  );
};
