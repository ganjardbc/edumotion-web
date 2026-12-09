import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";

export const Cta: React.FC<SceneProps> = ({ at }) => {
  const bendaAt = at("benda");
  const tanyaAt = at("mendekati");
  const komentarAt = at("komentar");

  return (
    <>
      <Teks text="Benda apa yang mendekati?" sorot="mendekati" size={94} top={250} />
      <Kanvas>
        {/* Garis tanah */}
        <Garis d="M210 1090 L870 1090" mulai={4} lama={14} warna={KAPUR.gold} tebal={8} />
        {/* Siluet gedung sederhana di kiri sebagai pembanding */}
        <Garis
          d="M270 1090 L270 640 L510 640 L510 1090 M255 640 L525 640 M355 1090 L355 1005 L425 1005 L425 1090"
          mulai={4}
          lama={20}
          tebal={8}
        />
        <Garis
          d="M315 700 L365 700 L365 755 L315 755 Z M415 700 L465 700 L465 755 L415 755 Z M315 805 L365 805 L365 860 L315 860 Z M415 805 L465 805 L465 860 L415 860 Z M315 910 L365 910 L365 965 L315 965 Z M415 910 L465 910 L465 965 L415 965 Z"
          mulai={bendaAt}
          lama={18}
          tebal={6}
        />
        {/* Garis ukur pembanding tinggi di kanan */}
        <Garis d="M620 1090 L620 640 M595 640 L645 640" mulai={bendaAt} lama={16} warna={KAPUR.gold} tebal={7} />
        <Pop at={tanyaAt} durasi={8}>
          <path d="M604 662 L620 640 L636 662" fill="none" stroke={KAPUR.gold} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </Pop>
      </Kanvas>
      <Label teks="?" x={745} y={850} at={tanyaAt} size={170} warna={KAPUR.gold} lebar={220} />
      <Label teks="tulis di komentar" x={540} y={1205} at={komentarAt} size={48} warna={KAPUR.gold} lebar={760} />
    </>
  );
};
