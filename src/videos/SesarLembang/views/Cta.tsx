import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { patah } from "../../../dark-chalk/gerak";
import { TasSiaga } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Cta: tas siaga bergetar patah-patah saat "gempa?"; tanda tanya emas; ajakan komentar dan tag akun.
export const Cta: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const gempa = at("gempa");
  const getar = frame >= gempa && frame < gempa + 24 ? ((patah(frame - gempa) / 3) % 2 === 0 ? 9 : -9) : 0;
  const komentar = at("komentar");
  return (
    <>
      <Judul teks="Saat gempa, apa yang dilakukan?" sorot="gempa," />
      <Kanvas>
        <TasSiaga cx={540 + getar} cy={940} size={420} mulai={at("apa")} />
      </Kanvas>
      <Label teks="?" x={860} y={760} at={at("apa") + 8} size={220} warna={KAPUR.gold} lebar={220} />
      <Label teks="Tulis di komentar" x={540} y={1140} at={at("Tulis")} size={56} warna={KAPUR.gold} lebar={700} />
      <Label teks="@dipapantulis" x={540} y={1215} at={komentar + 6} size={52} warna={KAPUR.gold} lebar={560} />
    </>
  );
};
