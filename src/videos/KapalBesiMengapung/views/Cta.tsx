import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { CLAMP, GelembungNaik, GelombangAir, KapalKapur, RetakAir, WY } from "../assets/kit";

// Cta: lambung kapal retak saat "bocor", air masuk dan gelembung udara keluar naik ke permukaan saat kapal turun.
export const Cta: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const bocorAt = at("bocor");
  const terjadiAt = at("terjadi");
  const bocor = interpolate(frame, [bocorAt, bocorAt + 12], [0, 1], CLAMP);
  const turun = interpolate(frame, [terjadiAt, terjadiAt + 50], [0, 1], CLAMP);

  return (
    <>
      <Judul teks="Lambung kapal bocor?" sorot="bocor" />
      <Kanvas>
        <GelombangAir y={WY} bawah={1230} mulai={2} />
        <KapalKapur x={540} y={WY - 10 + turun * 135} s={1.25} miring={turun * 14} mulai={2} />
        <RetakAir x={655} y={WY + 15 + turun * 135} masuk={bocor} />
        <GelembungNaik x={650} y={WY - 15 + turun * 100} progres={turun} />
      </Kanvas>
      <Label teks="?" x={540} y={690} at={terjadiAt + 16} size={120} warna={KAPUR.gold} lebar={160} />
    </>
  );
};
