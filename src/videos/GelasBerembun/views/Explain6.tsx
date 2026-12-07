import type React from "react";
import { useCurrentFrame } from "remotion";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { GelasDingin, MolekulUap } from "../assets/kit";

export const Explain6: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const lembap = at("makin lembap");
  const banyak = at("makin banyak");
  const jumlah = frame < banyak ? 2 : frame < banyak + 14 ? 4 : 6;
  return <SebabAkibat judul="Udara lembap" sorotJudul="lembap" renggang
    sebab={{ teks: "udara lembap", at: lembap, gambar: ({ x, y }) => <g transform="translate(0 -45)"><MolekulUap x={x} y={y} count={jumlah + 2} scale={0.9} mulai={lembap} frame={frame} /></g> }}
    akibat={{ teks: "tetes di gelas", at: banyak, gambar: ({ x, y }) => <g><GelasDingin x={x} y={y + 25} size={0.52} drops={jumlah} /></g> }} />;
};
