import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola/Judul";
import type { SceneProps } from "../../_shared/types";
import { BolaBumi } from "../assets/kit";

export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const khatulistiwaAt = at("khatulistiwa");
  const matahariAt = at("matahari");
  return (
    <>
      <Judul teks="Di garis khatulistiwa" sorot="khatulistiwa" />
      <Kanvas>
        <BolaBumi x={470} y={890} size={1.7} sorotKhatulistiwa mulai={0} />
        <Pop at={khatulistiwaAt} durasi={6}>
          <line x1={260} y1={590} x2={410} y2={885} stroke={KAPUR.gold} strokeWidth={6} strokeLinecap="round" />
          <circle cx={410} cy={885} r={10} fill={KAPUR.gold} />
        </Pop>
        {/* Matahari & sinar menuju sabuk khatulistiwa */}
        <Garis d="M790 770 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0" mulai={matahariAt} lama={10} warna={KAPUR.gold} tebal={6} isi="rgba(244, 185, 66, 0.3)" />
        <Garis d="M770 810 L710 855 M785 835 L715 880" mulai={matahariAt + 4} lama={10} warna={KAPUR.gold} tebal={7} />
      </Kanvas>
      <Label teks="garis khatulistiwa" x={260} y={545} at={khatulistiwaAt} size={48} warna={KAPUR.gold} lebar={420} />
    </>
  );
};
