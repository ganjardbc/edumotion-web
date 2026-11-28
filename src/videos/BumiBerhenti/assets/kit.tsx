import { useEffect, useMemo } from "react";
import type React from "react";
import * as THREE from "three";
import { KOTAK, TANGGA } from "../../../paper-cut/palette";
import { cv, lepas, RONGGA, tex } from "../../../paper-cut/three/bahan";
import { Bulan3D, gunung, Lembar, Pijar, potong } from "../../../paper-cut/three/objek3d";

export const HW = RONGGA.w / 2 + 0.05;
export const LANGIT = TANGGA.malam;
export const MALAM = TANGGA.malam;

// Cahaya belakang tepat di matahari, seperti RelKeretaDipasang (meter, tengah rongga = 0,0).
export const SUMBER = [0.07, 0.1] as const;
export const SUMBER_MALAM = [0, 0.02] as const;
export const LAMPU = [0.1, 0.14, 0.35] as const;
type NamaT = "senja" | "malam";

// Latar kotak lampu: langit, matahari/bulan berpijar (Pijar), bukit jauh bersudut. `jari`/`nyala` = ukuran dan terang pijar.
export const Latar: React.FC<{ readonly tangga?: NamaT; readonly pijar?: readonly [number, number]; readonly jari?: number; readonly nyala?: number; readonly gunungan?: boolean }> = ({ tangga = "malam", pijar = SUMBER, jari = 0.04, nyala = 1, gunungan = true }) => {
  const T = TANGGA[tangga];
  return (
    <>
      <Lembar z={-0.14} trans={0.9} w={RONGGA.w * 1.5} h={RONGGA.h * 1.5} tanpaBayangan gambar={(x) => { x.fillStyle = T.langit; x.fillRect(-RONGGA.w, -RONGGA.h, RONGGA.w * 2, RONGGA.h * 2); }} />
      {tangga === "malam" && <Bintang />}
      {tangga === "malam"
        ? <Bulan3D x={pijar[0]} y={pijar[1]} r={0.035} nyala={nyala} />
        : <Pijar z={-0.13} warna={KOTAK.teks} nyala={nyala} bentuk={(c) => { c.beginPath(); c.arc(pijar[0], pijar[1], jari, 0, 6.283); c.fill(); }} />}
      {gunungan && <Lembar z={-0.115} trans={0.75} gambar={(x) => gunung(x, [[-HW, 0.03], [-0.13, 0.085], [-0.03, 0.035], [0.07, 0.115], [0.17, 0.04], [HW, 0.075]], T.jauh, -0.3)} />}
    </>
  );
};

// Tanah tempat objek berdiri (puncak di y ≈ -0.02).
export const Tanah: React.FC = () => (
  <Lembar z={-0.076} trans={0.45} gambar={(x) => gunung(x, [[-HW, -0.02], [-0.1, -0.014], [0.05, -0.026], [HW, -0.018]], LANGIT.bukit, -0.4)} />
);

// Rumput potong gunting: ujung runcing di sekitar y, tinggi bervariasi tetap (tanpa acak).
const rumput = (x: Ctx2D, y: number, warna: string, langkah = 0.012): void => {
  const t: Array<readonly [number, number]> = [];
  for (let i = 0, px = -HW - 0.02; px < HW + 0.02; i++, px += langkah) t.push([px, y + ((i * 5) % 3) * 0.0016], [px + langkah / 2, y + 0.004 + ((i * 7) % 5) * 0.0028]);
  gunung(x, t, warna, -0.4);
};
// Dua lembar depan bertepi rumput: semak sedikit tembus, lalu pita paling depan yang pekat di belakang caption.
export const BandaDepan: React.FC<{ readonly tangga?: NamaT }> = ({ tangga = "malam" }) => (
  <>
    <Lembar z={-0.04} trans={0.3} gambar={(x) => rumput(x, -0.075, TANGGA[tangga].depan, 0.014)} />
    <Lembar z={-0.03} trans={0.04} gambar={(x) => rumput(x, -0.125, KOTAK.gelap, 0.01)} />
  </>
);

