import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Lapis } from "../../../paper-cut/Kertas";
import { Pekerja } from "../../../paper-cut/objek";
import type { SceneProps } from "../../_shared/types";
import { Zoom, Jalur, KOTAK, Latar, T } from "../assets/kit";
import { Tanah } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Dua pekerja berjalan membawa bantalan; tiap kali lewat, satu bantalan terpasang di jalur.
export const Explain2: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [at("pekerja"), frames - 8], [190, 690], CLAMP);
  const terpasang = Math.max(0, Math.floor((x + 200 - 20) / 88) + 1);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Zoom>
      <Latar />
      <Jalur bantalan={terpasang} rel={0} baut={0} />
      <Tanah />
      <Lapis warna={T.depan} isi={(w) => <rect x={x - 10} y={1400 - 150} width={230} height={26} rx={5} fill={w} />} />
      <Pekerja x={x} y={1400} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} aksi="angkat" />
      <Pekerja x={x + 200} y={1400} t={frame + 5} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} aksi="angkat" arah={-1} />
      </Zoom>
    </svg>
  );
};
