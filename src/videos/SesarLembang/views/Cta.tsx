import type React from "react";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { TasSiaga } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Cta: tas siaga dengan tanda tanya emas; ajakan komentar.
export const Cta: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Saat gempa, apa yang dilakukan?" sorot="gempa," />
    <Kanvas>
      <TasSiaga cx={540} cy={940} size={420} mulai={at("apa")} />
    </Kanvas>
    <Label teks="?" x={860} y={760} at={at("apa") + 8} size={220} warna={KAPUR.gold} lebar={220} />
    <Label teks="Tulis di komentar" x={540} y={1250} at={at("komentar")} size={56} warna={KAPUR.gold} lebar={700} />
  </>
);
