import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";

export const Cta: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const rumah = at("di rumahmu");
  return <>
    <Kanvas>
      <Garis d="M190 490 Q540 430 890 490 L890 1180 Q540 1240 190 1180 Z" mulai={0} lama={20} warna={KAPUR.chalk} tebal={8} />
      {frame >= rumah ? <g fill={KAPUR.es}>
        <circle cx={330} cy={700} r={15} /><circle cx={360} cy={840} r={12} /><circle cx={750} cy={660} r={17} /><circle cx={720} cy={960} r={13} />
      </g> : null}
    </Kanvas>
    <Label teks="?" x={540} y={920} at={0} size={240} warna={KAPUR.gold} />
    <Label teks="tulis di komentar" x={540} y={1100} at={rumah} size={46} warna={KAPUR.gold} lebar={520} />
  </>;
};
