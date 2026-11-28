import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Cahaya, Kertas, Lapis, LatarKotak, Nyala, lereng } from "./Kertas";
import { TANGGA } from "./palette";

export const PAPER_CUT_DEMO = { id: "PaperCut-Demo", width: 1080, height: 1920, fps: 30, durationInFrames: 150 } as const;
const T = TANGGA.malam;

// Lembar tinjauan tema Paper-cut Lightbox: langit → gunung jauh → gunung tengah → cahaya → bukit depan dengan jendela.
// Lapis bergeser pelan dengan kecepatan sebanding kedalamannya (paralaks).
export const PaperCutDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const g = (k: number) => -frame * k;
  return (
    <AbsoluteFill>
      <LatarKotak />
      <Kertas>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <rect width={1080} height={1920} fill={T.langit} />
          <Nyala warna="#fff1d6" nyala={1} isi={(w) => <circle cx={820} cy={420} r={70} fill={w} />} />
          <Lapis warna={T.jauh} geser={g(0.15)} isi={(w) => <path d={lereng([[-80, 980], [160, 700], [420, 960], [640, 620], [900, 940], [1160, 760]])} fill={w} />} />
          <Lapis warna={T.tengah} geser={g(0.35)} isi={(w) => <path d={lereng([[-80, 1180], [200, 900], [460, 1150], [760, 860], [1000, 1120], [1160, 1000]])} fill={w} />} />
        </svg>
        <Cahaya x={540} y={1250} warna={T.cahaya} kuat={0.45} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <Lapis warna={T.depan} geser={g(0.7)} isi={(w) => <path d={lereng([[-80, 1420], [300, 1360], [700, 1440], [1160, 1380]])} fill={w} />} />
          {[0, 1, 2].map((i) => (
            <Nyala key={i} warna={T.cahaya} nyala={Math.min(1, Math.max(0, (frame - 20 - i * 12) / 12))} isi={(w) => <rect x={300 + i * 160 + g(0.7)} y={1500} width={70} height={56} fill={w} />} />
          ))}
        </svg>
      </Kertas>
    </AbsoluteFill>
  );
};
