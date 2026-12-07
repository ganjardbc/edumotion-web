import type React from "react";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, CrossMarkKapur, TermometerBeku } from "../assets/kit";

export const Explain5: React.FC<SceneProps> = ({ at }) => {
  const dinginAt = at("terlalu dingin");
  const tidakMampu = at("tidak mampu");

  return (
    <Bandingkan
      judul="Ada batas suhunya"
      sorotJudul="batas"
      cepat
      kiri={{
        teks: "terlalu dingin",
        at: dinginAt,
        gambar: ({ x, y }) => <TermometerBeku x={x} y={y + 20} level={0.12} awal={0.5} mulai={dinginAt} size={1.1} />,
      }}
      kanan={{
        teks: "tetap beku",
        at: tidakMampu,
        gambar: ({ x, y }) => (
          <g>
            <BalokEs x={x} y={y + 10} size={0.95} melt={0} mulai={tidakMampu} />
            <CrossMarkKapur x={x + 75} y={y - 80} size={0.95} mulai={tidakMampu + 6} />
          </g>
        ),
      }}
    />
  );
};
