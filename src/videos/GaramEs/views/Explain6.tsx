import type React from "react";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, Garam, TermometerBeku } from "../assets/kit";

export const Explain6: React.FC<SceneProps> = ({ at }) => {
  const lebihDingin = at("lebih dingin");

  return (
    <Bandingkan
      judul="Suhu campuran lebih dingin"
      sorotJudul="dingin"
      cepat
      kiri={{
        teks: "es biasa",
        at: 0,
        gambar: ({ x, y }) => (
          <g>
            <TermometerBeku x={x - 50} y={y + 15} level={0.5} awal={0.5} mulai={0} size={0.9} />
            <BalokEs x={x + 65} y={y + 70} size={0.55} mulai={0} />
          </g>
        ),
      }}
      kanan={{
        teks: "es + garam",
        at: lebihDingin,
        gambar: ({ x, y }) => (
          <g>
            <TermometerBeku x={x - 50} y={y + 15} level={0.15} awal={0.5} mulai={lebihDingin} size={0.9} />
            <BalokEs x={x + 65} y={y + 70} size={0.55} mulai={lebihDingin} puddle />
            <Garam x={x + 65} y={y - 45} size={0.55} sprinkle={1} mulai={lebihDingin} jar={false} />
          </g>
        ),
      }}
    />
  );
};
