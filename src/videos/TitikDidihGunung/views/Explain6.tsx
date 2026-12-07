import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Sorot } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { CheckMarkKapur, PanahTekanan, PanciPresto } from "../assets/kit";

export const Explain6: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const prestoAt = at("Panci presto");
  const tekanAt = at("menaikkan tekanan");
  const panjang = interpolate(frame, [tekanAt, tekanAt + 18], [45, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Sorot
      judul="Solusinya panci presto"
      sorotJudul="presto"
      cepat
      lensaAt={0}
      penanda={{
        teks: "panci presto",
        dari: { x: 220, y: 610 },
        ke: { x: 430, y: 760 },
        at: prestoAt,
      }}
      gambar={({ x, y }) => (
        <g>
          <PanciPresto x={x} y={y + 30} size={1.15} mulai={0} />
          {frame >= tekanAt ? <PanahTekanan x={x - 50} y={y - 18} arah="bawah" panjang={panjang} warna={KAPUR.gold} mulai={tekanAt} /> : null}
          {frame >= tekanAt ? <PanahTekanan x={x + 50} y={y - 18} arah="bawah" panjang={panjang} warna={KAPUR.gold} mulai={tekanAt} /> : null}
          <CheckMarkKapur x={x + 175} y={y - 135} size={1.1} mulai={tekanAt + 8} />
        </g>
      )}
    />
  );
};
