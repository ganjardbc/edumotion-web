import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Vinyet } from "../../../paper-cut/three/pola";
import type { SceneProps } from "../../_shared/types";
import { BukitSains, ease } from "../assets/kit";

// Cta (dunia sains, acuan: storyboard panel 07): hanya bukit perahu terbalik dengan sumber cahaya yang berayun pelan di belakangnya.
// Judul, plakat seri, dan teks "segera" dihapus atas permintaan Ganjar; pertanyaan Cta dibawakan caption dan narator.
export const Cta: React.FC<SceneProps> = ({ frames }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kotak3D tangga="sains" nyala={ease(frame, 0, 20)} dolly={(frame / frames) * 0.35} sumber={[0.1 * Math.sin(frame / 25), -0.04]} bloom={0.2}><BukitSains /></Kotak3D>
      <Vinyet />
    </AbsoluteFill>
  );
};
