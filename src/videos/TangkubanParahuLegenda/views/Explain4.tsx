import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Anotasi, Vinyet } from "../../../paper-cut/three/pola";
import type { SceneProps } from "../../_shared/types";
import { awan, ease, Langit, lerp, LapisPx, Matahari, TANGGA, WARNA } from "../assets/kit";

// Explain4 (dunia sains, acuan: storyboard panel 05): sungai biru mengalir; endapan cokelat tumbuh dari kanan menutupnya ("membendung"); air naik jadi
// danau biru di kiri ("menggenang"); siluet bendungan legenda (undakan) samar di lapis belakang sebagai rima.
const T = TANGGA.sains;

export const Explain4: React.FC<SceneProps> = ({ frames, at }) => {
  const frame = useCurrentFrame();
  const nyala = ease(frame, 0, 20);
  const endapan = ease(frame, at("membendung"), 45);
  const air = ease(frame, at("membendung") + 15, 100); // air naik pelan sejak endapan menutup sungai (kata "menggenang" jatuh terlalu dekat akhir scene)
  const kiri = lerp(1100, 602, endapan);
  const muka = lerp(1570, 1366, air);
  return (
    <AbsoluteFill>
      <Kotak3D tangga="sains" nyala={nyala} dolly={(frame / frames) * 0.35} sumber={[-0.05, -0.04]} bloom={0.2}>
        <Langit T={T} sy={1200} alphaSinar={0.09} />
        <Matahari x={248} y={1012} r={200} />
        <LapisPx z={-0.115} trans={0.8} tajam kotak={[-100, 700, 1200, 1150]} gambar={(c) => { awan(c, 617, 997, 190, WARNA.awanSains, 0.5); }} />
        <LapisPx z={-0.1} trans={0.6} gambar={(c) => {
          c.fillStyle = T.jauh; c.beginPath(); c.moveTo(-300, 1300); c.quadraticCurveTo(300, 1275, 640, 1290); c.quadraticCurveTo(1000, 1305, 1400, 1280); c.lineTo(1400, 1400); c.lineTo(-300, 1400); c.fill();
          c.fillStyle = T.bukitGelap; c.globalAlpha = 0.5 * endapan;
          for (const [x, y, w] of [[630, 1245, 178], [650, 1222, 138], [670, 1199, 98], [688, 1176, 62]] as const) c.fillRect(x, y, w, 22);
        }} />
        <LapisPx z={-0.08} trans={0.12} hidup kotak={[-250, 1250, 1330, 1750]} gambar={(c) => {
          c.fillStyle = T.bukitGelap; c.fillRect(-300, 1366, 1700, 380);
          c.fillStyle = WARNA.air; c.beginPath(); c.moveTo(-300, muka); c.quadraticCurveTo(100, muka - 12, 320, muka); c.quadraticCurveTo(520, muka + 12, 700, muka); c.lineTo(700, 1730); c.lineTo(-300, 1730); c.closePath(); c.fill();
          c.strokeStyle = WARNA.matahari; c.globalAlpha = 0.6; c.lineWidth = 5; c.lineCap = "round";
          for (const [x, dy] of [[40, 70], [230, 120]] as const) { c.beginPath(); c.moveTo(x, muka + dy); c.quadraticCurveTo(x + 40, muka + dy - 14, x + 80, muka + dy); c.quadraticCurveTo(x + 120, muka + dy + 14, x + 160, muka + dy); c.stroke(); }
        }} />
        <LapisPx z={-0.07} trans={0.15} hidup kotak={[500, 1250, 1330, 1750]} gambar={(c) => {
          c.fillStyle = WARNA.tanah; c.beginPath(); c.moveTo(kiri, 1730); c.bezierCurveTo(kiri, 1480, kiri + 100, 1345, kiri + 250, 1340); c.lineTo(1400, 1390); c.lineTo(1400, 1730); c.closePath(); c.fill();
          c.strokeStyle = T.jauh; c.globalAlpha = 0.45; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(kiri + 70, 1560); c.quadraticCurveTo(kiri + 150, 1400, kiri + 300, 1420); c.stroke();
        }} />
        <LapisPx z={-0.04} trans={0.06} gambar={(c) => { c.fillStyle = T.depan; c.fillRect(-300, 1635, 1700, 800); }} />
      </Kotak3D>
      <Vinyet />
      <Anotasi item={[
        { teks: "Citarum", x: 930, y: 1215, muncul: ease(frame, at("Citarum"), 12), garis: [930, 1245, 900, 1340] },
        { teks: "Danau Bandung purba", x: 254, y: 1321, muncul: ease(frame, at("Danau"), 12), garis: [250, 1348, 265, 1400] },
        { teks: "diduga", x: 859, y: 1564, muncul: ease(frame, at("diduga"), 12) },
      ]} />
    </AbsoluteFill>
  );
};
