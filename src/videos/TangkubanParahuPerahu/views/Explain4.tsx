import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Batu } from "../../../dark-chalk/objek/Batu";
import { SebabAkibat } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";

// Explain4: sebab = sungai terhalang batu; akibat = genangan danau.
export const Explain4: React.FC<SceneProps> = ({ at }) => (
  <SebabAkibat
    judul="Diduga membendung Sungai Citarum"
    sorotJudul="Diduga"
    sebab={{
      teks: "Citarum terbendung",
      at: at("membendung"),
      gambar: (k) => (
        <>
          <Garis kasar={1} d={`M${k.x - 260} ${k.y} Q${k.x - 190} ${k.y - 50} ${k.x - 120} ${k.y} T${k.x - 20} ${k.y}`} mulai={at("membendung")} lama={20} warna={KAPUR.es} />
          <Batu cx={k.x + 80} cy={k.y} size={220} mulai={at("membendung") + 8} />
        </>
      ),
    }}
    akibat={{
      teks: "Danau Bandung Purba",
      at: at("menggenang"),
      gambar: (k) => (
        <>
          <Garis kasar={1} d={`M${k.x - 200} ${k.y} a200 70 0 1 0 400 0 a200 70 0 1 0 -400 0`} mulai={at("menggenang")} lama={24} warna={KAPUR.es} isi={KAPUR.airIsi} />
          <Garis kasar={1} d={`M${k.x - 90} ${k.y - 10} q20 -16 40 0 t40 0 M${k.x + 20} ${k.y + 20} q20 -16 40 0 t40 0`} mulai={at("menggenang") + 12} lama={16} warna={KAPUR.es} tebal={6} />
        </>
      ),
    }}
  />
);
