// Bahan dasar tema Paper-cut 3D (Three.js/WebGL): kanvas meter, tekstur serat, bahan kertas dengan cahaya belakang.
// Port ringkas dari lemo-opuscar paper-lantern (paper.js). Semua deterministik; tidak memakai Math.random.
import * as THREE from "three";

export type Ctx2D = CanvasRenderingContext2D;
export type U = Record<string, THREE.IUniform>;

export const PPM = 2400; // piksel per meter untuk tekstur lembar
export const RONGGA = { w: 0.36, h: 0.64 } as const; // rongga kotak (m)

export const mulberry = (a: number) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const cv = (w: number, h: number): HTMLCanvasElement => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return c;
};

// Kanvas dalam meter: titik asal di tengah, y ke atas.
export const paint = (w: number, h: number, draw: (x: Ctx2D) => void, ppm = PPM): HTMLCanvasElement => {
  const c = cv(w * ppm, h * ppm);
  const x = c.getContext("2d")!;
  x.setTransform(ppm, 0, 0, -ppm, c.width / 2, c.height / 2);
  draw(x);
  x.setTransform(1, 0, 0, 1, 0, 0);
  return c;
};

let grainC: HTMLCanvasElement | null = null;
export const grain = (): HTMLCanvasElement => {
  if (grainC) return grainC;
  const n = 512, c = cv(n, n), x = c.getContext("2d")!, R = mulberry(7), img = x.createImageData(n, n), d = img.data;
  for (let i = 0; i < n * n; i++) { const v = R(); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v < 0.5 ? 0 : 255; d[i * 4 + 3] = Math.abs(v - 0.5) * 30; }
  x.putImageData(img, 0, 0);
  x.lineCap = "round";
  for (let i = 0; i < n * 1.4; i++) {
    const px = R() * n, py = R() * n, a = R() * 6.283, l = 5 + R() * 22;
    x.strokeStyle = R() < 0.5 ? "rgba(40,30,20,.10)" : "rgba(255,255,255,.16)";
    x.lineWidth = 0.5 + R() * 0.8;
    x.beginPath(); x.moveTo(px, py);
    x.quadraticCurveTo(px + Math.cos(a + 0.5) * l * 0.5, py + Math.sin(a + 0.5) * l * 0.5, px + Math.cos(a) * l, py + Math.sin(a) * l);
    x.stroke();
  }
  return (grainC = c);
};

// Pola awan tembus cahaya (serat bubur kertas saat disinari dari belakang).
let cloudC: HTMLCanvasElement | null = null;
export const cloudCanvas = (): HTMLCanvasElement => {
  if (cloudC) return cloudC;
  const n = 512, R = mulberry(3), c = cv(n, n), x = c.getContext("2d")!;
  x.fillStyle = "#808080"; x.fillRect(0, 0, n, n);
  for (const [cnt, rmin, rmax, a] of [[60, 40, 120, 0.22], [260, 10, 40, 0.16], [900, 3, 10, 0.12]] as const) {
    for (let i = 0; i < cnt; i++) {
      const px = R() * n, py = R() * n, r = rmin + R() * (rmax - rmin), v = R() < 0.5 ? 0 : 255;
      for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) {
        const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, r);
        g.addColorStop(0, `rgba(${v},${v},${v},${a})`); g.addColorStop(1, `rgba(${v},${v},${v},0)`);
        x.fillStyle = g; x.fillRect(px + ox - r, py + oy - r, r * 2, r * 2);
      }
    }
  }
  return (cloudC = c);
};

// Serat (opsional) + tepi atas terang + tepi bawah gelap (ruang piksel).
// `serat` false (bawaan): tanpa serat kertas; hanya tepi atas terang dan tepi bawah gelap.
export const finish = (c: HTMLCanvasElement, serat = false): HTMLCanvasElement => {
  const x = c.getContext("2d")!, w = c.width, h = c.height;
  if (serat) {
  x.save(); x.globalCompositeOperation = "source-atop"; x.globalAlpha = 0.9; x.fillStyle = x.createPattern(grain(), "repeat")!; x.fillRect(0, 0, w, h); x.restore();
  }
  const band = (dy: number, col: string, blur: number) => {
    const t = cv(w, h), y = t.getContext("2d")!;
    y.drawImage(c, 0, 0); y.globalCompositeOperation = "destination-out"; y.drawImage(c, 0, dy);
    y.globalCompositeOperation = "source-in"; y.fillStyle = col; y.fillRect(0, 0, w, h);
    x.save(); x.globalCompositeOperation = "source-atop"; x.filter = `blur(${blur}px)`; x.drawImage(t, 0, 0); x.restore();
  };
  band(3, "rgba(255,236,200,.35)", 0.6);
  band(-3, "rgba(0,0,0,.28)", 0.8);
  return c;
};

export const tex = (c: HTMLCanvasElement): THREE.CanvasTexture => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};

// Bahan kertas: cahaya depan + cahaya belakang menembus kertas (tembus cahaya `trans`, pola awan `cloud`).
export const paperMat = (map: THREE.Texture, u: U, cloud: THREE.Texture, trans: number): THREE.MeshStandardMaterial => {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, roughness: 0.92, metalness: 0 });
  const own = { uTrans: { value: trans }, tCloud: { value: cloud } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, own);
    s.vertexShader = "varying vec3 vWP;\n" + s.vertexShader.replace("#include <fog_vertex>", "#include <fog_vertex>\n vWP = (modelMatrix * vec4(transformed, 1.)).xyz;");
    s.fragmentShader = "varying vec3 vWP; uniform vec3 uLight, uLightCol; uniform float uLightR, uLit, uTrans, uFloor, uMottle; uniform sampler2D tCloud;\n" +
      s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        { float d = length(vWP.xy - uLight.xy); float fall = mix(uFloor, 1., exp(-d*d/(uLightR*uLightR)));
          float g = mix(.5, texture2D(tCloud, vMapUv * 7.).r, uMottle);
          totalEmissiveRadiance += diffuseColor.rgb * uLightCol * (uTrans * uLit * fall * (.35 + 1.3 * g)); }`);
  };
  m.customProgramCacheKey = () => "paperT3";
  return m;
};

// Lepas sumber daya GPU sebuah objek (dipanggil saat scene dilepas).
export const lepas = (o: THREE.Object3D): void => {
  o.traverse((n) => {
    const m = n as THREE.Mesh;
    m.geometry?.dispose();
    for (const mat of ([] as THREE.Material[]).concat(m.material ?? [])) {
      (mat as THREE.MeshStandardMaterial).map?.dispose();
      mat.dispose();
    }
    (m.customDepthMaterial as THREE.MeshDepthMaterial | undefined)?.dispose();
  });
};
