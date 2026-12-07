import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { GelasDingin, MolekulUap, TetesEmbun, TermometerBanding } from "../assets/kit";

export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const titik = at("titik embun");
  const bawah = at("Di bawah suhu itu");
  const tetes = at("tetes cair");
  const level = interpolate(frame, [bawah, bawah + 24], [0.82, 0.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <KunciPola judul="Uap menjadi tetes" sorotJudul="tetes" keterangan="titik embun" keteranganAt={titik}
    gambar={<g transform="translate(0 -55)">
      <GelasDingin x={700} y={1000} size={0.68} drops={frame >= tetes ? 6 : 0} tetesMulai={tetes} />
      <MolekulUap x={455} y={850} count={4} scale={0.7} mulai={titik} menuju={frame >= tetes} frame={frame} jarak={220} />
      <TermometerBanding x={330} y={875} level={level} awal={0.82} mulai={0} />
      <Garis d="M270 790 L298 790 M390 790 L440 790" mulai={0} lama={8} warna={KAPUR.gold} tebal={8} />
      <Garis d="M535 950 Q580 930 620 930 M602 914 L620 930 L601 944" mulai={tetes} lama={12} warna={KAPUR.gold} tebal={7} />
      {frame >= tetes ? <TetesEmbun x={590} y={900} size={0.48} mulai={tetes} /> : null}
    </g>} />;
};
