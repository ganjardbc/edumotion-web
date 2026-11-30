import type React from "react";
import { GunungApi } from "../../../dark-chalk/objek/Krakatau";
import { Sangkuriang } from "../../../dark-chalk/objek/Tangkuban";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Payoff: dua jawaban berdampingan: legenda (figur Sangkuriang, kapur emas) dan sains (gunung berasap, kapur putih).
export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const legenda = at("legenda");
  const sains = at("sains");
  return (
    <Langkah
      judul="Legenda atau sains?"
      sorotJudul="sains"
      butir={[
        { teks: "Legenda: Sangkuriang", at: legenda, gambar: ({ x, y }) => <Sangkuriang cx={x} cy={y + 75} tinggi={150} mulai={legenda + 8} /> },
        { teks: "Sains: letusan", at: sains, gambar: ({ x, y }) => <GunungApi cx={x} cy={y + 10} size={200} mulai={sains + 8} asap={sains + 20} /> },
      ]}
    />
  );
};
