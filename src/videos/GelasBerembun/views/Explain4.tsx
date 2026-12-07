import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Label } from "../../../dark-chalk/Label";
import { Sorot } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { GelasDingin, MolekulUap } from "../assets/kit";

export const Explain4: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const sentuh = at("menyentuh");
  return <>
    <Sorot judul="Udara dekat gelas" sorotJudul="gelas" lensaAt={sentuh}
      gambar={({ x, y }) => <g transform="translate(0 -65)">
        <Garis d={`M${x - 170} ${y - 170} Q${x - 245} ${y} ${x - 170} ${y + 170} M${x + 170} ${y - 170} Q${x + 245} ${y} ${x + 170} ${y + 170}`} mulai={at("ikut didinginkan")} lama={12} warna={KAPUR.es} tebal={12} />
        <GelasDingin x={x} y={y + 95} size={0.76} drops={3} />
        <MolekulUap x={x - 140} y={y + 5} count={5} scale={0.72} mulai={sentuh} menuju frame={frame} />
      </g>}
      penanda={{ teks: "lapisan udara", dari: { x: 540, y: 1210 }, ke: { x: 710, y: 900 }, at: at("ikut didinginkan") }} />
    <Label teks="@dipapantulis" x={540} y={1315} at={at("ikut didinginkan")} size={38} warna={KAPUR.gold} lebar={420} />
  </>;
};
