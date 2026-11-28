import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Anotasi, Vinyet } from "../../../paper-cut/three/pola";
import type { SceneProps } from "../../_shared/types";
import { awan, ease, Langit, lerp, LapisPx, TANGGA, WARNA } from "../assets/kit";

// Explain3 (dunia sains, acuan: storyboard panel 04): lampu padam sebentar pada "Tapi"; Gunung Sunda tumbuh tinggi ("purba"), puncaknya runtuh jadi
// kaldera ("runtuh") dengan kerangka putus-putus puncak lama, awan abu berpijar merah ("letusan"), gunung kecil berpijar tumbuh di dasarnya ("tumbuh").
const T = TANGGA.sains;
const LANTAI = 1298;

export const Explain3: React.FC<SceneProps> = ({ frames, at }) => {
  const frame = useCurrentFrame();
  const nyala = ease(frame, 12, 26);
  const tinggi = ease(frame, at("purba"), 40);
  const runtuh = ease(frame, at("runtuh"), 34);
  const abu = ease(frame, at("letusan"), 40);
  const baru = ease(frame, at("Tangkuban"), 40); // gunung kecil mulai tumbuh saat namanya disebut (kata "tumbuh" terlalu dekat akhir scene)
  const apex = lerp(1300, 790, tinggi);
  const sisi = lerp(1250, 1008, tinggi);
  const aSunda = at("Sunda"), aKaldera = at("kaldera"), aTP = at("Tangkuban");
  const denyut = 0.7 + 0.3 * Math.sin(frame / 4);
  return (
    <AbsoluteFill>
      <Kotak3D tangga="sains" nyala={nyala} dolly={(frame / frames) * 0.35} sumber={[0, -0.1]} bloom={0.2}>
        <Langit T={T} sy={1300} alphaSinar={0.07} />
        <LapisPx z={-0.115} trans={0.8} tajam kotak={[-100, 700, 1200, 1150]} gambar={(c) => { awan(c, 760, 1010, 170, WARNA.awanSains, 0.4); }} />
        <LapisPx z={-0.09} trans={0.08} hidup gambar={(c) => {
          const lx = lerp(540, 430, runtuh), rx = lerp(540, 650, runtuh), cy = lerp(apex, LANTAI, runtuh), kanan = lerp(1250, 994, tinggi);
          const g = c.createLinearGradient(0, 1000, 0, 1520); g.addColorStop(0, T.bukit); g.addColorStop(1, T.bukitGelap);
          c.fillStyle = g; c.lineJoin = "round"; c.beginPath(); c.moveTo(-300, 1520); c.lineTo(-300, 1520); c.lineTo(245, sisi); c.lineTo(lx, cy); c.lineTo(rx, cy); c.lineTo(865, kanan); c.lineTo(1380, 1520); c.closePath(); c.fill();
          c.strokeStyle = T.jauh; c.lineWidth = 5; c.globalAlpha = 0.55; c.beginPath(); c.moveTo(-60, 1330 + (sisi - 1008) * 0.2); c.lineTo(245, sisi); c.lineTo(lx, cy); c.lineTo(rx, cy); c.lineTo(865, kanan); c.lineTo(1140, 1330 + (kanan - 994) * 0.2); c.stroke();
          c.globalAlpha = 0.3; c.lineWidth = 6; c.lineCap = "round";
          c.beginPath(); c.moveTo(150, 1450); c.lineTo(250, sisi + 90); c.moveTo(930, 1450); c.lineTo(860, kanan + 90); c.moveTo(300, 1470); c.quadraticCurveTo(540, 1360, 780, 1470); c.stroke();
        }} />
        {abu > 0 ? (
          <LapisPx z={-0.095} trans={0.12} hidup tajam kotak={[260, 480, 900, 1060]} gambar={(c) => {
            for (const [dx, dy, r] of [[-60, 10, 105], [55, -40, 98], [95, 60, 95], [-15, 85, 90], [10, -95, 84]] as const) {
              const x = 570 + dx, y = 758 + dy - 40 * (1 - abu), rr = r * (0.6 + 0.4 * abu);
              const g = c.createRadialGradient(x - rr * 0.25, y - rr * 0.3, rr * 0.1, x, y, rr); g.addColorStop(0, "rgba(120,60,95,1)"); g.addColorStop(1, WARNA.awanGelap);
              c.globalAlpha = 0.95 * abu; c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 6.283); c.fill();
            }
            c.globalAlpha = abu * denyut;
            for (const [x, y] of [[578, 767], [481, 846], [673, 852], [610, 700]] as const) { const g = c.createRadialGradient(x, y, 0, x, y, 34); g.addColorStop(0, WARNA.pijar); g.addColorStop(1, "rgba(255,106,58,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, 34, 0, 6.283); c.fill(); }
          }} />
        ) : null}
        {baru > 0 ? (
          <LapisPx z={-0.085} trans={0.1} hidup kotak={[330, 1000, 750, 1330]} gambar={(c) => {
            c.fillStyle = T.depan; c.beginPath(); c.moveTo(540 - 150 * baru, LANTAI + 6); c.lineTo(540, LANTAI - 190 * baru); c.lineTo(540 + 150 * baru, LANTAI + 6); c.closePath(); c.fill();
            const g = c.createRadialGradient(540, LANTAI - 190 * baru + 6, 0, 540, LANTAI - 190 * baru + 6, 46); g.addColorStop(0, WARNA.pijar); g.addColorStop(1, "rgba(255,106,58,0)");
            c.globalAlpha = baru * denyut; c.fillStyle = g; c.beginPath(); c.arc(540, LANTAI - 190 * baru + 6, 46, 0, 6.283); c.fill();
          }} />
        ) : null}
        {tinggi > 0 ? (
          <LapisPx z={-0.08} trans={0.5} hidup kotak={[100, 700, 980, 1300]} gambar={(c) => {
            c.strokeStyle = WARNA.matahari; c.globalAlpha = 0.85 * ease(frame, at("runtuh"), 12); c.lineWidth = 6; c.lineCap = "round"; c.setLineDash([2, 26]);
            c.beginPath(); c.moveTo(245, 1008); c.lineTo(540, 790); c.lineTo(865, 994); c.stroke();
          }} />
        ) : null}
        <LapisPx z={-0.04} trans={0.06} gambar={(c) => { c.fillStyle = T.depan; c.beginPath(); c.moveTo(-300, 1495); c.quadraticCurveTo(300, 1515, 540, 1495); c.quadraticCurveTo(900, 1475, 1400, 1505); c.lineTo(1400, 2300); c.lineTo(-300, 2300); c.fill(); }} />
      </Kotak3D>
      <Vinyet />
      <Anotasi item={[
        { teks: "Gunung Sunda", x: 882, y: 625, muncul: ease(frame, aSunda, 12), garis: [830, 660, 700, 725] },
        { teks: "kaldera", x: 835, y: 1162, muncul: ease(frame, aKaldera, 12), garis: [770, 1190, 650, 1266] },
        { teks: "Tangkuban Parahu", x: 540, y: 1060, muncul: ease(frame, aTP, 12) },
      ]} />
    </AbsoluteFill>
  );
};
