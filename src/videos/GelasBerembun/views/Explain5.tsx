import type React from "react";
import { useCurrentFrame } from "remotion";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { DaunEmbun, GelasDingin, MolekulUap, TetesEmbun } from "../assets/kit";

export const Explain5: React.FC<SceneProps> = ({ at }) => {
  const mulai = at("Proses uap menjadi cair");
  const rumput = at("rumput");
  const frame = useCurrentFrame();
  return <Bandingkan judul="Gelas dan embun" sorotJudul="embun" cepat
    kiri={{ teks: "gelas dingin", at: mulai, gambar: ({ x, y }) => <g transform="translate(0 -45)"><GelasDingin x={x + 18} y={y + 65} size={0.65} drops={frame < mulai + 18 ? 2 : 6} /><MolekulUap x={x - 95} y={y - 105} count={4} scale={0.5} mulai={mulai} menuju={frame >= mulai + 5} frame={frame} jarak={210} /><TetesEmbun x={x + 115} y={y - 18} size={0.42} mulai={mulai + 12} /></g> }}
    kanan={{ teks: "embun pagi", at: rumput, gambar: ({ x, y }) => <g transform="translate(0 -45)"><DaunEmbun x={x} y={y} size={0.85} mulai={rumput} /></g> }} />;
};
