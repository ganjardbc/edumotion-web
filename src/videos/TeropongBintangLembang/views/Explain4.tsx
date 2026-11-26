import type React from "react";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Pop } from "../../../dark-chalk/Kanvas";
import { Teleskop } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain4: teleskop Zeiss kapur; ujung dua lensa menyala saat "lensa"; kilau bintang saat "berfungsi".
export const Explain4: React.FC<SceneProps> = ({ at }) => (
  <Sorot
    judul="Dua lensa, 60 cm"
    sorotJudul="60"
    gambar={({ x, y }) => (
      <>
        <Teleskop cx={x - 30} cy={y + 20} size={500} mulai={at("Teleskop")} lensa={at("lensa")} />
        <Pop at={at("berfungsi")}>
          <Ikon nama="star" cx={x + 190} cy={y - 170} size={90} mulai={at("berfungsi")} warna={KAPUR.gold} />
        </Pop>
      </>
    )}
    penanda={{ teks: "Dua lensa", dari: { x: 760, y: 1225 }, ke: { x: 690, y: 790 }, at: at("lensa") }}
  />
);
