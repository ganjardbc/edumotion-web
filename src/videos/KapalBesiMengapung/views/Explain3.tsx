import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { CLAMP, GelombangAir, KapalKapur, PanahAtas, WY } from "../assets/kit";

// Explain3: kapal menekan dan menggeser air ke samping; panah gaya apung muncul mendorong kapal ke atas.
export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const geser = at("menggeser air");
  const dorongAt = at("mendorong");
  const apung = at("gaya apung");
  const tekan = interpolate(frame, [geser - 10, geser + 22], [-36, 0], CLAMP);
  const geserAir = interpolate(frame, [geser, geser + 22], [0, 1], CLAMP);
  const dorong = interpolate(frame, [dorongAt, dorongAt + 22], [0, 1], CLAMP);

  return (
    <>
      <Judul teks="Air mendorong kapal ke atas" sorot="atas" />
      <Kanvas>
        <GelombangAir y={WY + 20} bawah={1230} mulai={2} geser={geserAir} />
        <KapalKapur x={540} y={WY - 20 + tekan - dorong * 22} s={1.28} mulai={2} />
        {[-130, 0, 130].map((dx) => (
          <PanahAtas key={dx} x={540 + dx} y={WY + 185} tinggi={dorong} panjang={125} />
        ))}
      </Kanvas>
      <Label teks="air tergeser" x={220} y={1125} at={geser} size={44} warna={KAPUR.es} lebar={300} />
      <Label teks="gaya apung" x={540} y={1215} at={apung} size={46} warna={KAPUR.gold} lebar={340} />
    </>
  );
};
