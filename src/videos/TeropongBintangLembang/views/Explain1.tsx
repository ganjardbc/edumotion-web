import type React from "react";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { AngkaTeks, Gulungan } from "../../../dark-chalk/objek/Angka";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain1: angka 1920 besar, gulungan surat terbuka saat "perkumpulan", dua nama di bawahnya.
export const Explain1: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Tahun 1920, usulan perkumpulan" sorot="1920," />
    <Kanvas>
      <Pop at={at("seribu")}>
        <AngkaTeks cx={540} cy={640} teks="1920" size={230} warna={KAPUR.gold} />
      </Pop>
      <Gulungan cx={540} cy={990} lebar={420} tinggi={300} mulai={at("perkumpulan")} />
    </Kanvas>
    <Label teks="Bosscha" x={300} y={1230} at={at("Bosscha")} size={54} lebar={340} />
    <Label teks="Kerkhoven" x={780} y={1230} at={at("Kerkhoven")} size={54} lebar={340} />
  </>
);
