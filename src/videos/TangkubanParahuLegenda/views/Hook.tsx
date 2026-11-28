import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Judul3D } from "../../../paper-cut/three/objek3d";
import { Plakat, Vinyet } from "../../../paper-cut/three/pola";
import type { SceneProps } from "../../_shared/types";
import { awan, Depan, ease, Langit, LapisPx, Matahari, Orang, TANGGA, WARNA } from "../assets/kit";

// Hook (dunia legenda, acuan: assets/referensi/lightbox-uji.png): langit hijau-emas dengan berkas sinar, matahari terbit di balik bukit berbentuk
// perahu terbalik (garis lunas di dasar), awan kertas, pinus dan rumput di depan. Siluet Sangkuriang menendang saat "menendang".
const T = TANGGA.hutan;

export const Hook: React.FC<SceneProps> = ({ frames, at }) => {
  const frame = useCurrentFrame();
  const nyala = ease(frame, 0, 24);
  const tendang = ease(frame, at("menendang"), 14);
  const plakat = ease(frame, 18, 14);
  return (
    <AbsoluteFill>
      <Kotak3D tangga="hutan" nyala={nyala} dolly={(frame / frames) * 0.35} sumber={[0, -0.04]} bloom={0.2}>
        <Langit T={T} />
        <Matahari x={545} y={1100} r={165} />
        <LapisPx z={-0.115} trans={0.8} tajam kotak={[-100, 700, 1200, 1150]} gambar={(c) => { awan(c, 90, 1000, 355, WARNA.awan, 0.42); awan(c, 690, 865, 310, WARNA.awan, 0.42); awan(c, 420, 1072, 230, WARNA.awan, 0.4); }} />
        <LapisPx z={-0.1} trans={0.6} gambar={(c) => { c.fillStyle = T.jauh; c.beginPath(); c.moveTo(-300, 1290); c.quadraticCurveTo(200, 1330, 540, 1240); c.quadraticCurveTo(900, 1190, 1400, 1230); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill(); }} />
        <LapisPx z={-0.085} trans={0.2} gambar={(c) => { c.fillStyle = T.tengah; c.beginPath(); c.moveTo(-300, 1450); c.quadraticCurveTo(100, 1330, 400, 1420); c.lineTo(900, 1300); c.quadraticCurveTo(1100, 1280, 1400, 1310); c.lineTo(1400, 1640); c.lineTo(-300, 1640); c.fill(); }} />
        <LapisPx z={-0.07} trans={0.3} gambar={(c) => {
          c.fillStyle = T.bukit; c.beginPath(); c.moveTo(20, 1445); c.bezierCurveTo(170, 1290, 380, 1168, 600, 1168); c.bezierCurveTo(820, 1168, 960, 1290, 1060, 1445); c.closePath(); c.fill();
          c.strokeStyle = T.tengah; c.globalAlpha = 0.55; c.lineWidth = 7; c.lineCap = "round";
          for (const [x1, y1, cx, cy, x2, y2] of [[210, 1318, 520, 1130, 830, 1300], [130, 1420, 560, 1210, 1010, 1380], [250, 1442, 540, 1320, 830, 1405]] as const) { c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke(); }
        }} />
        <Orang x={330} y={1245} t={frame} aksi="tendang" k={tendang} arah={1} tinggi={135} warna={T.depan} z={-0.06} />
        <Depan tanah={T.depan} pohon={T.pohon} atas={1590} />
        {/* Judul strip kertas seperti video paper-cut lain; penuh sejak frame 1 (sampul). */}
        <Judul3D teks="Siapa yang" muncul={1} y={0.165} w={0.26} />
        <Judul3D teks="menendang perahu" muncul={1} y={0.11} w={0.26} />
        <Judul3D teks="sebesar gunung?" muncul={1} y={0.055} w={0.26} />
      </Kotak3D>
      <Vinyet />
      <Plakat muncul={plakat} teks="Legenda vs Sains · 01" atas={870} />
    </AbsoluteFill>
  );
};
