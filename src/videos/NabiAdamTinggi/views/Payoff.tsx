import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola/Judul";
import type { SceneProps } from "../../_shared/types";

export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const mulaiAwal = at("Perkiraannya");
  const angkaAt = at("dua puluh delapan");
  const gedungAt = at("gedung");

  return (
    <>
      <Judul teks="Sekitar 28–39 meter" sorot="28–39" at={mulaiAwal} />
      <Kanvas>
        {/* Garis tanah */}
        <Garis d="M190 1105 L890 1105" mulai={mulaiAwal} lama={16} warna={KAPUR.gold} tebal={8} />
        {/* Skala ukur vertikal di kiri */}
        <Garis
          d="M235 1105 L235 620 M205 1105 L265 1105 M215 1024 L255 1024 M205 943 L265 943 M215 862 L255 862 M205 781 L265 781 M215 700 L255 700 M205 620 L265 620"
          mulai={mulaiAwal}
          lama={22}
          warna={KAPUR.chalk}
          tebal={8}
        />
        {/* Siluet gedung 9–12 lantai di kanan sebagai pembanding */}
        <Garis
          d="M660 1105 L660 620 L840 620 L840 1105 M645 620 L855 620 M725 1105 L725 1045 L775 1045 L775 1105"
          mulai={gedungAt}
          lama={20}
          tebal={7}
        />
        {[660, 735, 810, 885, 960].map((y, i) => (
          <Garis
            key={y}
            d={`M695 ${y} L732 ${y} L732 ${y + 42} L695 ${y + 42} Z M768 ${y} L805 ${y} L805 ${y + 42} L768 ${y + 42} Z`}
            mulai={gedungAt + 4 + i * 2}
            lama={8}
            tebal={5}
          />
        ))}
      </Kanvas>
      <Label teks="≈ 28–39 m" x={475} y={800} at={angkaAt} size={94} warna={KAPUR.gold} lebar={330} />
      <Label teks="perkiraan" x={475} y={910} at={mulaiAwal + 6} size={44} lebar={280} />
      <Label teks="9–12 lantai" x={750} y={565} at={gedungAt + 6} size={44} warna={KAPUR.gold} lebar={260} />
      <Label teks="perkiraan ukuran hasta" x={540} y={1205} at={gedungAt + 8} size={48} lebar={760} />
    </>
  );
};
