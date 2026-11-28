import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D, Lembar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { Arus, garisLaju, Globe, kedip, LANGIT, pakaiBeat , LAMPU, SUMBER, LatarBulan, TanahBulan } from "../assets/kit";

export const Explain3: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const b = pakaiBeat(frame, [0, at("seribu"), at("kilometer")], frames);
  const g = Math.min(1, b.f / 14);
  return (
    <Kotak3D sumber={SUMBER} lampu={LAMPU} tangga="malam" nyala={kedip(b.f)} dolly={b.t * 0.7} bloom={b.i === 2 ? 0.5 : 0.28}>
      <LatarBulan /><TanahBulan />
      <Globe y={0.05} r={b.i === 1 ? 0.09 : 0.11} maks={0.11} putar={frame * (b.i === 2 ? 0.12 : 0.04)} />
      {b.i === 0 && (<>
        <Lembar z={-0.04} trans={0.1} hidup gambar={(c) => {
          c.strokeStyle = LANGIT.cahaya; c.fillStyle = LANGIT.cahaya; c.lineWidth = 0.005; c.lineCap = "round";
          c.beginPath(); c.moveTo(-0.16, 0.05); c.lineTo(-0.16 + 0.32 * g, 0.05); c.stroke();
          if (g > 0.95) { c.beginPath(); c.moveTo(0.175, 0.05); c.lineTo(0.145, 0.068); c.lineTo(0.145, 0.032); c.closePath(); c.fill(); }
        }} />
        <Judul3D key="a" teks="Khatulistiwa" muncul={b.f / 9} />
      </>)}
      {b.i === 1 && <Judul3D key="b" teks="1.670" muncul={b.f / 9} y={0.03} z={0.02} w={0.26} h={0.1} />}
      {b.i === 2 && (<>
        <Arus z={-0.04} trans={0.1} y={0.05} f={b.f} v={0.014} jarak={0.14} item={(c, x) => garisLaju(c, x, 0, 0.1)} />
        <Arus z={-0.045} trans={0.1} y={0.1} f={b.f} v={0.011} jarak={0.17} item={(c, x) => garisLaju(c, x, 0, 0.08)} />
        <Judul3D key="c" teks="km/jam" muncul={b.f / 9} />
      </>)}
    </Kotak3D>
  );
};
