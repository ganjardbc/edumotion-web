import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";
import { GelasDingin } from "../assets/kit";

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const kata = at("berkeringat");
  const jatuh = interpolate(frame, [kata + 7, kata + 30], [0, 145], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <>
    <Teks text="Kenapa gelas dingin bisa berkeringat?" sorot="berkeringat" size={86} top={240} mulai={-12} />
    <Kanvas>
      <Garis d="M450 740 L530 700 L610 740 L610 830 L530 870 L450 830 Z M450 740 L530 780 L610 740 M530 780 L530 870" mulai={0} lama={18} warna={KAPUR.es} tebal={8} isi={KAPUR.esIsi} />
      <GelasDingin x={540} y={990} size={1.2} drops={frame >= kata ? Math.min(6, 1 + Math.floor((frame - kata) / 5)) : 0} mulai={0} />
      {frame >= kata + 7 ? <path d={`M710 ${670 + jatuh} C690 ${700 + jatuh} 692 ${722 + jatuh} 710 ${725 + jatuh} C728 ${722 + jatuh} 730 ${700 + jatuh} 710 ${670 + jatuh} Z`} fill={KAPUR.esIsi} stroke={KAPUR.es} strokeWidth={6} /> : null}
    </Kanvas>
  </>;
};
