import type React from "react";
import { GunungApi } from "../../../dark-chalk/objek/Krakatau";
import { Kaldera } from "../../../dark-chalk/objek/Lembang";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain2: sebab = Gunung Sunda meletus (asap); akibat = puncak runtuh jadi kaldera.
export const Explain2: React.FC<SceneProps> = ({ at }) => (
  <SebabAkibat
    judul="Gunung Sunda runtuh"
    sorotJudul="runtuh"
    sebab={{ teks: "Meletus besar", at: at("meletus"), gambar: (k) => <GunungApi cx={k.x} cy={k.y} size={k.size * 1.5} mulai={at("meletus")} getar={at("meletus")} asap={at("meletus")} /> }}
    akibat={{ teks: "Runtuh jadi kaldera", at: at("runtuh"), gambar: (k) => <Kaldera cx={k.x} cy={k.y + 10} size={k.size * 1.5} mulai={at("runtuh")} /> }}
  />
);
