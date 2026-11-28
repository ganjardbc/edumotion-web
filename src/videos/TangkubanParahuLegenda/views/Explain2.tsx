import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Vinyet } from "../../../paper-cut/three/pola";
import type { SceneProps } from "../../_shared/types";
import { awan, Depan, ease, Langit, lerp, LapisPx, Matahari, Orang, TANGGA, WARNA, KOTAK, type Ctx2D } from "../assets/kit";

// Explain2 (dunia legenda, acuan: storyboard panel 03): kain fajar putih naik di kanan ("fajar"); Sangkuriang menendang ("menendang") dan perahu kayu
// berlambung trapesium bersudut (tanpa layar) berputar 180° lalu mendarat tertelungkup di tanah kuning di belakang; tumpukan kayu bendungan; judul "Tangkuban / Parahu" ("jadilah"); plakat seri dan tag ("seri").
const T = TANGGA.hutan;

// Perahu kayu tegak (tanpa layar) di titik (0,0): haluan dan buritan runcing menjulang, lambung melengkung ke lunas, bibir perahu agak cekung,
// garis papan mengikuti lengkung. Terbalik 180° jadi kubah berujung runcing seperti perahu tertelungkup. Skala KAPAL.
const KAPAL = 1.35;
const kapal = (c: Ctx2D): void => {
  c.save(); c.scale(KAPAL, KAPAL);
  c.fillStyle = WARNA.kayu; c.beginPath(); c.moveTo(-165, -40); c.quadraticCurveTo(-120, 34, 0, 34); c.quadraticCurveTo(120, 34, 165, -40); c.quadraticCurveTo(0, -12, -165, -40); c.closePath(); c.fill();
  c.strokeStyle = WARNA.kayuGelap; c.lineWidth = 6; c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath(); c.moveTo(-165, -40); c.quadraticCurveTo(0, -12, 165, -40); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(-138, -14); c.quadraticCurveTo(0, 14, 138, -14); c.moveTo(-96, 12); c.quadraticCurveTo(0, 28, 96, 12); c.stroke();
  c.restore();
};
const TANAH = 1255; // permukaan tanah kuning di belakang (pita T.jauh) tempat perahu tertelungkup

export const Explain2: React.FC<SceneProps> = ({ frames, at }) => {
  const frame = useCurrentFrame();
  const aTendang = at("menendang");
  const fajar = ease(frame, at("fajar"), 40);
  const tendang = ease(frame, aTendang, 12);
  const terbang = ease(frame, aTendang + 6, 48);
  const putar = ease(frame, aTendang + 6, 52);
  // Perahu: diam tegak di samping Sangkuriang, ditendang melayang berputar 180°, mendarat tertelungkup (lunas di atas) di tanah kuning.
  const akhirY = TANAH - 40 * KAPAL; // ujung haluan dan buritan (terbalik: di bawah) menyentuh tanah
  const bx = lerp(600, 640, terbang), by = lerp(1330, akhirY, terbang) - 320 * Math.sin(Math.PI * terbang);
  const sudut = Math.PI * putar;
  const mendarat = terbang >= 1;
  return (
    <AbsoluteFill>
      <Kotak3D tangga="hutan" nyala={1} dolly={(frame / frames) * 0.35} sumber={[0.1 * fajar, -0.04]} bloom={0.2}>
        <Langit T={T} sy={1068} />
        <Matahari x={897} y={1083} r={150} />
        <LapisPx z={-0.115} trans={0.8} tajam kotak={[-100, 700, 1200, 1150]} gambar={(c) => { awan(c, 56, 950, 190, WARNA.awan, 0.5); awan(c, 640, 860, 170, WARNA.awan, 0.45); }} />
        <LapisPx z={-0.1} trans={0.6} gambar={(c) => { c.fillStyle = T.jauh; c.beginPath(); c.moveTo(-300, 1250); c.quadraticCurveTo(300, 1230, 640, 1210); c.quadraticCurveTo(1000, 1190, 1400, 1230); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill(); }} />
        <LapisPx z={-0.085} trans={0.4} gambar={(c) => { c.fillStyle = T.bukit; c.beginPath(); c.moveTo(-300, 1300); c.quadraticCurveTo(200, 1220, 540, 1290); c.quadraticCurveTo(900, 1340, 1400, 1260); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill(); }} />
        <LapisPx z={-0.07} trans={0.2} gambar={(c) => {
          c.fillStyle = T.tengah; c.beginPath(); c.moveTo(-300, 1400); c.quadraticCurveTo(300, 1340, 700, 1375); c.quadraticCurveTo(1000, 1390, 1400, 1360); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill();
          c.fillStyle = WARNA.kayu; for (const [x, y, w] of [[631, 1405, 231], [650, 1392, 193], [672, 1379, 150]] as const) { c.fillRect(x, y, w, 12); c.fillStyle = WARNA.kayuGelap; c.fillRect(x, y + 10, w, 3); c.fillStyle = WARNA.kayu; }
        }} />
        <LapisPx z={-0.065} trans={0.5} hidup kotak={[900, 900, 1100, 1480]} gambar={(c) => {
          const h = 450 * fajar; c.fillStyle = KOTAK.teks; c.globalAlpha = 0.95; c.beginPath(); c.moveTo(960, 1451); c.lineTo(960, 1451 - h); c.quadraticCurveTo(1010, 1451 - h - 24, 1100, 1451 - h - 6); c.lineTo(1100, 1451); c.closePath(); c.fill();
        }} />
        {terbang > 0 ? <LapisPx z={-0.06} trans={0.3} hidup kotak={[200, 700, 880, 1300]} gambar={(c) => { c.strokeStyle = WARNA.matahari; c.globalAlpha = 0.7 * (1 - putar); c.lineWidth = 6; c.lineCap = "round"; c.setLineDash([2, 24]); c.beginPath(); c.moveTo(430, 1240); c.quadraticCurveTo(470, 800, 640, 1130); c.stroke(); }} /> : null}
        <LapisPx z={mendarat ? -0.092 : -0.058} trans={0.1} hidup tajam kotak={[250, 700, 1050, 1420]} gambar={(c) => { c.save(); c.translate(bx, by); c.rotate(sudut); kapal(c); c.restore(); }} />
        <Orang x={307} y={1425} t={frame} aksi={tendang > 0 ? "tendang" : "kerja"} k={tendang} tinggi={210} warna={T.depan} pita={WARNA.ikat} z={-0.062} />
        <Depan tanah={T.depan} pohon={T.pohon} atas={1500} />
      </Kotak3D>
      <Vinyet />
    </AbsoluteFill>
  );
};
