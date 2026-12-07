import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";

export const Cta: React.FC<SceneProps> = ({ at }) => {
  const komentarAt = at("Tulis di komentar");
  return (
    <>
      <Kanvas>
        <Garis d="M190 490 Q540 430 890 490 L890 1180 Q540 1240 190 1180 Z" mulai={0} lama={20} warna={KAPUR.chalk} tebal={8} />
      </Kanvas>
      <Label teks="?" x={540} y={860} at={0} size={240} warna={KAPUR.gold} />
      <Label teks="tulis di komentar" x={540} y={1100} at={komentarAt} size={46} warna={KAPUR.gold} lebar={520} />
    </>
  );
};
