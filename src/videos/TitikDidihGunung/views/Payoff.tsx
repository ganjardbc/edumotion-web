import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { Gunung, TermometerAir } from "../assets/kit";

export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const tidakSelalu = at("tidak selalu");
  const tekananAt = at("tekanan udara");

  return (
    <>
      <Label teks="mendidih = tekanan" x={540} y={535} at={tidakSelalu} size={60} warna={KAPUR.gold} lebar={760} />
      <Kanvas>
        <Garis kasar={1} d="M250 582 Q540 596 830 578" mulai={tidakSelalu + 4} lama={14} warna={KAPUR.gold} tebal={8} />
        <Gunung x={370} y={910} size={0.9} mulai={0} />
        <TermometerAir x={730} y={860} level={0.76} awal={0.96} mulai={0} gerakMulai={tidakSelalu} size={1.05} />
      </Kanvas>
      <Label teks="tekanan udara" x={540} y={1175} at={tekananAt} size={48} warna={KAPUR.chalk} lebar={480} />
    </>
  );
};
