import type React from "react";
import { useCurrentFrame } from "remotion";
import { Pekerja } from "../../../paper-cut/objek";
import type { SceneProps } from "../../_shared/types";
import { Zoom, Jalur, KOTAK, Latar, Tanah, T } from "../assets/kit";

// Matahari turun pelan di atas jalur yang sudah jadi.
export const Cta: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Zoom>
      <Latar matahariY={1000 + frame * 0.8} />
      <Jalur />
      <Tanah />
      <Pekerja x={760} y={1400} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} arah={-1} />
      <Pekerja x={840} y={1396} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} arah={-1} />
      </Zoom>
    </svg>
  );
};
