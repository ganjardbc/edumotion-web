import type React from "react";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { GelasDingin, TermometerBanding } from "../assets/kit";

export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const ukur = at("termometer");
  const dingin = at("lebih dingin");
  const mulaiGelas = at("Gelas berisi es");
  return <Bandingkan judul="Suhu di sekitar gelas" sorotJudul="Suhu" cepat
    kiri={{ teks: "dinding gelas", at: mulaiGelas, gambar: ({ x, y }) => <g transform="translate(0 -55)"><GelasDingin x={x - 65} y={y + 70} size={0.38} drops={2} mulai={mulaiGelas} /><TermometerBanding x={x + 72} y={y} level={0.24} awal={0.82} mulai={mulaiGelas} turunMulai={dingin} /></g> }}
    kanan={{ teks: "udara ruangan", at: ukur, gambar: ({ x, y }) => <g transform="translate(0 -55)"><TermometerBanding x={x} y={y} level={0.78} mulai={ukur} /></g> }} />;
};
