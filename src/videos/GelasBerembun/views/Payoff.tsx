import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { GelasDingin, MolekulUap } from "../assets/kit";

export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const tangkap = at("menangkap");
  return <>
    <Kanvas>
      <Garis d="M260 610 Q360 530 470 600 M440 568 L470 600 L430 610" mulai={tangkap} lama={14} warna={KAPUR.gold} tebal={9} />
      <GelasDingin x={560} y={880} size={1.15} drops={6} mulai={-200} tetesMulai={tangkap + 5} />
      <MolekulUap x={220} y={610} count={5} scale={0.7} mulai={tangkap} menuju frame={frame} jarak={300} />
    </Kanvas>
    <Label teks="uap dari udara" x={540} y={1180} at={tangkap} size={48} warna={KAPUR.gold} lebar={480} />
  </>;
};
