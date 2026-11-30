import type React from "react";
import { GunungApi } from "../../../dark-chalk/objek/Krakatau";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Kunci (layar penuh, tanpa karakter): gunung berkawah besar; asap (uap) naik dari kawah saat "uap".
export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const uap = at("uap");
  return (
    <KunciPola
      judul="Terakhir meletus 2019"
      sorotJudul="2019"
      keterangan="letusan uap"
      keteranganAt={uap}
      gambar={<GunungApi cx={540} cy={900} size={680} mulai={6} asap={uap} />}
    />
  );
};
