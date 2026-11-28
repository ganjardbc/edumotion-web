import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D, Lembar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { Arus, BandaDepan, garisLaju, Globe, kedip, Latar, LatarBulan, LAMPU, pakaiBeat, pohon, rumah, SUMBER, TanahBulan, Tanah } from "../assets/kit";

// Beat 1 (Bumi berputar, dari Bulan) sampai "berhenti"; beat 2 desa melaju lalu STOP! di "mendadak".
export const Explain1: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const b = pakaiBeat(frame, [0, at("berhenti")], frames);
  const stop = at("mendadak");
  const sesudah = frame - stop;
  const nyala = sesudah >= 0 && sesudah < 6 ? 0.3 + 0.7 * sesudah / 6 : kedip(b.f);
  return (
    <Kotak3D bloom={0.12} sumber={SUMBER} lampu={LAMPU} tangga="malam" nyala={nyala} dolly={b.t * 0.7}>
      {b.i === 0 ? <><LatarBulan /><TanahBulan /></> : <><Latar /><BandaDepan /></>}
      {b.i === 0 && (<>
        <Globe y={0.05} r={0.11} putar={b.f * 0.09} />
        <Lembar z={-0.05} trans={0.15} hidup gambar={(c) => { c.globalAlpha = 0.8; for (const y of [0.0, 0.05, 0.1]) garisLaju(c, 0.09 + ((b.f * 0.01 + y * 9) % 0.09), y, 0.05); }} />
        <Judul3D key="a" teks="Bumi berputar" muncul={b.f / 9} />
      </>)}
      {b.i === 1 && (<>
        <Tanah />
        <Arus z={-0.05} trans={0.1} y={0.0} f={Math.min(frame, stop) - at("berhenti")} v={0.004} jarak={0.2} item={(c, x) => { rumah(c, x, -0.03, 1.3); pohon(c, x + 0.1, -0.03, 1.2); }} />
        <Judul3D key={sesudah >= 0 ? "s" : "m"} teks={sesudah >= 0 ? "STOP!" : "Tanah melaju"} muncul={(sesudah >= 0 ? sesudah : b.f) / 9} />
      </>)}
    </Kotak3D>
  );
};
