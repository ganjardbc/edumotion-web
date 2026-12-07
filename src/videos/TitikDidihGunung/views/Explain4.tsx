import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { CerekAir, TermometerAir } from "../assets/kit";

export const Explain4: React.FC<SceneProps> = ({ at }) => {
  const tidakSepanas = at("tidak perlu sepanas");

  return (
    <Bandingkan
      judul="Suhu mulai mendidih"
      sorotJudul="mendidih"
      cepat
      kiri={{
        teks: "pantai",
        at: 0,
        gambar: ({ x, y }) => (
          <g>
            <Garis d={`M${x - 120} ${y - 147} L${x + 60} ${y - 147}`} mulai={0} lama={10} warna={KAPUR.gold} tebal={4} />
            <TermometerAir x={x - 40} y={y - 40} level={0.96} awal={0.35} mulai={0} size={0.82} />
            <CerekAir x={x + 55} y={y + 120} size={0.5} boil={1} mulai={0} />
          </g>
        ),
      }}
      kanan={{
        teks: "gunung",
        at: tidakSepanas,
        gambar: ({ x, y }) => (
          <g>
            <Garis d={`M${x - 120} ${y - 147} L${x + 60} ${y - 147}`} mulai={tidakSepanas} lama={10} warna={KAPUR.gold} tebal={4} />
            <TermometerAir x={x - 40} y={y - 40} level={0.7} awal={0.35} mulai={tidakSepanas} size={0.82} />
            <CerekAir x={x + 55} y={y + 120} size={0.5} boil={1} mulai={tidakSepanas} />
          </g>
        ),
      }}
    />
  );
};
