import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Bulan3D, gunung, Lembar } from "../../../paper-cut/three/objek3d";
import type { SceneProps } from "../../_shared/types";
import { BukitDepan, CLAMP, HW, Langit, T } from "../assets/kit";

// Bulan penuh terbit dari balik gunung kertas; cahayanya menyala.
export const Hook: React.FC<SceneProps> = ({ frames }) => {
  const frame = useCurrentFrame();
  const naik = interpolate(frame, [0, 45], [-0.05, 0.05], CLAMP);
  const nyala = interpolate(frame, [0, 25], [0, 1], CLAMP);
  return (
    <Kotak3D tangga="malam" nyala={nyala} dolly={frame / frames}>
      <Langit />
      <Bulan3D x={0.02} y={naik} r={0.07} nyala={nyala} />
      <Lembar z={-0.1} trans={0.75} gambar={(x) => gunung(x, [[-HW, -0.05], [-0.1, 0.02], [-0.02, -0.04], [0.07, 0.04], [HW, -0.03]], T.jauh)} />
      <Lembar z={-0.065} trans={0.45} geser={-frame * 0.00008} gambar={(x) => gunung(x, [[-HW - 0.05, -0.12], [-0.08, -0.07], [0.0, -0.12], [0.08, -0.08], [HW + 0.05, -0.11]], T.tengah)} />
      <BukitDepan />
    </Kotak3D>
  );
};
