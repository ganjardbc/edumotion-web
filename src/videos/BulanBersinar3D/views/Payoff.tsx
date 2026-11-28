import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { KOTAK } from "../../../paper-cut/palette";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Bulan3D, Lembar, Pijar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, CLAMP, Langit, T } from "../assets/kit";

const [BX, BY, EX, EY] = [-0.07, 0.12, 0.07, 0.0];
const KREM = KOTAK.teks;

// Langit gelap dulu, lalu Bulan menyala terang; pada "matamu" denyut cahaya berjalan dari Bulan ke Bumi dan jendela menyala.
export const Payoff: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const terang = interpolate(frame, [at("terang"), at("terang") + 20], [0, 1], CLAMP);
  const jalan = interpolate(frame, [at("matamu") - 20, at("matamu") + 30], [0, 1], CLAMP);
  const [ax, ay, bx, by] = [BX + 0.04, BY - 0.03, EX - 0.05, EY + 0.04];
  return (
    <Kotak3D tangga="malam" nyala={0.4 + 0.6 * terang} dolly={frame / frames}>
      <Langit />
      <Bulan3D x={BX} y={BY} r={0.045} nyala={terang} />
      <Lembar z={-0.09} trans={0.45} gambar={(x) => { x.fillStyle = T.tengah; x.beginPath(); x.arc(EX, EY, 0.06, 0, 6.283); x.fill(); }} />
      <Pijar
        z={-0.085}
        hidup
        warna={KREM}
        bentuk={(x) => {
          x.globalAlpha = 0.6 * terang; x.fillStyle = "#fff";
          for (let i = 0; i <= 12; i++) { const k = i / 12; x.beginPath(); x.arc(ax + (bx - ax) * k, ay + (by - ay) * k, 0.0018, 0, 6.283); x.fill(); }
          if (jalan > 0 && jalan < 1) { x.globalAlpha = 1; x.beginPath(); x.arc(ax + (bx - ax) * jalan, ay + (by - ay) * jalan, 0.008, 0, 6.283); x.fill(); }
        }}
      />
      <Pijar z={-0.034} nyala={interpolate(jalan, [0.9, 1], [0, 1], CLAMP)} bentuk={(x) => x.fillRect(0.05, -0.261, 0.04, 0.032)} />
      <BukitDepan lubang={[[0.07, -0.245]]} />
    </Kotak3D>
  );
};
