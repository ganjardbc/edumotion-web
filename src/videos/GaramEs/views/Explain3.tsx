import type React from "react";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { TermometerBeku } from "../assets/kit";

export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const asinAt = at("Air asin");
  const nolAt = at("nol derajat");

  return (
    <Bandingkan
      judul="Titik beku turun"
      sorotJudul="turun"
      cepat
      kiri={{
        teks: "air biasa",
        at: 0,
        gambar: ({ x, y }) => <TermometerBeku x={x} y={y + 20} level={0.5} awal={0.75} mulai={0} gerakMulai={nolAt} size={1.1} />,
      }}
      kanan={{
        teks: "air asin",
        at: asinAt,
        gambar: ({ x, y }) => <TermometerBeku x={x} y={y + 20} level={0.22} awal={0.75} mulai={asinAt} gerakMulai={nolAt} size={1.1} />,
      }}
    />
  );
};
