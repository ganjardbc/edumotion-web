import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Kotak3D } from "../../../paper-cut/three/Kotak3D";
import { Vinyet } from "../../../paper-cut/three/pola";
import type { SceneProps } from "../../_shared/types";
import { awan, Depan, ease, KOTAK, Langit, lerp, LapisPx, Matahari, Orang, TANGGA, WARNA, type Ctx2D } from "../assets/kit";

// Explain1 (dunia legenda, acuan: storyboard panel 02): rumah gelap berjendela berpijar di bukit belakang; Dayang Sumbi (anggur tua, bersanggul) dan
// Sangkuriang (ikat kepala merah) di bukit depan yang terang. "diusir" → Sangkuriang kecil berjalan keluar; "Bertahun-tahun" → busur putus-putus
// matahari-bulan-matahari; "kembali" → Sangkuriang dewasa datang; "jatuh cinta" → hati kertas di atasnya; "mustahil" → judul dan dua lembar syarat.
const T = TANGGA.hutan;

const hati = (c: Ctx2D, x: number, y: number, s: number): void => {
  c.beginPath(); c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.6, y - s * 1.1, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.5, y - s * 0.1, x, y + s * 0.9); c.fill();
};

export const Explain1: React.FC<SceneProps> = ({ frames, at }) => {
  const frame = useCurrentFrame();
  const nyala = ease(frame, 0, 24);
  const aUsir = at("diusir"), aKembali = at("kembali"), aTahun = at("Bertahun-tahun"), aCinta = at("jatuh cinta"), aSyarat = at("mustahil");
  const kecil = ease(frame, aUsir, 70);
  const dewasa = ease(frame, aKembali, 45);
  const busur = ease(frame, aTahun, 60);
  const cinta = ease(frame, aCinta, 16);
  const syarat = ease(frame, aSyarat, 16);
  const xKecil = lerp(560, 960, kecil);
  const xDewasa = lerp(1250, 735, dewasa);
  const bangunKecil = frame < aKembali;
  return (
    <AbsoluteFill>
      <Kotak3D tangga="hutan" nyala={nyala} dolly={(frame / frames) * 0.35} sumber={[lerp(-0.1, 0.1, busur), -0.03]} bloom={0.2}>
        <Langit T={T} sy={1068} />
        <Matahari x={540} y={1068} r={150} />
        <LapisPx z={-0.115} trans={0.8} tajam kotak={[-100, 700, 1200, 1150]} gambar={(c) => { awan(c, 62, 965, 186, WARNA.awan, 0.5); awan(c, 750, 897, 162, WARNA.awan, 0.5); }} />
        <LapisPx z={-0.11} trans={0.8} hidup kotak={[100, 650, 980, 1000]} gambar={(c) => {
          if (busur <= 0) return;
          c.strokeStyle = KOTAKPUTIH; c.globalAlpha = 0.75; c.lineWidth = 6; c.lineCap = "round"; c.setLineDash([2, 26]);
          c.beginPath();
          for (let i = 0; i <= 40 * busur; i++) { const u = i / 40, x = (1 - u) * (1 - u) * 168 + 2 * u * (1 - u) * 537 + u * u * 906, y = (1 - u) * (1 - u) * 932 + 2 * u * (1 - u) * 526 + u * u * 932; if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); }
          c.stroke(); c.setLineDash([]); c.globalAlpha = 1; c.fillStyle = WARNA.matahari;
          for (const [x, y, p] of [[168, 932, 0], [537, 729, 0.5], [906, 932, 0.98]] as const) if (busur >= p) { c.beginPath(); c.arc(x, y, 24, 0, 6.283); c.fill(); }
        }} />
        <LapisPx z={-0.1} trans={0.6} gambar={(c) => { c.fillStyle = T.jauh; c.beginPath(); c.moveTo(-300, 1250); c.quadraticCurveTo(300, 1230, 640, 1210); c.quadraticCurveTo(1000, 1190, 1400, 1230); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill(); }} />
        <LapisPx z={-0.09} trans={0.2} gambar={(c) => { c.fillStyle = T.bukit; c.beginPath(); c.moveTo(-300, 1260); c.quadraticCurveTo(100, 1110, 420, 1150); c.quadraticCurveTo(800, 1230, 1400, 1250); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill(); }} />
        <LapisPx z={-0.08} trans={0.1} gambar={(c) => {
          c.fillStyle = T.depan; c.fillRect(106, 1136, 236, 162);
          c.beginPath(); c.moveTo(86, 1140); c.lineTo(224, 1053); c.lineTo(362, 1140); c.closePath(); c.fill();
        }} />
        <LapisPx z={-0.0795} trans={0.9} gambar={(c) => { c.fillStyle = T.cahaya; c.fillRect(145, 1207, 65, 59); }} />
        <LapisPx z={-0.07} trans={0.2} gambar={(c) => { c.fillStyle = T.tengah; c.beginPath(); c.moveTo(-300, 1390); c.quadraticCurveTo(300, 1300, 700, 1335); c.quadraticCurveTo(1000, 1360, 1400, 1320); c.lineTo(1400, 1700); c.lineTo(-300, 1700); c.fill(); }} />
        {syarat > 0 ? (
          <LapisPx z={-0.065} trans={0.12} hidup tajam kotak={[270, 840, 810, 1050]} gambar={(c) => {
            const naik = 12 * (1 - syarat), gelombang = (x: number, y: number, w: number) => { c.beginPath(); c.moveTo(x, y); for (let i = 0; i < 3; i++) { c.quadraticCurveTo(x + w * (i + 0.25), y - 11, x + w * (i + 0.5), y); c.quadraticCurveTo(x + w * (i + 0.75), y + 11, x + w * (i + 1), y); } c.stroke(); };
            c.globalAlpha = syarat; c.lineCap = "round"; c.lineJoin = "round";
            // kartu sungai: dua pita air (muda di atas, tua di bawah) dengan tiga garis ombak putih
            c.save(); c.translate(0, naik); c.beginPath(); c.roundRect(300, 880, 190, 124, 18); c.clip();
            c.fillStyle = WARNA.air; c.fillRect(300, 880, 190, 124); c.fillStyle = WARNA.airTua; c.fillRect(300, 944, 190, 60);
            c.strokeStyle = WARNA.matahari; c.lineWidth = 6; gelombang(318, 912, 52); gelombang(330, 940, 50); gelombang(318, 970, 52);
            c.restore();
            // kartu perahu: latar krem hangat, siluet perahu bercerobong di atas dua garis ombak biru
            c.save(); c.translate(0, naik); c.fillStyle = KOTAK.teks; c.beginPath(); c.roundRect(590, 880, 190, 124, 18); c.fill();
            c.strokeStyle = WARNA.air; c.lineWidth = 6; gelombang(606, 972, 52); gelombang(612, 990, 50);
            c.fillStyle = T.depan; c.beginPath(); c.moveTo(625, 934); c.lineTo(745, 934); c.quadraticCurveTo(730, 968, 685, 968); c.quadraticCurveTo(640, 968, 625, 934); c.closePath(); c.fill();
            c.fillRect(662, 908, 46, 26); c.fillRect(694, 890, 10, 18); c.fillRect(726, 900, 6, 34);
            c.beginPath(); c.moveTo(732, 900); c.lineTo(758, 910); c.lineTo(732, 920); c.closePath(); c.fill();
            c.restore();
          }} />
        ) : null}
        <Orang x={478} y={1425} t={frame} aksi="angkat" rok tinggi={180} warna={WARNA.anggur} z={-0.062} />
        {bangunKecil ? <Orang x={xKecil} y={1425} t={frame} aksi={kecil > 0 && kecil < 1 ? "jalan" : "diam"} tinggi={90} warna={T.depan} pita={WARNA.ikat} z={-0.06} /> : <Orang x={xDewasa} y={1425} t={frame} aksi={dewasa > 0 && dewasa < 1 ? "jalan" : "diam"} arah={-1} tinggi={190} warna={T.depan} pita={WARNA.ikat} z={-0.06} />}
        {cinta > 0 && !bangunKecil ? <LapisPx z={-0.055} trans={0.3} hidup kotak={[640, 1050, 830, 1230]} gambar={(c) => { c.fillStyle = WARNA.hati; hati(c, 735, 1175, 34 * (0.5 + 0.5 * cinta) + 4 * Math.sin(frame / 5)); }} /> : null}
        <Depan tanah={T.depan} pohon={T.pohon} atas={1500} />
      </Kotak3D>
      <Vinyet />
    </AbsoluteFill>
  );
};

const KOTAKPUTIH = WARNA.matahari;
