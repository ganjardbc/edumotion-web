import type React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { usePatah } from "../../../dark-chalk/gerak";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { CipratanAir, CLAMP, GelembungNaik, GelombangAir, KapalKapur, KepingBesi, WY } from "../assets/kit";

// Hook: keping besi di kiri jatuh menembus permukaan air dengan percikan dan gelembung; kapal di kanan mengapung.
export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const fPatah = usePatah();
  const tenggelam = at("tenggelam");
  const mengapung = at("mengapung");
  const besiY = interpolate(frame, [tenggelam - 20, tenggelam + 32], [640, WY + 185], { ...CLAMP, easing: Easing.in(Easing.quad) });
  const kapalY = interpolate(frame, [0, mengapung], [630, WY - 12], CLAMP);
  const ayun = frame >= mengapung ? Math.sin(fPatah / 5) * 4 : 0;
  const ciprat = interpolate(frame, [tenggelam + 4, tenggelam + 28], [0, 1], CLAMP);
  const gelembung = interpolate(frame, [tenggelam + 12, tenggelam + 48], [0, 1], CLAMP);

  return (
    <>
      <Judul teks="Besi tenggelam, kapal mengapung?" sorot="mengapung" />
      <Kanvas>
        <GelombangAir y={WY} bawah={1230} mulai={4} />
        <Pop at={Math.max(4, tenggelam - 24)}>
          <KepingBesi x={285} y={besiY} w={110} h={110} miring={frame >= tenggelam ? 12 : 0} mulai={4} />
        </Pop>
        <CipratanAir x={285} y={WY - 6} progres={ciprat} />
        <GelembungNaik x={285} y={WY + 125} progres={gelembung} />
        <KapalKapur x={720} y={kapalY + ayun} s={0.95} mulai={2} />
      </Kanvas>
      <Label teks="besi" x={285} y={1160} at={tenggelam} size={52} warna={KAPUR.chalk} lebar={220} />
      <Label teks="kapal" x={720} y={1160} at={mengapung} size={52} warna={KAPUR.gold} lebar={240} />
    </>
  );
};
