import type React from "react";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, Garam } from "../assets/kit";

export const Explain4: React.FC<SceneProps> = ({ at }) => {
  const airBaruAt = at("air baru");
  const melarutkanAt = at("melarutkan");
  const mencairAt = at("lebih banyak");

  return (
    <Langkah
      judul="Siklus terus berlanjut"
      sorotJudul="berlanjut"
      butir={[
        {
          teks: "es jadi air baru",
          at: airBaruAt,
          gambar: ({ x, y }) => <BalokEs x={x} y={y} size={0.55} melt={0.35} mulai={airBaruAt} puddle />,
        },
        {
          teks: "larutkan garam lagi",
          at: melarutkanAt,
          gambar: ({ x, y }) => <Garam x={x} y={y} size={0.65} sprinkle={1} mulai={melarutkanAt} />,
        },
        {
          teks: "makin banyak mencair",
          at: mencairAt,
          gambar: ({ x, y }) => <BalokEs x={x} y={y} size={0.55} melt={0.75} mulai={mencairAt} puddle />,
        },
      ]}
    />
  );
};
