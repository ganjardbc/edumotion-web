import type React from "react";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { KAPUR } from "../../../dark-chalk/palette";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Payoff: tiga alasan berurutan, tiap butir muncul saat disebut.
export const Payoff: React.FC<SceneProps> = ({ at }) => (
  <Langkah
    judul="Tiga alasan di Lembang"
    sorotJudul="alasan"
    butir={[
      { teks: "Lahan Bosscha", at: at("lahan"), gambar: (k) => <Ikon nama="leaf" cx={k.x} cy={k.y} size={k.size * 0.8} mulai={at("lahan")} warna={KAPUR.daun} /> },
      { teks: "Langit terbuka", at: at("langit"), gambar: (k) => <Ikon nama="star" cx={k.x} cy={k.y} size={k.size * 0.8} mulai={at("langit")} warna={KAPUR.gold} /> },
      { teks: "Dekat kota", at: at("dekat"), gambar: (k) => <Ikon nama="school" cx={k.x} cy={k.y} size={k.size * 0.8} mulai={at("dekat")} /> },
    ]}
  />
);
