// Kotak lampu 3D (Three.js/WebGL) untuk tema paper-cut-3d: kanvas ThreeCanvas + spot atas (bayangan) + cahaya belakang +
// pascaproses (DoF, bloom, tone mapping). Lapis, bulan, jendela, dan judul ada di objek3d.tsx dan dipasang sebagai anak.
// Semua gerak hanya dari useCurrentFrame() (lewat props `nyala` dan `dolly` yang dihitung scene).
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useFontKapur } from "../../dark-chalk/font";
import { KOTAK, TANGGA, type NamaTangga } from "../palette";
import { cloudCanvas, type U } from "./bahan";

export type KotakCtx = { readonly serat: boolean; readonly u: U; readonly cloud: THREE.Texture; readonly tangga: (typeof TANGGA)[NamaTangga] };
const KotakContext = createContext<KotakCtx | null>(null);
export const useKotak = (): KotakCtx => {
  const c = useContext(KotakContext);
  if (!c) throw new Error("Lembar/Bulan3D/Judul3D harus berada di dalam <Kotak3D>");
  return c;
};

export type Kotak3DProps = {
  readonly tangga?: NamaTangga;
  // Saklar lampu 0..1 (cahaya belakang menembus kertas). Hitung dari at(kata) atau frame.
  readonly nyala?: number;
  // Dolly masuk 0..1 sepanjang scene (kamera maju ~10 cm).
  readonly dolly?: number;
  // Titik sumber cahaya belakang (meter, tengah rongga = 0,0). Boleh berubah tiap frame (matahari terbenam, sorot menyapu).
  readonly sumber?: readonly [number, number];
  // Pascaproses: kekuatan bloom (bawaan 0.28) dan bukaan DoF (0 = mati).
  readonly bloom?: number;
  readonly kabur?: number;
  // Posisi lampu utama [x, y, z] meter (bayangan). Makin dekat ke sumbu kamera (x, y kecil), makin pendek bayangan jatuh. Bawaan [0.26, 0.3, 0.3].
  readonly lampu?: readonly [number, number, number];
  // Efek serat kertas (tekstur serat + bintik tembus cahaya). Bawaan mati; hidupkan hanya bila diminta.
  readonly serat?: boolean;
  readonly children: React.ReactNode;
};

const Dunia: React.FC<Kotak3DProps> = ({ tangga = "malam", nyala = 1, dolly = 0, sumber = [0.04, -0.02], bloom = 0.28, kabur = 0, serat = false, lampu = [0.26, 0.3, 0.3], children }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const { gl, scene, camera, size } = useThree();
  const T = TANGGA[tangga];

  const ctx = useMemo<KotakCtx>(() => {
    const cloud = new THREE.CanvasTexture(cloudCanvas());
    cloud.wrapS = cloud.wrapT = THREE.RepeatWrapping;
    const u: U = {
      uLight: { value: new THREE.Vector3(sumber[0], sumber[1], -0.12) }, uLightR: { value: 0.2 }, uLightCol: { value: new THREE.Color(T.cahaya) }, uLit: { value: 1 }, uFloor: { value: 0.2 }, uMottle: { value: serat ? 1 : 0 },
    };
    return { u, cloud, tangga: T, serat };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- tangga dibaca sekali (ganti tangga = pindah tempat); sumber diperbarui tiap frame di bawah
  }, []);

  const composer = useMemo(() => {
    const rt = new THREE.WebGLRenderTarget(size.width, size.height, { type: THREE.HalfFloatType, samples: 4 });
    const c = new EffectComposer(gl, rt);
    c.addPass(new RenderPass(scene, camera));
    if (kabur > 0) c.addPass(new BokehPass(scene, camera as THREE.PerspectiveCamera, { focus: 1.2, aperture: kabur, maxblur: 0.006 }));
    c.addPass(new UnrealBloomPass(new THREE.Vector2(size.width, size.height), bloom, 0.35, 1.25));
    c.addPass(new OutputPass());
    return c;
  }, [gl, scene, camera, size.width, size.height, bloom, kabur]);
  useEffect(() => () => composer.dispose(), [composer]);

  // Lampu: kedip halus (1 + .06·sin(7.3t)·sin(3.1t)); kamera: dolly + getar tangan.
  (ctx.u.uLight.value as THREE.Vector3).set(sumber[0], sumber[1], -0.12);
  ctx.u.uLit.value =0.25 * Math.min(1, nyala * 4) + 0.75 * nyala * (1 + 0.06 * Math.sin(7.3 * t) * Math.sin(3.1 * t));
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(0.004 * Math.sin(t * 0.9), 0.003 * Math.sin(t * 0.6 + 1), 1.2 - 0.12 * dolly);
  cam.lookAt(0, 0, 0);

  // Target spot harus ada di scene supaya matrixWorld-nya diperbarui.
  const target = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, -0.06, -0.08); return o; }, []);
  const keyRef = useRef<THREE.SpotLight>(null);
  useLayoutEffect(() => { if (keyRef.current) keyRef.current.target = target; }, [target]);

  useFrame(() => { composer.render(); }, 1);

  return (
    <KotakContext.Provider value={ctx}>
      <color attach="background" args={[T.langit]} />
      <ambientLight color="#9fb0d8" intensity={0.35} />
      <spotLight ref={keyRef} color="#ffeedd" intensity={5} position={[lampu[0], lampu[1], lampu[2]]} angle={0.75} penumbra={1} decay={0} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.002} shadow-normalBias={0.002} shadow-radius={4} shadow-blurSamples={20} shadow-camera-near={0.05} shadow-camera-far={1} />
      <primitive object={target} />
      {children}
    </KotakContext.Provider>
  );
};

export const Kotak3D: React.FC<Kotak3DProps> = (props) => {
  // Canvas dipasang setelah font siap: kanvas teks (Judul3D) dilukis sekali saat dibuat.
  const fontSiap = useFontKapur();
  return (
    <AbsoluteFill style={{ backgroundColor: KOTAK.gelap }}>
      {fontSiap ? (
        <ThreeCanvas width={1080} height={1920} camera={{ fov: 26, near: 0.05, far: 30, position: [0, 0, 1.2] }} shadows="variance" gl={{ antialias: false }} dpr={1}>
          <Dunia {...props} />
        </ThreeCanvas>
      ) : null}
    </AbsoluteFill>
  );
};
