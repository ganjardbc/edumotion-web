import type React from "react";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { GunungPerahu } from "../../../dark-chalk/objek/Tangkuban";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";

// Hook: gunung berbentuk perahu terbalik (kapur emas = dunia legenda) digambar besar di tengah papan;
// tanda tanya emas menyala saat "benar".
export const Hook: React.FC<SceneProps> = ({ at }) => {
  const benar = at("benar");
  return (
    <>
      <Teks text="Apa benar Sangkuriang membuat gunung ini?" sorot="Sangkuriang" size={84} top={250} />
      <Kanvas>
        <GunungPerahu cx={540} cy={930} size={900} mulai={at("gunung") > 0 ? Math.max(4, at("gunung") - 24) : 6} warna={KAPUR.gold} />
      </Kanvas>
      <Label teks="?" x={900} y={640} at={benar + 6} size={220} warna={KAPUR.gold} lebar={200} />
    </>
  );
};
