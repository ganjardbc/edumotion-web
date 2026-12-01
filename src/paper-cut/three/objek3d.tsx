// Objek untuk <Kotak3D>: Lembar (satu lapis kertas potong), gunung, Pijar (jendela berpijar), Bulan3D, Judul3D (strip kertas).
// Koordinat dalam meter, tengah rongga = (0,0), y ke atas; z negatif = lebih jauh dari kamera (langit ≈ -0.14, lapis depan ≈ -0.03).
import * as THREE from "three";
import { useEffect, useMemo } from "react";
import type React from "react";
import { FONT_KAPUR } from "../../dark-chalk/font";
import { KOTAK } from "../palette";
import { cv, finish, lepas, paint, paperMat, PPM, RONGGA, tex, type Ctx2D } from "./bahan";
import { useKotak } from "./Kotak3D";

// Jajaran puncak bersudut (potongan gunting) dari titik [x, y] meter, tertutup ke `bawah`.
export const gunung = (x: Ctx2D, titik: ReadonlyArray<readonly [number, number]>, warna: string, bawah = -RONGGA.h / 2): void => {
  x.fillStyle = warna; x.beginPath(); x.moveTo(titik[0][0], bawah);
  for (const p of titik) x.lineTo(p[0], p[1]);
  x.lineTo(titik[titik.length - 1][0], bawah); x.closePath(); x.fill();
};

// Potong lubang pada lembar (panggil setelah menggambar bentuknya). Lubang menembus ke lapis di belakang.
export const potong = (x: Ctx2D, bentuk: (x: Ctx2D) => void): void => {
  x.save(); x.globalCompositeOperation = "destination-out"; x.fillStyle = "#000"; bentuk(x); x.restore();
};

type LembarProps = {
  readonly z: number;
  // 0..1: seberapa tembus cahaya (≈ .9 belakang, ≈ .05 depan). Tangga nilai itulah kedalamannya.
  readonly trans: number;
  readonly gambar: (x: Ctx2D) => void;
  // Ukuran kanvas lembar (meter). Lembar kecil (mis. pekerja) memakai w/h kecil + x/y supaya hemat.
  readonly w?: number;
  readonly h?: number;
  // Posisi pusat lembar (meter). `geser` (bawaan 0) ditambahkan ke x untuk paralaks/gerak.
  readonly x?: number;
  readonly y?: number;
  readonly geser?: number;
  // Lukis ulang `gambar` tiap frame (bentuk yang berubah, mis. lengan pekerja). Tanpa ini dilukis sekali; geser murah.
  readonly hidup?: boolean;
  // Tidak melempar dan tidak menerima bayangan. WAJIB dipasang di setiap Lembar asset baru (keputusan Ganjar, 29 Nov 2026); bawaan false hanya demi video lama.
  readonly tanpaBayangan?: boolean;
  // Tetap melempar bayangan tapi tidak menerimanya: untuk objek di depan (pekerja, kendaraan) supaya tidak berbulu oleh self-shadow.
  readonly tanpaTerima?: boolean;
  // Piksel kanvas per meter (bawaan PPM). Naikkan untuk lembar kecil yang perlu tepi tajam (awan, pohon, tokoh).
  readonly ppm?: number;
};

export const Lembar: React.FC<LembarProps> = ({ z, trans, gambar, w = RONGGA.w, h = RONGGA.h, x = 0, y = 0, geser = 0, hidup = false, tanpaBayangan = false, tanpaTerima = false, ppm = PPM }) => {
  const { u, cloud, serat } = useKotak();
  const p = useMemo(() => {
    const c = cv(w * ppm, h * ppm), cx = c.getContext("2d")!;
    const ref = { g: gambar };
    const lukis = () => {
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, c.width, c.height); cx.globalCompositeOperation = "source-over"; cx.globalAlpha = 1;
      cx.setTransform(ppm, 0, 0, -ppm, c.width / 2, c.height / 2);
      ref.g(cx);
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalCompositeOperation = "source-over"; cx.globalAlpha = 1;
      finish(c, serat);
    };
    lukis();
    const map = tex(c);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), paperMat(map, u, cloud, trans));
    mesh.position.z = z;
    mesh.castShadow = !tanpaBayangan; mesh.receiveShadow = !tanpaBayangan && !tanpaTerima;
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5, side: THREE.DoubleSide });
    return { mesh, map, ref, lukis };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- lembar dilukis sekali; gerak lewat `geser`/`hidup`
  }, []);
  useEffect(() => () => lepas(p.mesh), [p]);
  if (hidup) { p.ref.g = gambar; p.lukis(); p.map.needsUpdate = true; }
  p.mesh.position.x = x + geser;
  p.mesh.position.y = y;
  return <primitive object={p.mesh} />;
};

