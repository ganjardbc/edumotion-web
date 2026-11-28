import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { KOTAK } from "../../../paper-cut/palette";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Lembar, Pijar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, CLAMP, Langit, T } from "../assets/kit";

const KREM = KOTAK.teks;
const FASE = [0, 0.45, 0.8, 1.05];
const R = 0.025;
const mx = (i: number) => -0.087 + i * 0.058;

// Empat fase Bulan muncul berurutan pada kata "bentuk".
export const Cta: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const mulai = at("bentuk");
  return (
    <Kotak3D tangga="malam" nyala={1} dolly={frame / frames}>
      <Langit />
      <Lembar z={-0.08} trans={0.45} gambar={(x) => { x.fillStyle = T.tengah; x.beginPath(); x.roundRect(-0.125, -0.005, 0.25, 0.07, 0.035); x.fill(); }} />
      {FASE.map((f, i) => (
        <Pijar
          key={i}
          z={-0.079}
          warna={KREM}
          nyala={interpolate(frame, [mulai + i * 10, mulai + i * 10 + 12], [0, 1], CLAMP)}
          bentuk={(x) => {
            x.beginPath(); x.arc(mx(i), 0.03, R, 0, 6.283); x.fill();
            if (f > 0) { x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(mx(i) + R * 1.1 * f, 0.03, R * 0.98, 0, 6.283); x.fill(); }
          }}
        />
      ))}
      <BukitDepan />
    </Kotak3D>
  );
};
