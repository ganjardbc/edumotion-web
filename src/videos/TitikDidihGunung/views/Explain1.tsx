import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Bandingkan } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { Gunung, PanahTekanan, Pantai } from "../assets/kit";

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const gunungAt = at("Di gunung");
  const kecilAt = at("lebih kecil");
  const pantaiAt = at("di pantai");
  const panahGunung = interpolate(frame, [kecilAt, kecilAt + 20], [120, 62], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Bandingkan
      judul="Tekanan udara"
      sorotJudul="Tekanan"
      cepat
      kiri={{
        teks: "gunung",
        at: gunungAt,
        gambar: ({ x, y }) => (
          <g>
            <PanahTekanan x={x} y={y - 165} arah="bawah" panjang={panahGunung} warna={KAPUR.gold} mulai={gunungAt} />
            <Gunung x={x} y={y + 85} size={0.68} mulai={gunungAt} />
          </g>
        ),
      }}
      kanan={{
        teks: "pantai",
        at: pantaiAt,
        gambar: ({ x, y }) => (
          <g>
            <PanahTekanan x={x} y={y - 175} arah="bawah" panjang={145} warna={KAPUR.es} mulai={pantaiAt} />
            <Pantai x={x} y={y + 95} size={0.68} mulai={pantaiAt} />
          </g>
        ),
      }}
    />
  );
};