// Bidang terang HDR (di-bloom) pada bidang z (ukuran bawaan = rongga; w/h/x/y untuk bidang kecil): taruh tepat di belakang lubang lembar depan, atau di depan lembar sebagai
// bagian yang menyala. `bentuk` menggambar putih (fillStyle/strokeStyle sudah putih) di tempat cahaya keluar.
// `hidup`: bentuk dilukis ulang tiap frame (untuk bentuk yang bergerak/tumbuh); tanpa itu dilukis sekali.
export const Pijar: React.FC<{ readonly z: number; readonly bentuk: (x: Ctx2D) => void; readonly nyala?: number; readonly geser?: number; readonly warna?: string; readonly hidup?: boolean; readonly w?: number; readonly h?: number; readonly x?: number; readonly y?: number }> = ({ z, bentuk, nyala = 1, geser = 0, warna, hidup = false, w = RONGGA.w, h = RONGGA.h, x = 0, y = 0 }) => {
  const { tangga } = useKotak();
  const p = useMemo(() => {
    const ppm = PPM / 2;
    const c = cv(w * ppm, h * ppm), cx = c.getContext("2d")!;
    const ref = { b: bentuk };
    const lukis = () => {
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, c.width, c.height);
      cx.setTransform(ppm, 0, 0, -ppm, c.width / 2, c.height / 2);
      cx.globalCompositeOperation = "source-over"; cx.globalAlpha = 1; cx.fillStyle = "#fff"; cx.strokeStyle = "#fff";
      ref.b(cx);
    };
    lukis();
    const map = tex(c);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    mesh.position.z = z;
    return { mesh, map, ref, lukis };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => lepas(p.mesh), [p]);
  if (hidup) { p.ref.b = bentuk; p.lukis(); p.map.needsUpdate = true; }
  (p.mesh.material as THREE.MeshBasicMaterial).color.set(warna ?? tangga.cahaya).multiplyScalar(2.4 * nyala);
  p.mesh.position.x = x + geser;
  p.mesh.position.y = y;
  return <primitive object={p.mesh} />;
};

// Bulan: cakram berbintik + halo aditif (HDR, ikut bloom). Taruh di antara langit dan gunung jauh (z ≈ -0.12).
export const Bulan3D: React.FC<{ readonly x: number; readonly y: number; readonly z?: number; readonly r?: number; readonly nyala?: number }> = ({ x, y, z = -0.12, r = 0.03, nyala = 1 }) => {
  const g = useMemo(() => {
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(r * 2.02, r * 2.02), new THREE.MeshBasicMaterial({ map: tex(paint(r * 2.02, r * 2.02, (c) => {
      const gr = c.createRadialGradient(-r * 0.2, r * 0.25, 0, 0, 0, r);
      gr.addColorStop(0, "#fffaf0"); gr.addColorStop(0.75, "#fff0cf"); gr.addColorStop(1, "#f7dca4");
      c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill();
      c.globalCompositeOperation = "source-atop";
      for (const [px, py, rr, a] of [[-0.3, 0.25, 0.32, 0.1], [0.2, 0.35, 0.22, 0.08], [0.28, -0.1, 0.3, 0.09], [-0.15, -0.35, 0.25, 0.07]] as const) {
        const q = c.createRadialGradient(px * r, py * r, 0, px * r, py * r, rr * r);
        q.addColorStop(0, `rgba(190,150,100,${a})`); q.addColorStop(1, "rgba(190,150,100,0)");
        c.fillStyle = q; c.fillRect(-r, -r, r * 2, r * 2);
      }
    }, 6000)), transparent: true }));
    const hc = cv(256, 256), hx = hc.getContext("2d")!, hg = hx.createRadialGradient(128, 128, 0, 128, 128, 128);
    hg.addColorStop(0, "rgba(255,230,180,1)"); hg.addColorStop(0.35, "rgba(255,215,160,.35)"); hg.addColorStop(1, "rgba(255,200,140,0)");
    hx.fillStyle = hg; hx.fillRect(0, 0, 256, 256);
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(r * 6, r * 6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.position.z = -0.001;
    const grp = new THREE.Group(); grp.add(disc, halo);
    return { grp, disc, halo };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => lepas(g.grp), [g]);
  (g.disc.material as THREE.MeshBasicMaterial).color.setScalar(2.2 * nyala);
  (g.halo.material as THREE.MeshBasicMaterial).color.set("#ffd9a0").multiplyScalar(0.35 * nyala);
  g.grp.position.set(x, y, z);
  return <primitive object={g.grp} />;
};

// Judul sebagai strip kertas krem yang tumbuh dari tepi kiri (muncul 0..1). Teks dilukis sekali; mesh.scale.x dan
// texture.repeat.x berubah bersama supaya huruf tidak gepeng. Judul di depan: tidak melempar dan tidak menerima bayangan.
// Tinggi 0.05 m ≈ 190 px di layar; baris paling banyak ~14 huruf. Atas strip harus di bawah y ≈ 0.19 (safe zone 220 px).
export const Judul3D: React.FC<{ readonly teks: string; readonly muncul: number; readonly y?: number; readonly w?: number; readonly h?: number; readonly z?: number }> = ({ teks, muncul, y = 0.15, w = 0.22, h = 0.05, z = 0.01 }) => {
  const { u, cloud, tangga, serat } = useKotak();
  const s = useMemo(() => {
    const map = tex(finish(paint(w, h, (x) => {
      x.fillStyle = KOTAK.teks; x.fillRect(-w / 2, -h / 2, w, h);
      x.save(); x.scale(0.001, -0.001); x.font = `${h * 0.54 * 1000}px ${FONT_KAPUR}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = tangga.depan; x.fillText(teks, 0, 0); x.restore();
    }), serat));
    const geo = new THREE.PlaneGeometry(w, h); geo.translate(w / 2, 0, 0);
    const mesh = new THREE.Mesh(geo, paperMat(map, u, cloud, 0.12));
    mesh.position.set(-w / 2, y, z);
    return { mesh, map };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => lepas(s.mesh), [s]);
  const e = Math.max(0.001, 1 - (1 - Math.min(1, Math.max(0, muncul))) ** 3);
  s.mesh.scale.x = e; s.map.repeat.x = e; s.mesh.visible = muncul > 0;
  return <primitive object={s.mesh} />;
};
