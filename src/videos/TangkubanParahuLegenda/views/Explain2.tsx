import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { patah } from "../../../dark-chalk/gerak";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const TANAH = 1200;
const ISI = "rgba(242, 240, 232, 0.12)";
const naik = (v: number, dari: number, lama: number): number => Math.min(1, Math.max(0, (v - dari) / lama));

// Explain2 (dunia sains, kapur putih dan biru muda, gerak patah-patah): Gunung Sunda tumbuh, meletus (getar, semburan, asap),
// puncaknya runtuh menjadi kaldera, lalu gunung kecil (Tangkuban Parahu, kapur emas) tumbuh dari dasar kaldera.
export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const f = patah(frame);
  const sunda = at("sunda");
  const ledak = at("runtuh");
  const kaldera = at("kaldera");
  const tumbuh = at("tumbuh");

  // Gunung mulai tumbuh sejak kalimat jembatan ("Tapi sains punya cerita lain"), tidak menunggu kata "Sunda" (±3,8 dtk).
  const g = naik(f, 40, 36);
  const c = naik(f, ledak + 18, 24);
  const getar = f >= ledak && f < ledak + 18 ? Math.sin(f * 2.1) * 6 : 0;
  const sl = { x: 480 - 150 * c, y: 700 + 230 * c };
  const sr = { x: 600 + 150 * c, y: sl.y };
  const kendali = 700 + 340 * c;
  const kerucut = `M200 ${TANAH} L${sl.x} ${sl.y} Q540 ${kendali} ${sr.x} ${sr.y} L880 ${TANAH} Z`;
  const e = (f - ledak) / 48;
  const kecil = naik(f, tumbuh, 16);

  return (
    <>
      <Judul teks="Jawaban geologi" sorot="geologi" />
      <Kanvas>
        <path d={`M60 ${TANAH} H1020`} stroke={KAPUR.abu} strokeWidth={8} strokeLinecap="round" fill="none" />
        <g transform={`translate(${getar} 0)`}>
          <g transform={`translate(0 ${TANAH}) scale(1 ${g}) translate(0 ${-TANAH})`}>
            <path d={kerucut} stroke={KAPUR.es} strokeWidth={9} strokeLinejoin="round" fill={ISI} vectorEffect="non-scaling-stroke" />
          </g>
        </g>
        {e > 0 && e < 1.3
          ? [-1, 0, 1].map((i) => {
              const l = 120 * Math.min(1, e * 3);
              return <line key={i} x1={540 + i * 50} y1={690} x2={540 + i * 90} y2={690 - l} stroke={KAPUR.orange} strokeWidth={9} strokeLinecap="round" opacity={e > 0.9 ? 1 - (e - 0.9) / 0.4 : 1} />;
            })
          : null}
        {[0, 1, 2].map((i) => {
          const t = naik(f, ledak + i * 8, 40);
          if (t <= 0 || t >= 1) return null;
          return <circle key={i} cx={540 + (i - 1) * 70} cy={680 - t * 260} r={30 + t * 50} fill={KAPUR.debuIsi} fillOpacity={0.5 * (1 - t)} stroke={KAPUR.abu} strokeWidth={6} opacity={1 - t} />;
        })}
        <g transform={`translate(540 985) scale(1 ${kecil})`}>
          <path d="M-65 0 L0 -110 L65 0 Z" stroke={KAPUR.gold} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
        </g>
      </Kanvas>
      <Label teks="Gunung Sunda" x={540} y={620} at={sunda + 8} size={54} lebar={560} />
      <Label teks="kaldera" x={210} y={870} at={kaldera} size={50} lebar={260} warna={KAPUR.es} />
      <Label teks="Tangkuban Parahu" x={540} y={1300} at={tumbuh + 14} size={56} lebar={760} warna={KAPUR.gold} />
    </>
  );
};
