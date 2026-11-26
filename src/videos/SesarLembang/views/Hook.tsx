import type React from "react";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { PenampangTanah } from "../../../dark-chalk/objek/Gempa";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Hook: penampang tanah dengan rumah; retakan muncul di bawahnya saat "patahan", tanda tanya emas saat "Lembang".
export const Hook: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Ada patahan di bawah Lembang?" sorot="patahan" />
    <Kanvas>
      <PenampangTanah cx={540} cy={900} size={640} mulai={4} retak={at("patahan")} geser={false} />
    </Kanvas>
    <Label teks="?" x={880} y={760} at={at("Lembang")} size={220} warna={KAPUR.gold} lebar={220} />
  </>
);
