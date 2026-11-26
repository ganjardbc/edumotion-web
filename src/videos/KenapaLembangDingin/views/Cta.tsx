import type React from "react";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Cta: tiga tanda tanya emas di atas gunung dan salju; ajakan komentar.
export const Cta: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Kota dingin lainnya?" sorot="dingin" />
    <Kanvas>
      <Ikon nama="mountain" cx={540} cy={960} size={400} mulai={at("kota")} />
      <Pop at={at("kota") + 10}>
        <Ikon nama="snowflake" cx={540} cy={640} size={120} mulai={at("kota") + 10} warna={KAPUR.es} />
      </Pop>
    </Kanvas>
    <Label teks="?" x={290} y={800} at={at("kota")} size={200} warna={KAPUR.gold} lebar={200} />
    <Label teks="?" x={790} y={800} at={at("kota") + 8} size={200} warna={KAPUR.gold} lebar={200} />
    <Label teks="Tulis di komentar" x={540} y={1215} at={at("komentar")} size={56} warna={KAPUR.gold} lebar={700} />
  </>
);
