import type React from "react";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Pop } from "../../../dark-chalk/Kanvas";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain3: kiri langit terhalang pohon, kanan langit terbuka berbintang dengan siluet kota kecil saat "kota".
export const Explain3: React.FC<SceneProps> = ({ at }) => (
  <Bandingkan
    judul="Langit terbuka"
    sorotJudul="terbuka"
    kiri={{
      teks: "Terhalang",
      at: at("Dari"),
      gambar: ({ x, y }) => (
        <>
          <Ikon nama="trees" cx={x} cy={y + 20} size={280} mulai={at("Dari")} warna={KAPUR.daun} />
          <Ikon nama="star" cx={x} cy={y - 150} size={70} mulai={at("Dari") + 16} warna={KAPUR.abu} />
        </>
      ),
    }}
    kanan={{
      teks: "Terbuka",
      at: at("tidak"),
      gambar: ({ x, y }) => (
        <>
          <Ikon nama="star" cx={x - 70} cy={y - 130} size={90} mulai={at("tidak")} warna={KAPUR.gold} />
          <Ikon nama="star" cx={x + 80} cy={y - 40} size={70} mulai={at("tidak") + 6} warna={KAPUR.gold} />
          <Ikon nama="star" cx={x - 20} cy={y + 30} size={60} mulai={at("tidak") + 12} warna={KAPUR.gold} />
          <Pop at={at("kota")}>
            <Ikon nama="school" cx={x} cy={y + 150} size={110} mulai={at("kota")} />
          </Pop>
        </>
      ),
    }}
  />
);
