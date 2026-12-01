import type React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { CLAMP, KapalKapur, KubusAir, PanahAtas, TimbanganKapur } from "../assets/kit";

// Payoff: timbangan awalnya miring ke kiri (berat kapal), lalu setimbang saat air tergeser muncul.
export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const kapalAt = at("kapal");
  const airAt = at("air yang dipindahkan");
  const gayaAt = at("gaya ke atas");
  const miring = interpolate(frame, [airAt, airAt + 22], [-7, 0], { ...CLAMP, easing: Easing.out(Easing.back(1.2)) });
  const dy = Math.sin((miring * Math.PI) / 180) * 260;
  const dorong = interpolate(frame, [gayaAt, gayaAt + 18], [0, 1], CLAMP);

  return (
    <>
      <Judul teks="Gaya apung setara berat kapal" sorot="setara" />
      <Kanvas>
        <TimbanganKapur x={540} y={960} miring={miring} mulai={2} />
        <KapalKapur x={280} y={880 - dy} s={0.58} mulai={4} />
        <Pop at={airAt}>
          <KubusAir x={800} y={860 + dy} w={170} h={140} mulai={airAt} />
        </Pop>
        <PanahAtas x={280} y={1140} tinggi={dorong} panjang={125} />
      </Kanvas>
      <Label teks="kapal" x={280} y={1200} at={kapalAt} size={48} warna={KAPUR.chalk} lebar={260} />
      <Label teks="air tergeser" x={800} y={1200} at={airAt} size={48} warna={KAPUR.es} lebar={300} />
    </>
  );
};
