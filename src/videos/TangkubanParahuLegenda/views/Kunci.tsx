import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kunci as KunciPola } from "../../../paper-cut/three/pola";
import type { SceneProps } from "../../_shared/types";
import { ease, Langit, LapisPx, TANGGA, WARNA } from "../assets/kit";

// Kunci (layar penuh, tanpa tokoh, acuan: storyboard panel K): latar merah tua, gunung gelap bergaris, uap putih mengepul ("uap"); bukan lava.
const T = TANGGA.kunci;

export const Kunci: React.FC<SceneProps> = ({ frames, at }) => {
  const frame = useCurrentFrame();
  const uap = ease(frame, at("uap") - 24, 36);
  return (
    <KunciPola
      judul=""
      keterangan="letusan uap, bukan lava"
      keteranganAt={at("uap")}
      frames={frames}
      gambar={
        <>
          <Langit T={T} sy={1650} alphaSinar={0.05} />
          <LapisPx z={-0.1} trans={0.6} gambar={(c) => { c.fillStyle = T.tengah; c.fillRect(-300, 1640, 1700, 90); c.fillStyle = T.jauh; c.fillRect(-300, 1665, 1700, 50); }} />
          <LapisPx z={-0.08} trans={0.3} gambar={(c) => {
            c.fillStyle = T.bukit; c.beginPath(); c.moveTo(-60, 1660); c.lineTo(540, 1056); c.lineTo(1140, 1660); c.closePath(); c.fill();
            c.strokeStyle = T.tengah; c.globalAlpha = 0.5; c.lineWidth = 6; c.lineCap = "round";
            c.beginPath(); c.moveTo(150, 1620); c.lineTo(520, 1130); c.moveTo(930, 1620); c.lineTo(560, 1130); c.moveTo(280, 1600); c.quadraticCurveTo(540, 1400, 800, 1600); c.stroke();
          }} />
          <LapisPx z={-0.06} trans={0.7} hidup kotak={[200, 300, 880, 1100]} gambar={(c) => {
            c.fillStyle = WARNA.uap;
            for (let i = 0; i < 6; i++) { const k = Math.min(1, uap * 1.4 - i * 0.14); if (k <= 0) continue; c.globalAlpha = 0.95; c.beginPath(); c.arc(540 + (i % 2 ? 22 : -22) + 8 * Math.sin(frame / 18 + i), 1030 - i * 105 * k, 62 + 16 * i * k, 0, 6.283); c.fill(); }
          }} />
          <LapisPx z={-0.04} trans={0.06} gambar={(c) => { c.fillStyle = T.depan; c.fillRect(-300, 1710, 1700, 700); }} />
        </>
      }
    />
  );
};
