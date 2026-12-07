import type React from "react";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { GelasAir, PanciKompor, TermometerAir } from "../assets/kit";

export const Explain4: React.FC<SceneProps> = ({ at }) => {
  const tenangAt = at("tenang");
  return (
    <Bandingkan
      judul="Tampak tenang tapi panas"
      sorotJudul="panas"
      cepat
      kiri={{
        teks: "kompor",
        at: 0,
        gambar: ({ x, y }) => (
          <g>
            <PanciKompor x={x - 35} y={y + 25} size={0.68} mulai={0} />
            <TermometerAir x={x + 95} y={y + 10} level={0.78} awal={0.45} mulai={0} size={0.72} />
          </g>
        ),
      }}
      kanan={{
        teks: "microwave",
        at: tenangAt,
        gambar: ({ x, y }) => (
          <g>
            <GelasAir x={x - 35} y={y + 25} size={0.75} boil={0} mulai={tenangAt} />
            <TermometerAir x={x + 85} y={y + 10} level={0.96} awal={0.6} mulai={tenangAt} size={0.72} />
          </g>
        ),
      }}
    />
  );
};
