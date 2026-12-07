import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";
import { CerekAir, Gunung, TermometerAir } from "../assets/kit";

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const mendidih = at("mendidih");
  return (
    <>
      <Teks text="Kenapa air mendidih sebelum seratus derajat?" sorot="seratus" size={82} top={240} mulai={-12} />
      <Kanvas>
        <Gunung x={240} y={1030} size={0.75} mulai={0} />
        <CerekAir x={490} y={960} size={0.92} boil={frame >= mendidih ? 1 : 0.35} mulai={0} />
        <TermometerAir x={750} y={910} level={0.78} awal={0.25} mulai={0} gerakMulai={mendidih} size={1.05} />
        <Garis d="M700 770 L805 770" mulai={mendidih} lama={10} warna={KAPUR.gold} tebal={5} />
      </Kanvas>
      <Label teks="100°C" x={840} y={770} at={mendidih} size={42} warna={KAPUR.gold} lebar={130} />
    </>
  );
};