// Bumi sebagai bola kertas berlapis; jalur daratan bergeser untuk menandai rotasi.
export const Bumi: React.FC<{ readonly x?: number; readonly y?: number; readonly r?: number; readonly geser?: number; readonly warna?: string }> = ({ x = 0, y = 0.025, r = 0.105, geser = 0, warna = LANGIT.jauh }) => (
  <>
    <Lembar z={-0.1} trans={0.56} gambar={(c) => {
      c.fillStyle = warna; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      c.fillStyle = LANGIT.tengah; c.beginPath(); c.ellipse(x - r * 0.25, y + r * 0.22, r * 0.28, r * 0.17, -0.35, 0, 6.283); c.fill();
      c.beginPath(); c.ellipse(x + r * 0.28, y - r * 0.12, r * 0.22, r * 0.32, 0.2, 0, 6.283); c.fill();
      c.beginPath(); c.ellipse(x - r * 0.05, y - r * 0.53, r * 0.19, r * 0.11, 0.15, 0, 6.283); c.fill();
    }} />
    <Lembar z={-0.065} trans={0.34} geser={geser} gambar={(c) => {
      c.strokeStyle = LANGIT.cahaya; c.lineWidth = 0.002; c.beginPath(); c.ellipse(x, y, r * 0.99, r * 0.32, 0, 0, Math.PI * 2); c.stroke();
    }} />
  </>
);

export const Jalur: React.FC<{ readonly z?: number; readonly y: number; readonly geser: number; readonly warna?: string }> = ({ z = -0.065, y, geser, warna = LANGIT.tengah }) => (
  <Lembar z={z} trans={0.44} geser={geser} gambar={(x) => {
    x.fillStyle = warna; x.beginPath(); x.moveTo(-HW, y); x.lineTo(HW, y); x.lineTo(HW, y - 0.022); x.lineTo(-HW, y - 0.022); x.closePath(); x.fill();
  }} />
);

// ---- Objek ilustrasi (warna dari WARNA/TANGGA, tanpa hex baru) ----
import { WARNA } from "../../../paper-cut/palette";
import type { Ctx2D } from "../../../paper-cut/three/bahan";

const HUTAN = TANGGA.hutan;
// Benua: [bujur, lintang, rx, ry] dalam satuan jari-jari.
const BENUA: ReadonlyArray<readonly [number, number, number, number]> = [
  [0.2, 0.35, 0.5, 0.3], [-1.3, 0.05, 0.42, 0.5], [2.3, -0.3, 0.4, 0.42], [3.5, 0.5, 0.5, 0.26], [-2.5, -0.5, 0.36, 0.24],
];

