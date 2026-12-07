import type React from "react";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { GelasAir, TermometerAir } from "../assets/kit";

export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const suhuAt = at("seratus derajat");
  return (
    <>
      <KunciPola
        judul="Lewat seratus derajat tanpa bergelembung"
        sorotJudul="seratus"
        keterangan="superheating"
        keteranganAt={suhuAt}
        cepat
        gambar={
          <g>
            <GelasAir x={400} y={910} size={1.22} boil={0} mulai={0} />
            <TermometerAir x={685} y={880} level={0.96} awal={0.45} mulai={0} gerakMulai={suhuAt} size={1.2} />
          </g>
        }
      />
      <Label teks=">100°C" x={800} y={760} at={suhuAt} size={46} warna={KAPUR.orange} lebar={160} />
    </>
  );
};
