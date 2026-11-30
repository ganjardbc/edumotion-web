import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { patah } from "../../../dark-chalk/gerak";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const naik = (v: number, dari: number, lama: number): number => Math.min(1, Math.max(0, (v - dari) / lama));
// Tampak samping sepanjang sungai, berpusat di x=540 (isi membentang x 150–930): lereng turun ke kanan, lalu dataran.
const LERENG = (x: number): number => 840 + (x - 150) * (220 / 600);
const ALIRAN = "M150 840 L750 1060 L930 1060";
const TANAH = "M150 840 L750 1060 L930 1060 L930 1130 L150 1130 Z";
const TUMPUKAN = "M750 1060 L790 940 L850 900 L910 980 L930 1060 Z";
// Titik jatuh tiap batu (y) = permukaan tumpukan di x-nya, supaya batu berhenti di atas tumpukan, bukan menembusnya.
const BATU_AKHIR = [930, 905, 885, 915, 965];
const BATU = "M-14 0 L-4 -14 L12 -8 L14 8 L-6 14 Z";

// Explain3 (gerak patah-patah, tampak samping): sungai mengalir menuruni lereng (garis putus bergeser); batu-batu letusan jatuh dan
// menumpuk menutup sungai saat "membendung"; air naik di belakang tumpukan dan menggenang membentuk danau saat "menggenang".
export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const f = patah(frame);
  const letusan = at("letusan");
  const bendung = at("membendung");
  const genang = at("menggenang");
  const d = naik(f, letusan + 10, bendung + 20 - (letusan + 10));
  const p = naik(f, genang, 45);
  // Permukaan air berhenti di bawah puncak tumpukan (y 900) dan menempel ke sisi kiri tumpukan (tidak masuk ke bawahnya).
  const yAir = 1050 - 110 * p;
  const xAir = 150 + (yAir - 840) / (220 / 600);
  const xSisi = 750 + ((1060 - yAir) / 120) * 40;
  const air = `M${xAir} ${yAir} L${xSisi} ${yAir} L750 1060 Z`;
  return (
    <>
      <Judul teks="Danau purba" sorot="purba" />
      <Kanvas>
        <Garis kasar={1} d={TANAH} mulai={4} lama={28} warna={KAPUR.coklat} tebal={8} isi="rgba(185, 138, 90, 0.16)" />
        {frame > 20 && d < 1 ? <path d={ALIRAN} stroke={KAPUR.es} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30 36" strokeDashoffset={-f * 3.5} fill="none" /> : null}
        {p > 0 ? <path d={air} fill={KAPUR.airIsi} stroke={KAPUR.es} strokeWidth={8} strokeLinejoin="round" /> : null}
        {p >= 1 ? <path d={`M${xAir + 170} ${yAir + 28} q18 -12 36 0 t36 0 M${xAir + 250} ${yAir + 62} q18 -12 36 0 t36 0`} stroke={KAPUR.es} strokeWidth={6} strokeLinecap="round" fill="none" /> : null}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = naik(f, letusan + i * 5, 14);
          if (t <= 0 || t >= 1) return null;
          return <path key={i} d={BATU} transform={`translate(${790 + i * 30} ${720 + t * (BATU_AKHIR[i] - 720)}) rotate(${t * 200 + i * 40})`} fill="rgba(185, 138, 90, 0.5)" stroke={KAPUR.coklat} strokeWidth={7} strokeLinejoin="round" />;
        })}
        <g transform={`translate(0 1060) scale(1 ${d}) translate(0 -1060)`}>
          <path d={TUMPUKAN} stroke={KAPUR.coklat} strokeWidth={8} strokeLinejoin="round" fill="rgba(185, 138, 90, 0.5)" vectorEffect="non-scaling-stroke" />
        </g>
      </Kanvas>
      <Label teks="Citarum" x={300} y={LERENG(300) - 110} at={20} size={52} lebar={300} warna={KAPUR.es} />
      <Label teks="batu letusan" x={800} y={822} at={letusan} size={50} lebar={300} warna={KAPUR.coklat} />
      <Label teks="Danau Bandung purba" x={540} y={1260} at={genang + 24} size={58} lebar={760} warna={KAPUR.gold} />
    </>
  );
};
