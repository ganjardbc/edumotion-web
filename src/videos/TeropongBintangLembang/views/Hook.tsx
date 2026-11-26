import type React from "react";
import { FotoPin } from "../../../dark-chalk/FotoPin";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Hook: foto kubah Observatorium Bosscha ditempel sejak awal; bintang kapur menyala saat "bintang", tanda tanya emas saat "ada".
export const Hook: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Kenapa teropong bintang di Lembang?" sorot="teropong" />
    <FotoPin berkas="TeropongBintangLembang/bosscha.webp" cx={540} cy={900} lebar={760} rasio={0.75} mulai={4} />
    <Kanvas>
      <Pop at={at("bintang")}>
        <Ikon nama="star" cx={200} cy={600} size={90} mulai={at("bintang")} warna={KAPUR.gold} />
        <Ikon nama="star" cx={830} cy={1230} size={80} mulai={at("bintang") + 8} warna={KAPUR.gold} />
      </Pop>
    </Kanvas>
    <Label teks="?" x={880} y={640} at={at("ada")} size={220} warna={KAPUR.gold} lebar={220} />
  </>
);
