import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { BolaBumi, TermometerCuaca } from "../assets/kit";

export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const hangatAt = at("hangat");
  return (
    <>
      <Label teks="iklim tropis" x={540} y={535} at={hangatAt} size={60} warna={KAPUR.gold} lebar={760} />
      <Kanvas>
        <Garis kasar={1} d="M290 582 Q540 596 790 578" mulai={hangatAt + 4} lama={14} warna={KAPUR.gold} tebal={8} />
        <BolaBumi x={420} y={890} size={1.05} sorotKhatulistiwa mulai={0} />
        <TermometerCuaca x={735} y={870} level={0.85} awal={0.5} mulai={0} gerakMulai={hangatAt} size={1.05} />
      </Kanvas>
      <Label teks="suhu di atas nol" x={540} y={1175} at={hangatAt} size={46} warna={KAPUR.chalk} lebar={580} />
    </>
  );
};
