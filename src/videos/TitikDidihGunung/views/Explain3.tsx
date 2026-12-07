import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Bandingkan } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { CerekAir, PanahTekanan } from "../assets/kit";

export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const gunungAt = at("di gunung");
  const kecilAt = at("lebih kecil");
  const butuhAt = at("dibutuhkan");
  const panahPendek = interpolate(frame, [kecilAt, kecilAt + 18], [105, 52], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Bandingkan
      judul="Dorongan yang dibutuhkan"
      sorotJudul="dibutuhkan"
      kiri={{
        teks: "pantai",
        at: 0,
        gambar: ({ x, y }) => (
          <g>
            <PanahTekanan x={x + 25} y={y - 175} arah="bawah" panjang={105} warna={KAPUR.es} mulai={0} />
            <PanahTekanan x={x - 25} y={y + 10} arah="atas" panjang={105} warna={KAPUR.orange} mulai={0} />
            <CerekAir x={x} y={y + 90} size={0.72} boil={0.8} mulai={0} />
          </g>
        ),
      }}
      kanan={{
        teks: "gunung",
        at: gunungAt,
        gambar: ({ x, y }) => (
          <g>
            <PanahTekanan x={x + 25} y={y - 140} arah="bawah" panjang={panahPendek} warna={KAPUR.es} mulai={gunungAt} />
            {frame >= butuhAt ? <PanahTekanan x={x - 25} y={y - 10} arah="atas" panjang={52} warna={KAPUR.orange} mulai={butuhAt} /> : null}
            <CerekAir x={x} y={y + 90} size={0.72} boil={1} mulai={gunungAt} />
          </g>
        ),
      }}
    />
  );
};
