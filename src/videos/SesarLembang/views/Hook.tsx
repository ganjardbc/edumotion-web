import type React from "react";
import { FotoPin } from "../../../dark-chalk/FotoPin";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { PenampangTanah } from "../../../dark-chalk/objek/Gempa";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Hook: foto tebing Lembang (Gunung Batu, CC BY-SA 4.0, kredit di caption) ditempel di awal; penampang tanah di bawahnya,
// retakan muncul saat "bawah"; tanda tanya emas saat "Lembang".
export const Hook: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Apa yang ada di bawah Lembang?" sorot="bawah" />
    <FotoPin berkas="SesarLembang/tebing.webp" cx={540} cy={690} lebar={760} rasio={0.455} mulai={at("Apa")} />
    <Kanvas>
      <PenampangTanah cx={540} cy={1060} size={480} mulai={at("yang")} retak={at("bawah")} geser={false} />
    </Kanvas>
    <Label teks="?" x={900} y={560} at={at("Lembang")} size={200} warna={KAPUR.gold} lebar={200} />
  </>
);
