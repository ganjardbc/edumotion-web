import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D, Lembar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { Arus, BandaDepan, garisLaju, Globe, kedip, Latar, LatarBulan, LAMPU, pakaiBeat, Penanda, pohon, rumah, SUMBER, Tanah, TanahBulan } from "../assets/kit";

// Beat 1: desa melaju dan "kamu" ikut; beat 2 (kata "meski"): Bumi dari Bulan, "kamu" tidak merasakannya.
export const Explain2: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const b = pakaiBeat(frame, [0, at("meski")], frames);
  return (
    <Kotak3D bloom={0.12} sumber={SUMBER} lampu={LAMPU} tangga="malam" nyala={kedip(b.f)} dolly={b.t * 0.7}>
      {b.i === 0 ? <><Latar /><BandaDepan /></> : <><LatarBulan /><TanahBulan /></>}
      {b.i === 0 && (<>
        <Tanah />
        <Arus z={-0.07} trans={0.5} y={0.02} f={b.f} v={0.003} jarak={0.24} item={(c, x) => { pohon(c, x, -0.04, 1.6); }} />
        <Arus z={-0.05} trans={0.1} y={0.0} f={b.f} v={0.006} jarak={0.2} item={(c, x) => { rumah(c, x, -0.03, 1.3); }} />
        <Penanda x={0} y={-0.035} f={b.f} />
        <Lembar z={-0.035} trans={0.1} hidup gambar={(c) => { for (const y of [-0.1, -0.04, 0.02, 0.08]) garisLaju(c, -0.17 + ((b.f * 0.012 + y * 7) % 0.06), y, 0.07); }} />
        <Judul3D key="a" teks="Ikut melaju" muncul={b.f / 9} />
      </>)}
      {b.i === 1 && (<>
        <Globe y={0.03} r={0.1} putar={b.f * 0.03} />
        <Penanda x={0} y={0.03} f={b.f} />
        <Judul3D key="b" teks="Tak terasa" muncul={b.f / 9} />
      </>)}
    </Kotak3D>
  );
};
