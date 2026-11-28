import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D, Lembar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { Globe, kedip, MALAM , LAMPU, SUMBER_MALAM, LatarBulan, TanahBulan } from "../assets/kit";

export const Hook: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const stop = at("berhenti");
  const sesudah = Math.max(0, frame - stop);
  const putar = Math.min(frame, stop) * 0.09;
  const r = 0.07 + 0.055 * Math.min(1, frame / 20);
  const getar = sesudah < 14 ? Math.sin(sesudah * 2.4) * 0.012 * (1 - sesudah / 14) : 0;
  return (
    <Kotak3D bloom={0.12} sumber={SUMBER_MALAM} lampu={LAMPU} tangga="malam" nyala={sesudah > 0 && sesudah < 6 ? 0.3 + 0.7 * sesudah / 6 : kedip(frame)} dolly={frame / frames * 0.8}>
      <LatarBulan /><TanahBulan />
      <Globe x={getar} y={0.05} r={r} maks={0.13} putar={putar} />
      <Lembar z={-0.06} trans={0.2} hidup gambar={(c) => {
        c.globalAlpha = Math.max(0, 1 - sesudah / 8); c.strokeStyle = MALAM.cahaya; c.lineWidth = 0.004; c.lineCap = "round";
        c.beginPath(); c.arc(0, 0.05, 0.165, 0.5 + frame * 0.2, 2.5 + frame * 0.2); c.stroke();
      }} />
      <Judul3D teks="Bumi berhenti?" muncul={sesudah / 10} />
    </Kotak3D>
  );
};
