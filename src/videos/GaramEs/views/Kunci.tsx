import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, StarKapur } from "../assets/kit";

export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const mencairAt = at("mencair");
  const melt = interpolate(frame, [mencairAt, mencairAt + 24], [0.1, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <KunciPola
      judul="Es menyentuh air asin mencair"
      sorotJudul="mencair"
      keterangan="es mencair"
      keteranganAt={mencairAt}
      cepat
      gambar={
        <g>
          <BalokEs x={540} y={880} size={1.45} melt={melt} mulai={0} puddle />
          <StarKapur x={740} y={730} size={1.15} mulai={mencairAt} />
        </g>
      }
    />
  );
};
