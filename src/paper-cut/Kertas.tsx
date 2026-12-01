import type React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { KOTAK } from "./palette";

// Pasang <KertasDefs /> sekali di komposisi (ShortEdu melakukannya untuk tema paper-cut).
export const KertasDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
    <defs>
      {/* Bayangan jatuh antarlapis (hanya untuk video lama): asset baru memakai <Lapis bayang={false}> (keputusan Ganjar, 29 Nov 2026). */}
      <filter id="kertas-bayang" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={14} stdDeviation={16} floodColor="#000" floodOpacity={0.85} />
      </filter>
      {/* Serat kertas: bercak tipis terang di dalam bentuk lembar. */}
      <filter id="kertas-serat" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves={3} seed={4} result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.22 0 0 0 -0.08" result="bercak" />
        <feComposite in="bercak" in2="SourceAlpha" operator="in" result="serat" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="serat" /></feMerge>
      </filter>
      <filter id="kertas-pijar" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={16} />
      </filter>
    </defs>
  </svg>
);

// Cahaya berkedip pelan (deterministik): 1 + .06·sin(7.3t)·sin(3.1t).
export const kedip = (frame: number, fps: number): number => {
  const t = frame / fps;
  return 1 + 0.06 * Math.sin(7.3 * t) * Math.sin(3.1 * t);
};

// Satu lembar kertas potong. `isi(warna)` menggambar bentuk dengan warna yang diberikan; lembar menggambarnya tiga kali:
// bayangan gelap di bawah (+5 px), tepi terang di atas (−4 px), lalu badan lembar. `geser` = pergeseran x untuk paralaks.
// `bayang={false}` mematikan filter bayangan jatuh dan salinan gelap di bawah: WAJIB untuk asset baru (tanpa bayangan).
export const Lapis: React.FC<{
  readonly warna: string;
  readonly isi: (warna: string) => React.ReactNode;
  readonly geser?: number;
  readonly tepi?: string;
  readonly bayang?: boolean;
  // Serat kertas: bawaan mati; hidupkan hanya bila diminta.
  readonly serat?: boolean;
}> = ({ warna, isi, geser = 0, tepi = "rgba(255, 214, 150, 0.55)", bayang = true, serat = false }) => (
  <g transform={`translate(${geser} 0)`} filter={bayang ? "url(#kertas-bayang)" : undefined}>
    {bayang && <g transform="translate(0 5)">{isi("rgba(0, 0, 0, 0.55)")}</g>}
    <g transform="translate(0 -4)">{isi(tepi)}</g>
    <g filter={serat ? "url(#kertas-serat)" : undefined}>{isi(warna)}</g>
  </g>
);

// Punggung bukit/gunung bersudut (potongan gunting) dari titik [x, y]; tertutup ke `bawah`.
export const lereng = (titik: ReadonlyArray<readonly [number, number]>, bawah = 1920): string => {
  const [a, ...sisa] = titik;
  const last = titik[titik.length - 1];
  return `M ${a[0]} ${bawah} L ${a[0]} ${a[1]} ${sisa.map((p) => `L ${p[0]} ${p[1]}`).join(" ")} L ${last[0]} ${bawah} Z`;
};

// Cahaya hangat dari belakang yang menembus lapis di belakangnya. Taruh setelah lapis belakang dan sebelum lapis depan
// (lapis depan hampir pekat, tidak ikut menyala). `x`, `y` = titik sumber; `jari` = jangkauan.
export const Cahaya: React.FC<{ readonly x: number; readonly y: number; readonly jari?: number; readonly warna: string; readonly kuat?: number }> = ({ x, y, jari = 900, warna, kuat = 0.5 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, mixBlendMode: "screen", opacity: kuat * kedip(frame, fps) }}>
      <defs>
        <radialGradient id="kertas-cahaya" cx={x} cy={y} r={jari} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={warna} stopOpacity={1} />
          <stop offset="1" stopColor={warna} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#kertas-cahaya)" />
    </svg>
  );
};

// Jendela/bulan/lampu yang menyala: bentuk berpijar (kabur) di bawah bentuk tajam. `nyala` 0..1 = saklar.
export const Nyala: React.FC<{ readonly warna: string; readonly nyala?: number; readonly isi: (warna: string) => React.ReactNode }> = ({ warna, nyala = 1, isi }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = nyala * kedip(frame, fps);
  return (
    <g opacity={Math.min(1, o)}>
      <g filter="url(#kertas-pijar)" opacity={0.9}>{isi(warna)}</g>
      {isi(warna)}
    </g>
  );
};

// Latar kotak: ruang gelap + vinyet. Lapis kertas digambar di atasnya.
export const LatarKotak: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: KOTAK.gelap }}>
    <KertasDefs />
  </AbsoluteFill>
);

// Gerak tangan sangat halus pada kamera (≈ 0,6 mm) supaya bingkai terkunci tetap hidup.
export const Kertas: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const x = 3 * Math.sin(t * 0.9);
  const y = 2 * Math.sin(t * 0.6 + 1);
  return <div style={{ position: "absolute", inset: 0, transform: `translate(${x}px, ${y}px) scale(1.012)` }}>{children}</div>;
};
