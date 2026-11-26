import type React from "react";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { GunungApi } from "../../../dark-chalk/objek/Krakatau";
import { KAPUR } from "../../../dark-chalk/palette";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Payoff: lahir dari letusan (gunung berasap), lalu masih hidup (jantung emas).
export const Payoff: React.FC<SceneProps> = ({ at }) => (
  <SebabAkibat
    judul="Gunung yang masih hidup"
    sorotJudul="hidup"
    sebab={{ teks: "Lahir dari letusan", at: at("lahir"), gambar: (k) => <GunungApi cx={k.x} cy={k.y} size={k.size * 1.6} mulai={at("lahir")} asap={at("letusan")} /> }}
    akibat={{ teks: "Masih hidup", at: at("hidup"), gambar: (k) => <Ikon nama="heart" cx={k.x} cy={k.y} size={k.size * 1.0} mulai={at("hidup")} warna={KAPUR.orange} /> }}
  />
);
