import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { KAPUR } from "../../../dark-chalk/palette";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, Garam } from "../assets/kit";

export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const lapisanAt = at("selapis tipis air");
  const larutAt = at("larut");

  return (
    <Sorot
      judul="Permukaan es"
      sorotJudul="es"
      cepat
      lensaAt={0}
      penanda={{
        teks: "lapisan air",
        dari: { x: 230, y: 580 },
        ke: { x: 465, y: 785 },
        at: lapisanAt,
      }}
      gambar={({ x, y }) => (
        <g>
          <BalokEs x={x} y={y + 35} size={1.15} mulai={0} />
          {/* Garis biru tipis di permukaan es */}
          <Garis d={`M${x - 110} ${y - 35} L${x} ${y - 82} L${x + 110} ${y - 35}`} mulai={lapisanAt} lama={12} warna={KAPUR.es} tebal={10} />
          {frame < larutAt + 14 ? (
            <g opacity={frame >= larutAt ? Math.max(0, 1 - (frame - larutAt) / 14) : 1}>
              <Garam x={x - 35} y={y - 125} size={0.85} sprinkle={1} mulai={0} jar={false} />
            </g>
          ) : null}
        </g>
      )}
    />
  );
};
