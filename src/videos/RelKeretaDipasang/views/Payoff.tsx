import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kereta, Pekerja } from "../../../paper-cut/objek";
import type { SceneProps } from "../../_shared/types";
import { Zoom, Jalur, KOTAK, Latar, RY, Tanah, T } from "../assets/kit";

// Jalur selesai; kereta melintas tepat di kata "kereta", tiga pekerja menonton.
export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const x = -1300 + Math.max(0, frame - (at("kereta") - 30)) * 20;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Zoom>
      <Latar />
      <Jalur />
      <Kereta x={x} y={RY} warna={T.depan} cahaya={T.cahaya} aksen={KOTAK.aksen} />
      <Tanah />
      {[200, 290, 380].map((px, i) => (
        <Pekerja key={px} x={px} y={1390 + i * 6} t={frame} warna={T.depan} rompi={T.cahaya} helm={KOTAK.aksen} arah={i === 1 ? -1 : 1} />
      ))}
      </Zoom>
    </svg>
  );
};
