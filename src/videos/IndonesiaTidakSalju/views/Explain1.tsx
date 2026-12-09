import type React from "react";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { AwanCuaca, TermometerCuaca } from "../assets/kit";

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const awalAt = at("uap air");
  const nolAt = at("nol derajat");
  const awanAt = at("di awan");
  return (
    <SebabAkibat
      judul="Syarat terbentuk salju"
      sorotJudul="salju"
      cepat
      sebab={{
        teks: "di bawah 0°C",
        at: awalAt,
        gambar: ({ x, y }) => <TermometerCuaca x={x} y={y} level={0.22} awal={0.6} mulai={awalAt} gerakMulai={nolAt} size={0.85} />,
      }}
      akibat={{
        teks: "kristal salju",
        at: awanAt,
        gambar: ({ x, y }) => <AwanCuaca x={x} y={y} tipe="salju" size={0.95} mulai={awanAt} />,
      }}
    />
  );
};
