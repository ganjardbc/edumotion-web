import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { KOTAK } from "../../../paper-cut/palette";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Lembar, Pijar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, CLAMP, Langit, T } from "../assets/kit";

const [CX, CY, P, S] = [-0.0, 0.05, 0.0195, 0.0148];
const sel = (i: number): [number, number] => [CX - 4.5 * P + (i % 10) * P, CY + 4.5 * P - Math.floor(i / 10) * P];
const KREM = KOTAK.teks;

// Seratus kotak kertas: 12 menyala satu per satu pada kata "dua"; sisanya gelap.
export const Explain2: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const mulai = at("dua");
  return (
    <Kotak3D tangga="malam" nyala={1} dolly={frame / frames}>
      <Langit />
      <Lembar
        z={-0.08}
        trans={0.45}
        gambar={(x) => {
          x.fillStyle = T.tengah; x.beginPath(); x.roundRect(CX - 0.11, CY - 0.11, 0.22, 0.22, 0.008); x.fill();
          x.fillStyle = T.langit; x.globalAlpha = 0.75;
          for (let i = 0; i < 100; i++) { const [sx, sy] = sel(i); x.fillRect(sx - S / 2, sy - S / 2, S, S); }
          x.globalAlpha = 1;
        }}
      />
      <Pijar
        z={-0.079}
        hidup
        warna={KREM}
        bentuk={(x) => {
          for (let i = 0; i < 12; i++) {
            x.globalAlpha = interpolate(frame, [mulai + i * 4, mulai + i * 4 + 8], [0, 1], CLAMP);
            const [sx, sy] = sel(i); x.fillRect(sx - S / 2, sy - S / 2, S, S);
          }
        }}
      />
      <BukitDepan />
    </Kotak3D>
  );
};
