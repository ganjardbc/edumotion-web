import type React from "react";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { PenampangTanah } from "../../../dark-chalk/objek/Gempa";
import { KAPUR } from "../../../dark-chalk/palette";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Payoff: sesar ada, aktif, dan layak diwaspadai; tiap butir muncul saat disebut.
export const Payoff: React.FC<SceneProps> = ({ at }) => (
  <Langkah
    judul="Tiga hal soal sesar"
    sorotJudul="sesar"
    butir={[
      { teks: "Sesar itu ada", at: at("ada"), gambar: (k) => <PenampangTanah cx={k.x} cy={k.y} size={k.size} rumah={false} geser={false} mulai={at("ada")} retak={at("ada") + 8} /> },
      { teks: "Aktif", at: at("aktif"), gambar: (k) => <Ikon nama="bolt" cx={k.x} cy={k.y} size={k.size * 0.8} mulai={at("aktif")} warna={KAPUR.gold} /> },
      { teks: "Layak diwaspadai", at: at("diwaspadai"), gambar: (k) => <Ikon nama="eye" cx={k.x} cy={k.y} size={k.size * 0.8} mulai={at("diwaspadai")} warna={KAPUR.orange} /> },
    ]}
  />
);
