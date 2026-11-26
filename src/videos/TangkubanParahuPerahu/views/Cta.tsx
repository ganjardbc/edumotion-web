import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { Gulungan } from "../../../dark-chalk/objek/Angka";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Cta: gulungan legenda dengan tanda tanya emas; ajakan komentar.
export const Cta: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Legenda di daerahmu?" sorot="Legenda" />
    <Kanvas>
      <Gulungan cx={540} cy={920} lebar={460} tinggi={360} mulai={at("legenda")} />
      <Garis kasar={1} d="M400 840 L680 840 M400 910 L640 910 M400 980 L660 980" mulai={at("legenda") + 20} lama={30} warna={KAPUR.coklat} tebal={7} />
    </Kanvas>
    <Label teks="?" x={830} y={720} at={at("peristiwa")} size={240} warna={KAPUR.gold} lebar={240} />
    <Label teks="Tulis di komentar" x={540} y={1250} at={at("komentar")} size={56} warna={KAPUR.gold} lebar={700} />
  </>
);
