import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";
import { GelasAir, Microwave } from "../assets/kit";

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const meledakAt = at("meledak");
  return (
    <>
      <Teks text="Kenapa air di microwave bisa meledak?" sorot="meledak" size={82} top={240} mulai={-12} />
      <Kanvas>
        <Microwave x={480} y={960} size={1.2} gelombang={frame < meledakAt} mulai={0} />
        <GelasAir x={435} y={970} size={0.85} sembur={frame >= meledakAt} mulai={0} />
      </Kanvas>
      {frame < meledakAt ? <Label teks="air tenang" x={435} y={1150} at={0} size={44} warna={KAPUR.es} lebar={260} /> : null}
      <Label teks="meledak!" x={735} y={760} at={meledakAt} size={48} warna={KAPUR.orange} lebar={220} />
    </>
  );
};