// Bumi sebagai mesh 3D (cakram bertekstur hidup + halo aditif), seperti Bulan3D: warna HDR sedikit di atas 1 supaya tepi terang ikut bloom.
// `putar` (radian) menggeser benua dan awan (tekstur dilukis ulang tiap frame); `r` boleh berubah (skala), `maks` = jari-jari terbesar.
const PPM_BUMI = 3600;
const lukisBumi = (c: Ctx2D, r: number, putar: number): void => {
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.clip();
  c.fillStyle = WARNA.air; c.fillRect(-r, -r, r * 2, r * 2);
  for (const [lon, lat, rx, ry] of BENUA) {
    const a = lon + putar, k = Math.cos(a);
    if (k < 0.08) continue;
    c.fillStyle = HUTAN.tengah; c.beginPath(); c.ellipse(Math.sin(a) * Math.cos(lat) * r, Math.sin(lat) * r, rx * r * k, ry * r, 0, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = WARNA.awan; c.globalAlpha = 0.75;
  for (const [lon, lat, rx] of [[1.0, 0.55, 0.3], [-0.2, -0.15, 0.26], [2.8, 0.1, 0.3], [-2.0, 0.3, 0.22]] as const) {
    const a = lon + putar * 1.3, k = Math.cos(a);
    if (k < 0.1) continue;
    c.beginPath(); c.ellipse(Math.sin(a) * r * 0.9 * Math.cos(lat), Math.sin(lat) * r, rx * r * k, rx * r * 0.22, 0, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
  const g = c.createRadialGradient(-r * 0.3, r * 0.3, r * 0.1, 0, 0, r);
  g.addColorStop(0, "rgba(255,255,255,0.22)"); g.addColorStop(0.6, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(5,8,25,0.5)");
  c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2);
  c.strokeStyle = WARNA.airTua; c.lineWidth = r * 0.14; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
  c.restore();
};

export const Globe: React.FC<{ readonly x?: number; readonly y?: number; readonly r?: number; readonly putar?: number; readonly z?: number; readonly maks?: number }> = ({ x = 0, y = 0, r = 0.12, putar = 0, z = -0.09, maks }) => {
  const R = maks ?? r;
  const g = useMemo(() => {
    const sisi = R * 2.04, c = cv(sisi * PPM_BUMI, sisi * PPM_BUMI), ctx = c.getContext("2d")!;
    const map = tex(c);
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(sisi, sisi), new THREE.MeshBasicMaterial({ map, transparent: true }));
    const hc = cv(256, 256), hx = hc.getContext("2d")!, hg = hx.createRadialGradient(128, 128, 0, 128, 128, 128);
    hg.addColorStop(0, "rgba(120,200,255,1)"); hg.addColorStop(0.45, "rgba(90,170,240,.3)"); hg.addColorStop(1, "rgba(60,140,230,0)");
    hx.fillStyle = hg; hx.fillRect(0, 0, 256, 256);
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(R * 4.4, R * 4.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.position.z = -0.001;
    const grp = new THREE.Group(); grp.add(disc, halo);
    return { grp, disc, halo, c, ctx, map, sisi };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => lepas(g.grp), [g]);
  g.ctx.setTransform(1, 0, 0, 1, 0, 0); g.ctx.clearRect(0, 0, g.c.width, g.c.height);
  g.ctx.setTransform(PPM_BUMI, 0, 0, -PPM_BUMI, g.c.width / 2, g.c.height / 2);
  lukisBumi(g.ctx, R, putar);
  g.map.needsUpdate = true;
  (g.disc.material as THREE.MeshBasicMaterial).color.setScalar(1.3);
  (g.halo.material as THREE.MeshBasicMaterial).color.set(WARNA.air).multiplyScalar(0.3);
  g.grp.scale.setScalar(r / R);
  g.grp.position.set(x, y, z);
  return <primitive object={g.grp} />;
};

// Penanda "kamu": titik berpijar dengan cincin yang membesar. (x, y) meter; f = frame.
export const Penanda: React.FC<{ readonly x: number; readonly y: number; readonly f: number; readonly z?: number }> = ({ x, y, f, z = -0.05 }) => (
  <Pijar z={z} hidup warna={LANGIT.cahaya} bentuk={(c) => {
    const p = (f % 30) / 30;
    c.beginPath(); c.arc(x, y, 0.007, 0, 6.283); c.fill();
    c.lineWidth = 0.003; c.globalAlpha = 1 - p; c.beginPath(); c.arc(x, y, 0.01 + 0.025 * p, 0, 6.283); c.stroke();
  }} />
);

export const rumah = (c: Ctx2D, x: number, y: number, s: number): void => {
  c.fillStyle = LANGIT.tengah; c.fillRect(x - 0.02 * s, y, 0.04 * s, 0.03 * s);
  c.fillStyle = LANGIT.bukit; c.beginPath(); c.moveTo(x - 0.027 * s, y + 0.03 * s); c.lineTo(x, y + 0.055 * s); c.lineTo(x + 0.027 * s, y + 0.03 * s); c.closePath(); c.fill();
  c.fillStyle = LANGIT.cahaya; c.fillRect(x - 0.005 * s, y + 0.008 * s, 0.01 * s, 0.012 * s);
};
export const pohon = (c: Ctx2D, x: number, y: number, s: number): void => {
  c.fillStyle = WARNA.kayuGelap; c.fillRect(x - 0.003 * s, y, 0.006 * s, 0.02 * s);
  c.fillStyle = HUTAN.bukit; c.beginPath(); c.arc(x, y + 0.035 * s, 0.021 * s, 0, 6.283); c.fill();
};
export const peti = (c: Ctx2D, x: number, y: number, s: number): void => {
  const w = 0.05 * s;
  c.fillStyle = WARNA.kayu; c.fillRect(x - w / 2, y, w, w);
  c.strokeStyle = WARNA.kayuGelap; c.lineWidth = 0.004 * s; c.strokeRect(x - w / 2, y, w, w);
  c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y + w); c.moveTo(x + w / 2, y); c.lineTo(x - w / 2, y + w); c.stroke();
};
export const awan = (c: Ctx2D, x: number, y: number, s: number): void => {
  c.fillStyle = WARNA.awan;
  for (const [dx, dy, r] of [[-0.022, 0, 0.016], [0, 0.008, 0.02], [0.022, 0, 0.016], [0.006, -0.004, 0.018]] as const) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 6.283); c.fill(); }
};
export const ombak = (c: Ctx2D, x: number, y: number, s: number): void => {
  c.strokeStyle = WARNA.air; c.lineWidth = 0.007 * s; c.lineCap = "round";
  for (const dy of [0.012, -0.012]) { c.beginPath(); c.moveTo(x - 0.045 * s, y + dy * s); c.bezierCurveTo(x - 0.03 * s, y + (dy + 0.02) * s, x - 0.015 * s, y + (dy + 0.02) * s, x, y + dy * s); c.bezierCurveTo(x + 0.015 * s, y + (dy - 0.02) * s, x + 0.03 * s, y + (dy - 0.02) * s, x + 0.045 * s, y + dy * s); c.stroke(); }
};

// Beat: bagian scene 1,5–3 dtk. `mulai` = frame awal tiap beat (urut naik); f = frame sejak beat mulai; t = 0..1 di dalam beat.
export const pakaiBeat = (frame: number, mulai: ReadonlyArray<number>, frames: number): { readonly i: number; readonly f: number; readonly t: number } => {
  let i = 0;
  mulai.forEach((m, k) => { if (frame >= m) i = k; });
  const a = mulai[i], b = mulai[i + 1] ?? frames;
  return { i, f: frame - a, t: Math.min(1, (frame - a) / Math.max(1, b - a)) };
};
// Lampu padam sebentar di awal beat: terasa seperti potongan gambar.
export const kedip = (f: number): number => (f < 6 ? 0.3 + 0.7 * (f / 6) : 1);

// Deretan objek berulang yang meluncur mulus (jarak = periode; v = meter per frame). `item` menggambar satu objek di x.
export const Arus: React.FC<{ readonly z: number; readonly trans: number; readonly y?: number; readonly f: number; readonly v: number; readonly jarak: number; readonly item: (c: Ctx2D, x: number) => void }> = ({ z, trans, y = 0, f, v, jarak, item }) => (
  <Lembar z={z} trans={trans} y={y} w={1.4} h={0.3} ppm={2400} geser={(f * v) % jarak} gambar={(c) => { for (let x = -0.7 - jarak; x <= 0.7 + jarak; x += jarak) item(c, x); }} />
);

export const garisLaju = (c: Ctx2D, x: number, y: number, p: number): void => {
  c.strokeStyle = LANGIT.cahaya; c.lineWidth = 0.003; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + p, y); c.stroke();
};

// Laut: matahari di cakrawala, tiga lapis gelombang sinus yang bergerak (belakang terang, depan gelap), buih di puncak, dan perahu layar yang terombang-ambing. f = frame dalam beat.
const GELOMBANG = [
  { z: -0.09, trans: 0.55, y: 0.05, A: 0.006, k: 70, v: 0.16, warna: WARNA.air, alpha: 0.6 },
  { z: -0.075, trans: 0.4, y: 0.0, A: 0.009, k: 52, v: 0.24, warna: WARNA.air, alpha: 1 },
  { z: -0.06, trans: 0.25, y: -0.05, A: 0.012, k: 40, v: 0.34, warna: WARNA.airTua, alpha: 1 },
] as const;

export const Laut: React.FC<{ readonly f: number }> = ({ f }) => (
  <>
    {GELOMBANG.map((g, n) => (
      <Lembar key={n} z={g.z} trans={g.trans} hidup gambar={(c) => {
        const ph = f * g.v;
        c.globalAlpha = g.alpha; c.fillStyle = g.warna; c.beginPath(); c.moveTo(-0.19, -0.35);
        for (let x = -0.19; x <= 0.19; x += 0.004) c.lineTo(x, g.y + g.A * Math.sin(g.k * x - ph));
        c.lineTo(0.19, -0.35); c.closePath(); c.fill();
        c.globalAlpha = 1; c.fillStyle = WARNA.awan;
        for (let x = -0.18; x <= 0.18; x += 0.012) {
          const s = Math.sin(g.k * x - ph);
          if (s > 0.8) { c.beginPath(); c.ellipse(x, g.y + g.A * s - 0.0005, 0.006 + n * 0.002, 0.0022, 0, 0, 6.283); c.fill(); }
        }
      }} />
    ))}
    <Lembar z={-0.065} trans={0.15} tanpaBayangan hidup w={0.3} h={0.2} gambar={(c) => {
      const x = ((f * 0.005) % 0.5) - 0.2 + 0.0, y = -0.01 + 0.006 * Math.sin(f * 0.25), tilt = 0.08 * Math.sin(f * 0.25 + 1);
      c.save(); c.translate(x, y); c.rotate(tilt);
      c.fillStyle = WARNA.kayuGelap; c.beginPath(); c.moveTo(-0.026, 0); c.lineTo(0.026, 0); c.lineTo(0.018, -0.012); c.lineTo(-0.018, -0.012); c.closePath(); c.fill();
      c.fillRect(-0.0015, 0, 0.003, 0.055);
      c.fillStyle = WARNA.awan; c.beginPath(); c.moveTo(0.003, 0.054); c.lineTo(0.027, 0.004); c.lineTo(0.003, 0.004); c.closePath(); c.fill();
      c.fillStyle = WARNA.ikat; c.beginPath(); c.moveTo(-0.003, 0.05); c.lineTo(-0.022, 0.006); c.lineTo(-0.003, 0.006); c.closePath(); c.fill();
      c.restore();
    }} />
  </>
);

// ---- Pemandangan dari Bulan: langit hitam berbintang, Bumi terbit di atas cakrawala, tanah bulan berkawah ----
const SB = TANGGA.malam;
export const Bintang: React.FC = () => (
  <Lembar z={-0.13} trans={0.9} tanpaBayangan gambar={(c) => {
    c.fillStyle = KOTAK.teks;
    for (let k = 0; k < 40; k++) { const a = k * 2.4; c.globalAlpha = 0.4 + (k % 3) * 0.15; c.beginPath(); c.arc(Math.sin(a * 3) * 0.17, Math.cos(a * 5) * 0.3, 0.0013 + (k % 4) * 0.0005, 0, 6.283); c.fill(); }
  }} />
);
export const LatarBulan: React.FC = () => (
  <>
    <Lembar z={-0.14} trans={0.9} w={RONGGA.w * 1.5} h={RONGGA.h * 1.5} tanpaBayangan gambar={(x) => { x.fillStyle = SB.langit; x.fillRect(-RONGGA.w, -RONGGA.h, RONGGA.w * 2, RONGGA.h * 2); }} />
    <Bintang />
    <Lembar z={-0.115} trans={0.7} gambar={(x) => gunung(x, [[-HW, -0.03], [-0.1, -0.012], [0.02, -0.036], [0.14, -0.018], [HW, -0.03]], SB.jauh, -0.3)} />
  </>
);

export const TanahBulan: React.FC = () => (
  <>
    <Lembar z={-0.076} trans={0.45} gambar={(x) => {
      gunung(x, [[-HW, -0.05], [-0.12, -0.04], [0, -0.056], [0.13, -0.043], [HW, -0.05]], SB.tengah, -0.4);
      x.fillStyle = SB.bukit;
      for (const [cx, cy, rx, ry] of [[-0.1, -0.07, 0.05, 0.007], [0.08, -0.078, 0.06, 0.008]] as const) { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 6.283); x.fill(); }
    }} />
    <Lembar z={-0.04} trans={0.3} gambar={(x) => {
      gunung(x, [[-HW, -0.09], [-0.08, -0.084], [0.1, -0.095], [HW, -0.087]], SB.depan, -0.4);
      potong(x, (c) => { for (const [cx, cy, rx, ry] of [[-0.06, -0.106, 0.035, 0.006], [0.1, -0.113, 0.045, 0.007]] as const) { c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.283); c.fill(); } });
    }} />
    <Lembar z={-0.03} trans={0.04} gambar={(x) => gunung(x, [[-HW, -0.128], [HW, -0.125]], KOTAK.gelap, -0.4)} />
  </>
);
