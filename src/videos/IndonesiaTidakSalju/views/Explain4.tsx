import type React from "react";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola/Judul";
import type { SceneProps } from "../../_shared/types";
import { PuncakEs } from "../assets/kit";

export const Explain4: React.FC<SceneProps> = ({ at }) => {
  const jayaAt = at("Jayawijaya");
  return (
    <>
      <Judul teks="Puncak tinggi bersalju" sorot="tinggi" />
      <Kanvas>
        <PuncakEs x={540} y={920} size={1.7} mulai={0} />
        <Pop at={jayaAt} durasi={6}>
          <line x1={250} y1={590} x2={520} y2={720} stroke={KAPUR.gold} strokeWidth={6} strokeLinecap="round" />
          <circle cx={520} cy={720} r={10} fill={KAPUR.gold} />
        </Pop>
      </Kanvas>
      <Label teks="Jayawijaya" x={250} y={545} at={jayaAt} size={48} warna={KAPUR.gold} lebar={340} />
    </>
  );
};
