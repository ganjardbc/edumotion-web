import type React from "react";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola/Judul";
import type { SceneProps } from "../../_shared/types";
import { TanahKering } from "../assets/kit";

export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const petrichorAt = at("petrichor");
  return (
    <>
      <Judul teks="Namanya petrichor" sorot="petrichor" />
      <Kanvas>
        <TanahKering x={540} y={920} size={1.5} aerosol mulai={0} />
        <Pop at={petrichorAt} durasi={6}>
          <line x1={260} y1={590} x2={470} y2={880} stroke={KAPUR.gold} strokeWidth={6} strokeLinecap="round" />
          <circle cx={470} cy={880} r={10} fill={KAPUR.gold} />
        </Pop>
      </Kanvas>
      <Label teks="petrichor" x={260} y={545} at={petrichorAt} size={48} warna={KAPUR.gold} lebar={320} />
    </>
  );
};
