import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { ApiKecil, CrossMarkKapur } from "../assets/kit";

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const tidakPanas = at("tidak memanaskan");
  const sulitBeku = at("sulit membeku");

  return (
    <Bandingkan
      judul="Bukan karena panas"
      sorotJudul="panas"
      cepat
      kiri={{
        teks: "tidak panas",
        at: tidakPanas,
        gambar: ({ x, y }) => (
          <g>
            <ApiKecil x={x} y={y + 20} size={1.25} mulai={tidakPanas} />
            <CrossMarkKapur x={x} y={y + 10} size={1.35} mulai={tidakPanas + 6} />
          </g>
        ),
      }}
      kanan={{
        teks: "sulit beku",
        at: sulitBeku,
        gambar: ({ x, y }) => (
          <g>
            {/* Kristal es di tengah, partikel air menjauh */}
            <Garis d={`M${x} ${y - 45} L${x + 40} ${y} L${x} ${y + 45} L${x - 40} ${y} Z`} mulai={sulitBeku} lama={12} warna={KAPUR.es} tebal={7} isi={KAPUR.esIsi} />
            <Garis d={`M${x - 60} ${y - 25} L${x - 105} ${y - 55} M${x + 60} ${y - 25} L${x + 105} ${y - 55} M${x - 55} ${y + 35} L${x - 100} ${y + 65} M${x + 55} ${y + 35} L${x + 100} ${y + 65}`} mulai={sulitBeku + 5} lama={10} warna={KAPUR.gold} tebal={6} />
          </g>
        ),
      }}
    />
  );
};
