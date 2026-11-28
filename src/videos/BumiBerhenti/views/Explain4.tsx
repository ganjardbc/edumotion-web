import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { Arus, awan, BandaDepan, Globe, kedip, Latar, LatarBulan, LAMPU, Laut, pakaiBeat, peti, pohon, rumah, SUMBER, Tanah, TanahBulan } from "../assets/kit";

// Empat beat: tanah berhenti, udara + laut melaju, benda melaju, lalu ajakan follow (Bumi dari Bulan).
export const Explain4: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const b = pakaiBeat(frame, [0, at("udara"), at("benda"), at("Follow")], frames);
  return (
    <Kotak3D bloom={0.12} sumber={SUMBER} lampu={LAMPU} tangga="malam" nyala={kedip(b.f)} dolly={b.t * 0.7}>
      {b.i === 3 ? <><LatarBulan /><TanahBulan /></> : <><Latar gunungan={b.i !== 1} /><BandaDepan /></>}
      {(b.i === 0 || b.i === 2) && <Tanah />}
      {b.i === 0 && (<>
        <Arus z={-0.05} trans={0.1} y={0.0} f={0} v={0} jarak={0.2} item={(c, x) => { rumah(c, x, -0.03, 1.3); pohon(c, x + 0.1, -0.03, 1.2); }} />
        <Judul3D key="a" teks="Tanah berhenti" muncul={b.f / 9} />
      </>)}
      {b.i === 1 && (<>
        <Laut f={b.f} />
        <Arus z={-0.1} trans={0.6} y={0.13} f={b.f} v={0.008} jarak={0.22} item={(c, x) => awan(c, x, 0, 1.6)} />
        <Arus z={-0.1} trans={0.6} y={0.08} f={b.f} v={0.012} jarak={0.17} item={(c, x) => awan(c, x, 0, 1.0)} />
        <Judul3D key="b" teks="Udara dan laut" muncul={b.f / 9} />
      </>)}
      {b.i === 2 && (<>
        <Arus z={-0.045} trans={0.12} y={0.0} f={b.f} v={0.016} jarak={0.3} item={(c, x) => peti(c, x, -0.04, 1.2)} />
        <Judul3D key="c" teks="Benda melaju" muncul={b.f / 9} />
      </>)}
      {b.i === 3 && (<>
        <Globe y={0.05} r={0.1} putar={b.f * 0.05} />
        <Judul3D key="d" teks="Seri berikutnya" muncul={b.f / 9} w={0.26} />
        <Judul3D key="e" teks="@dipapantulis" muncul={Math.max(0, (b.f - 6) / 12)} y={-0.19} w={0.18} h={0.026} z={0.015} />
      </>)}
    </Kotak3D>
  );
};
