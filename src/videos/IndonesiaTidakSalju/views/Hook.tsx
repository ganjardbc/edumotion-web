import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";
import { BolaBumi, KepingSalju } from "../assets/kit";

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const saljuAt = at("salju");
  return (
    <>
      <Teks text="Kenapa Indonesia tidak pernah turun salju?" sorot="salju" size={80} top={240} mulai={-12} />
      <Kanvas>
        <BolaBumi x={450} y={940} size={1.05} mulai={0} />
        <KepingSalju x={735} y={840} size={1.15} mulai={0} />
        <Garis d="M675 780 L795 900 M795 780 L675 900" mulai={saljuAt} lama={10} warna={KAPUR.orange} tebal={11} />
      </Kanvas>
      <Label teks="tidak turun salju" x={540} y={1160} at={saljuAt} size={46} warna={KAPUR.gold} lebar={480} />
    </>
  );
};
