import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { KOTAK } from "../../../paper-cut/palette";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Lembar, Pijar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, CLAMP, Langit, T } from "../assets/kit";

const KREM = KOTAK.teks;
const [SX, SY, BX, BY, BR] = [-0.075, 0.12, 0.065, -0.01, 0.055];

// Matahari (kiri atas) menyinari Bulan abu-abu (kanan bawah). Pada kata "memantulkan" separuh Bulan yang menghadap Matahari ikut menyala.
export const Explain1: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const sinar = interpolate(frame, [at("Matahari"), at("Matahari") + 25], [0, 1], CLAMP);
  const pantul = interpolate(frame, [at("memantulkan"), at("memantulkan") + 18], [0, 1], CLAMP);
  return (
    <Kotak3D tangga="malam" nyala={1} dolly={frame / frames}>
      <Langit />
      <Pijar
        z={-0.13}
        hidup
        bentuk={(x) => {
          x.beginPath(); x.arc(SX, SY, 0.04, 0, 6.283); x.fill();
          for (let i = 0; i < 12; i++) {
            const a = (i * 30 + frame * 0.5) * (Math.PI / 180);
            x.beginPath(); x.moveTo(SX + Math.cos(a - 0.12) * 0.048, SY + Math.sin(a - 0.12) * 0.048); x.lineTo(SX + Math.cos(a + 0.12) * 0.048, SY + Math.sin(a + 0.12) * 0.048); x.lineTo(SX + Math.cos(a) * 0.07, SY + Math.sin(a) * 0.07); x.closePath(); x.fill();
          }
        }}
      />
      <Pijar
        z={-0.12}
        hidup
        bentuk={(x) => {
          x.lineWidth = 0.004; x.lineCap = "round"; x.globalAlpha = 0.85;
          for (const d of [-0.016, 0, 0.016]) {
            x.beginPath(); x.moveTo(SX + 0.045, SY - 0.02 + d); x.lineTo(SX + 0.045 + (BX - SX - 0.1) * sinar, SY - 0.02 + d + (BY - SY + 0.02) * 0.8 * sinar); x.stroke();
          }
        }}
      />
      <Lembar z={-0.1} trans={0.5} gambar={(x) => { x.fillStyle = T.jauh; x.beginPath(); x.arc(BX, BY, BR, 0, 6.283); x.fill(); }} />
      <Pijar
        z={-0.099}
        warna={KREM}
        nyala={pantul}
        bentuk={(x) => { x.beginPath(); x.arc(BX, BY, BR, Math.PI / 2, (3 * Math.PI) / 2); x.ellipse(BX, BY, BR * 0.6, BR, 0, (3 * Math.PI) / 2, Math.PI / 2, true); x.closePath(); x.fill(); }}
      />
      <BukitDepan />
    </Kotak3D>
  );
};
