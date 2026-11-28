import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kereta } from "../../../paper-cut/objek";
import { Pekerja } from "../../../paper-cut/objek";
import type { SceneProps } from "../../_shared/types";
import { Zoom, Jalur, KOTAK, Latar, T, RY } from "../assets/kit";
import { Tanah } from "../assets/kit";

// Jalur sudah jadi: kereta melintas, dua pekerja menonton dari depan.
export const Hook: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Zoom>
      <Latar />
      <Jalur />
      <Kereta x={-1250 + frame * 22} y={RY} warna={T.depan} cahaya={T.cahaya} aksen={KOTAK.aksen} />
      <Tanah />
      <Pekerja x={200} y={1390} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} />
      <Pekerja x={290} y={1400} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} arah={-1} />
      </Zoom>
    </svg>
  );
};
