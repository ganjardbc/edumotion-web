import type React from "react";
import { useCurrentFrame } from "remotion";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { GelasDingin, MolekulUap } from "../assets/kit";

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const udara = at("dari udara");
  const bukanBocor = at("tidak bocor");
  return <SebabAkibat judul="Dari udara" sorotJudul="udara" renggang
    sebab={{ teks: "uap udara", at: udara, gambar: ({ x, y }) => <g transform="translate(0 -50)"><MolekulUap x={x} y={y} count={6} scale={0.95} mulai={udara} frame={frame} /></g> }}
    akibat={{ teks: "tetes di luar", at: bukanBocor, gambar: ({ x, y }) => <g><GelasDingin x={x} y={y + 25} size={0.52} drops={5} /><MolekulUap x={x - 125} y={y + 10} count={4} scale={0.48} mulai={udara} menuju frame={frame} jarak={120} /></g> }} />;
};
