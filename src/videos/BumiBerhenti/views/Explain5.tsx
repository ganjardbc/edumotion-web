import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D, Lembar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { Arus, BandaDepan, garisLaju, Globe, kedip, Latar, LatarBulan, LAMPU, pakaiBeat, peti, SUMBER, Tanah, TanahBulan, LANGIT } from "../assets/kit";

// Beat 1: kata "Inersia" (Bumi dari Bulan, panah berputar); beat 2 (kata "benda"): peti terus meluncur di tanah yang diam.
export const Explain5: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const b = pakaiBeat(frame, [0, at("benda")], frames);
  return (
    <Kotak3D bloom={0.12} sumber={SUMBER} lampu={LAMPU} tangga="malam" nyala={kedip(b.f)} dolly={b.t * 0.7}>
      {b.i === 0 ? <><LatarBulan /><TanahBulan /></> : <><Latar /><BandaDepan /></>}
      {b.i === 0 && (<>
        <Globe y={0.05} r={0.09} putar={0.4} />
        <Lembar z={-0.05} trans={0.15} hidup gambar={(c) => {
          c.strokeStyle = LANGIT.cahaya; c.lineWidth = 0.005; c.lineCap = "round";
          for (let k = 0; k < 3; k++) { const a = b.f * 0.15 + k * 2.09; c.beginPath(); c.arc(0, 0.05, 0.13, a, a + 1); c.stroke(); }
        }} />
        <Judul3D key="a" teks="Inersia" muncul={b.f / 9} />
      </>)}
      {b.i === 1 && (<>
        <Tanah />
        <Arus z={-0.045} trans={0.12} y={0.0} f={b.f} v={0.012} jarak={0.36} item={(c, x) => peti(c, x, -0.04, 1.3)} />
        <Arus z={-0.04} trans={0.1} y={0.04} f={b.f} v={0.016} jarak={0.15} item={(c, x) => garisLaju(c, x, 0, 0.08)} />
        <Judul3D key="b" teks="Benda terus" muncul={b.f / 9} />
      </>)}
    </Kotak3D>
  );
};
