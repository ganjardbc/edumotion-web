import type React from "react";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { GunungPerahu } from "../../../dark-chalk/objek/Tangkuban";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Cta: gunung perahu di tengah; ajakan "tulis di komentar" saat "komentar"; kartu penutup seri dan akun.
export const Cta: React.FC<SceneProps> = ({ at }) => {
  const komentar = at("komentar");
  return (
    <>
      <Judul teks="Dongeng atau ingatan?" sorot="ingatan" />
      <Kanvas>
        <GunungPerahu cx={540} cy={820} size={640} mulai={4} warna={KAPUR.gold} />
      </Kanvas>
      <Label teks="tulis di komentar" x={540} y={1130} at={komentar} size={60} warna={KAPUR.gold} lebar={760} />
      <Label teks="Legenda vs Sains · 02" x={540} y={1280} at={komentar + 10} size={50} lebar={760} />
      <Label teks="@dipapantulis" x={540} y={1360} at={komentar + 16} size={50} warna={KAPUR.gold} lebar={600} />
    </>
  );
};
