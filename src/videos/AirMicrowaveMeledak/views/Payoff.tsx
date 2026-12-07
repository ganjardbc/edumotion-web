import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { GelasAir, TermometerAir } from "../assets/kit";

export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const tertahanAt = at("tertahan");
  const pecahAt = at("pecah");
  return (
    <>
      <Label teks="panas tertahan" x={540} y={535} at={tertahanAt} size={60} warna={KAPUR.gold} lebar={760} />
      <Kanvas>
        <Garis kasar={1} d="M270 582 Q540 596 810 578" mulai={tertahanAt + 4} lama={14} warna={KAPUR.gold} tebal={8} />
        <GelasAir x={430} y={910} size={1.15} sembur={frame >= pecahAt} mulai={0} />
        <TermometerAir x={730} y={870} level={0.96} awal={0.6} mulai={0} gerakMulai={tertahanAt} size={1.05} />
      </Kanvas>
      <Label teks="bukan gelasnya pecah" x={540} y={1175} at={pecahAt} size={46} warna={KAPUR.chalk} lebar={640} />
    </>
  );
};
