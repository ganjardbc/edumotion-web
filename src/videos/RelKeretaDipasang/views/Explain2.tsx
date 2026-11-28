import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import type { SceneProps } from "../../_shared/types";
import { BandaDepan, CLAMP, Jalur, Latar, LapisPx, Pekerja, T, Tanah, sumberMatahari } from "../assets/kit";

// Dua pekerja berjalan membawa bantalan; tiap kali lewat, satu bantalan terpasang di jalur.
export const Explain2: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [at("pekerja"), frames - 8], [190, 690], CLAMP);
  const terpasang = Math.max(0, Math.floor((x + 200 - 20) / 88) + 1);
  return (
    <Kotak3D tangga="senja" bloom={0.12} dolly={frame / frames} sumber={sumberMatahari()} lampu={[0.1, 0.14, 0.35]}>
      <Latar />
      <Tanah />
      <Jalur bantalan={terpasang} rel={0} hidup />
      <LapisPx ox={105} oy={1263} lebar={260} tinggi={60} z={-0.0575} trans={0.06} geser={x} gambar={(c) => { c.fillStyle = T.depan; c.beginPath(); c.roundRect(-10, 1250, 230, 26, 5); c.fill(); }} />
      <Pekerja x={x} y={1400} t={frame} aksi="angkat" />
      <Pekerja x={x + 200} y={1400} t={frame + 5} aksi="angkat" arah={-1} />
      <BandaDepan />
    </Kotak3D>
  );
};
