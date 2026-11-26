import type React from "react";
import { FotoPin } from "../../../dark-chalk/FotoPin";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Hook: foto Tangkuban Parahu ditempel di awal; tanda tanya emas muncul saat "asal".
export const Hook: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Dari mana asal Tangkuban Parahu?" sorot="asal" />
    <FotoPin berkas="TangkubanParahuPerahu/gunung.webp" cx={540} cy={900} lebar={760} rasio={0.751} mulai={4} />
    <Label teks="?" x={860} y={640} at={at("asal")} size={220} warna={KAPUR.gold} lebar={220} />
  </>
);
