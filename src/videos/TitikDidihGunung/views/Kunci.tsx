import type React from "react";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { Gunung, StarKapur, TermometerAir } from "../assets/kit";

export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const tinggiAt = at("2.400 meter");
  const mendidihAt = at("mendidih");
  const suhuAt = at("92 derajat");

  return (
    <>
      <KunciPola
        judul="Di gunung hanya 92°C"
        sorotJudul="92°C"
        keterangan="2.400 m"
        keteranganAt={tinggiAt}
        cepat
        gambar={
          <g>
            <Gunung x={360} y={960} size={1.08} mulai={0} />
            <TermometerAir x={675} y={880} level={0.76} awal={0.25} mulai={0} gerakMulai={mendidihAt} size={1.2} />
            <StarKapur x={815} y={735} size={1.1} mulai={suhuAt} />
          </g>
        }
      />
      <Label teks="92°C" x={825} y={820} at={suhuAt} size={52} warna={KAPUR.gold} lebar={140} />
    </>
  );
};
