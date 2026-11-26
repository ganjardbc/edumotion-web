import type React from "react";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Cta: bintang-bintang kapur menyala satu per satu; ajakan komentar.
export const Cta: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Kapan lihat bintang?" sorot="bintang" />
    <Kanvas>
      <Ikon nama="star" cx={540} cy={800} size={240} mulai={at("bintang")} warna={KAPUR.gold} />
      <Ikon nama="star" cx={270} cy={980} size={120} mulai={at("bintang") + 10} warna={KAPUR.gold} />
      <Ikon nama="star" cx={810} cy={1000} size={150} mulai={at("bintang") + 18} warna={KAPUR.gold} />
      <Ikon nama="moon-stars" cx={540} cy={1060} size={150} mulai={at("terakhir")} />
    </Kanvas>
    <Label teks="Tulis di komentar" x={540} y={1250} at={at("komentar")} size={56} warna={KAPUR.gold} lebar={700} />
  </>
);
