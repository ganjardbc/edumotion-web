import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";
import { TanahKering, TetesHujan } from "../assets/kit";

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const bauAt = at("bau hujan");
  return (
    <>
      <Teks text="Kenapa bau hujan bikin tenang?" sorot="bau hujan" size={84} top={240} mulai={-12} />
      <Kanvas>
        <TetesHujan x={440} y={760} size={0.85} mulai={0} />
        <TetesHujan x={630} y={730} size={0.75} mulai={4} />
        <TanahKering x={540} y={1020} size={1.15} aerosol={frame >= bauAt} mulai={0} />
      </Kanvas>
      <Label teks="bau hujan" x={540} y={1185} at={bauAt} size={46} warna={KAPUR.gold} lebar={320} />
    </>
  );
};
