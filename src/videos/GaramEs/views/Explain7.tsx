import type React from "react";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, Garam, MangkukEsKrim } from "../assets/kit";

export const Explain7: React.FC<SceneProps> = ({ at }) => {
  const esKrimAt = at("es krim");

  return (
    <Langkah
      judul="Trik es krim sendiri"
      sorotJudul="es krim"
      butir={[
        {
          teks: "wadah es + garam",
          at: 0,
          gambar: ({ x, y }) => (
            <g>
              <BalokEs x={x - 25} y={y + 10} size={0.5} mulai={0} />
              <Garam x={x + 35} y={y - 25} size={0.5} sprinkle={1} mulai={0} jar={false} />
            </g>
          ),
        },
        {
          teks: "mangkuk di dalam",
          at: Math.max(8, esKrimAt - 10),
          gambar: ({ x, y }) => <MangkukEsKrim x={x} y={y + 10} size={0.55} mulai={Math.max(8, esKrimAt - 10)} padat={false} />,
        },
        {
          teks: "es krim memadat",
          at: esKrimAt,
          gambar: ({ x, y }) => <MangkukEsKrim x={x} y={y + 10} size={0.58} mulai={esKrimAt} padat />,
        },
      ]}
    />
  );
};
