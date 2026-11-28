import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, kedip, Latar, LAMPU, SUMBER } from "../assets/kit";

// Satu beat: kotak tanda tanya tetap sampai akhir; tag @dipapantulis muncul di kata "Tulis".
export const Cta: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  return (
    <Kotak3D bloom={0.12} sumber={SUMBER} lampu={LAMPU} tangga="malam" nyala={kedip(frame)} dolly={frame / frames * 0.7}>
      <Latar /><BandaDepan />
      <Judul3D teks="Mana dulu?" muncul={frame / 9} />
      <Judul3D teks="?" muncul={frame / 9} y={0.0} z={0.02} w={0.14} h={0.14} />
      <Judul3D teks="@dipapantulis" muncul={Math.max(0, (frame - at("Tulis")) / 14)} y={-0.19} w={0.18} h={0.026} z={0.015} />
    </Kotak3D>
  );
};
