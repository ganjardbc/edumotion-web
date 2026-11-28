import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { Arus, awan, BandaDepan, Globe, kedip, Latar, LatarBulan, LAMPU, pakaiBeat, peti, pohon, rumah, SUMBER, Tanah, TanahBulan } from "../assets/kit";

// Beat 1: tanah diam, lalu benda melaju di kata "tidak"; beat 2 (kata "bersama"): Bumi dari Bulan, tetap melaju.
export const Payoff: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const b = pakaiBeat(frame, [0, at("bersama")], frames);
  const mulai = at("tidak");
  const lari = frame >= mulai;
  const f = Math.max(0, frame - mulai);
  return (
    <Kotak3D bloom={0.12} sumber={SUMBER} lampu={LAMPU} tangga="malam" nyala={kedip(b.f)} dolly={b.t * 0.7}>
      {b.i === 1 ? <><LatarBulan /><TanahBulan /></> : <><Latar /><BandaDepan /></>}
      {b.i === 0 && (<>
        <Tanah />
        <Arus z={-0.05} trans={0.1} y={0.0} f={0} v={0} jarak={0.2} item={(c, x) => { rumah(c, x, -0.03, 1.3); pohon(c, x + 0.1, -0.03, 1.2); }} />
        {lari && (<>
          <Arus z={-0.08} trans={0.5} y={0.02} f={f} v={0.01} jarak={0.24} item={(c, x) => awan(c, x, 0, 1.3)} />
          <Arus z={-0.045} trans={0.12} y={0.02} f={f} v={0.016} jarak={0.3} item={(c, x) => peti(c, x, 0, 1.1)} />
        </>)}
        <Judul3D key={lari ? "m" : "d"} teks={lari ? "Benda melaju" : "Tanah diam"} muncul={(lari ? f : frame) / 9} />
      </>)}
      {b.i === 1 && (<>
        <Globe y={0.04} r={0.1} putar={b.f * 0.05} />
        <Judul3D key="c" teks="Tetap melaju" muncul={b.f / 9} />
      </>)}
    </Kotak3D>
  );
};
