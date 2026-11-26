import type React from "react";
import { GunungApi } from "../../../dark-chalk/objek/Krakatau";
import { PerahuTerbalik } from "../../../dark-chalk/objek/Lembang";
import { PanahMendatar } from "../../../dark-chalk/objek/Tsunami";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain1: legenda dalam tiga langkah; tendangan, perahu tertelungkup, lalu menjadi gunung.
export const Explain1: React.FC<SceneProps> = ({ at }) => (
  <Langkah
    judul="Menurut legenda"
    sorotJudul="legenda"
    butir={[
      { teks: "Menendang perahu", at: at("menendang"), gambar: (k) => <PanahMendatar cx={k.x} cy={k.y} panjang={k.size * 1.1} mulai={at("menendang")} /> },
      { teks: "Tertelungkup", at: at("jatuh"), gambar: (k) => <PerahuTerbalik cx={k.x} cy={k.y + 10} size={k.size * 1.3} mulai={at("jatuh")} /> },
      { teks: "Jadi gunung", at: at("menjadi"), gambar: (k) => <GunungApi cx={k.x} cy={k.y} size={k.size * 1.3} mulai={at("menjadi")} /> },
    ]}
  />
);
