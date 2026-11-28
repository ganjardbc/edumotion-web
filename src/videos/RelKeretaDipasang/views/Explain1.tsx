import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Ekskavator, Pekerja } from "../../../paper-cut/objek";
import type { SceneProps } from "../../_shared/types";
import { Zoom, Jalur, KOTAK, Latar, Tanah, T } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Ekskavator menggali di kiri; hamparan kerikil tumbuh dari kiri ke kanan mulai kata "kerikil".
export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const kerikil = interpolate(frame, [at("kerikil"), at("kerikil") + 90], [-20, 1100], CLAMP);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Zoom>
      <Latar />
      <Jalur kerikil={kerikil} bantalan={0} rel={0} baut={0} />
      <Tanah />
      <Ekskavator x={175} y={1400} t={frame} warna={T.depan} aksen={T.cahaya} />
      <Pekerja x={860} y={1400} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} arah={-1} />
      </Zoom>
    </svg>
  );
};
