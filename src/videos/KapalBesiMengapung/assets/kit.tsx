import type React from "react";
import { useCurrentFrame } from "remotion";
import { Arsir } from "../../../dark-chalk/Arsir";
import { Garis } from "../../../dark-chalk/Garis";
import { usePatah } from "../../../dark-chalk/gerak";
import { KAPUR } from "../../../dark-chalk/palette";

export const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const WY = 960;

// Keping besi padat berarsir diagonal. `partikel` menampilkan kisi titik rapat untuk kontras massa jenis.
export const KepingBesi: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w?: number;
  readonly h?: number;
  readonly miring?: number;
  readonly mulai?: number;
  readonly warna?: string;
  readonly partikel?: boolean;
}> = ({ x, y, w = 120, h = 120, miring = 0, mulai = 0, warna = KAPUR.abu, partikel = false }) => {
  const hw = w / 2;
  const hh = h / 2;
  const kotak = `M${-hw} ${-hh} L${hw} ${-hh} L${hw} ${hh} L${-hw} ${hh} Z`;
  const kisi = [-0.6, -0.2, 0.2, 0.6];
  return (
    <g transform={`translate(${x} ${y}) rotate(${miring})`}>
      <Garis kasar={1} d={kotak} mulai={mulai} lama={14} warna={warna} tebal={7} isi="rgba(169, 173, 185, 0.30)" />
      <Arsir d={kotak} jarak={15} warna={warna} tebal={3} mulai={mulai + 6} lama={14} opacity={0.55} />
      {partikel
        ? kisi.flatMap((kx) =>
            kisi.map((ky) => (
              <circle key={`${kx}-${ky}`} cx={kx * hw * 0.78} cy={ky * hh * 0.78} r={4.5} fill={KAPUR.chalk} opacity={0.9} />
            )),
          )
        : null}
      <Garis kasar={0.7} d={`M${-hw + 16} ${-hh + 16} L${hw - 16} ${-hh + 16}`} mulai={mulai + 8} lama={10} warna={KAPUR.chalk} tebal={4} />
    </g>
  );
};

// Kubus volume air seukuran keping besi. `partikel` menampilkan titik renggang untuk kontras massa jenis.
export const KubusAir: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w?: number;
  readonly h?: number;
  readonly mulai?: number;
  readonly partikel?: boolean;
}> = ({ x, y, w = 160, h = 160, mulai = 0, partikel = false }) => {
  const hw = w / 2;
  const hh = h / 2;
  const kotak = `M${-hw} ${-hh} L${hw} ${-hh} L${hw} ${hh} L${-hw} ${hh} Z`;
  const ombak = `M${-hw + 8} ${-hh + 26} Q${-hw / 2} ${-hh + 14} 0 ${-hh + 26} T${hw - 8} ${-hh + 26}`;
  const renggang = [-0.4, 0.4];
  return (
    <g transform={`translate(${x} ${y})`}>
      <Garis kasar={1} d={kotak} mulai={mulai} lama={14} warna={KAPUR.es} tebal={7} isi={KAPUR.airIsi} />
      <Garis kasar={0.8} d={ombak} mulai={mulai + 6} lama={10} warna={KAPUR.es} tebal={4} />
      {partikel
        ? renggang.flatMap((kx) =>
            renggang.map((ky) => (
              <circle key={`${kx}-${ky}`} cx={kx * hw * 0.7} cy={ky * hh * 0.65 + 10} r={4.5} fill={KAPUR.es} opacity={0.85} />
            )),
          )
        : null}
    </g>
  );
};

// Kapal besi bergaya kapur. Mode `potongan` membuka lambung untuk memperlihatkan kulit besi dan rongga udara.
export const KapalKapur: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly miring?: number;
  readonly mulai?: number;
  readonly potongan?: boolean;
  readonly nyala?: number;
}> = ({ x, y, s = 1, miring = 0, mulai = 0, potongan = false, nyala = 0 }) => {
  const fPatah = usePatah();
  const asapY = Math.sin(fPatah / 6) * 5;
  const lambung = "M-185 -10 L185 -10 L145 78 L-145 78 Z";
  const rongga = "M-142 4 L142 4 L118 62 L-118 62 Z";
  const kabin = "M-85 -10 L-85 -62 L45 -62 L75 -10 Z";
  const cerobong = "M-48 -62 L-48 -106 L-12 -106 L-12 -62 Z";

  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${miring})`}>
      {/* Lambung kapal */}
      <Garis
        kasar={1}
        d={lambung}
        mulai={mulai}
        lama={18}
        warna={KAPUR.chalk}
        tebal={potongan ? 9 : 7}
        isi={potongan ? "rgba(169, 173, 185, 0.42)" : "rgba(169, 173, 185, 0.22)"}
      />
      {!potongan ? (
        <Garis kasar={0.7} d="M-164 34 L164 34" mulai={mulai + 8} lama={12} warna={KAPUR.gold} tebal={5} />
      ) : (
        <>
          <path d={rongga} fill={`rgba(158, 216, 240, ${(0.28 + nyala * 0.34).toFixed(2)})`} />
          <Garis kasar={0.9} d={rongga} mulai={mulai} lama={12} warna={nyala > 0.2 ? KAPUR.gold : KAPUR.es} tebal={5} />
          {/* Simbol gelembung udara di dalam rongga */}
          {[-84, -30, 26, 82].map((ux, idx) => (
            <circle
              key={ux}
              cx={ux}
              cy={34 + (idx % 2 === 0 ? -5 : 6)}
              r={idx % 2 === 0 ? 9 : 6.5}
              fill="none"
              stroke={nyala > 0.2 ? KAPUR.gold : KAPUR.es}
              strokeWidth={4}
              opacity={0.55 + nyala * 0.45}
            />
          ))}
        </>
      )}
      {/* Kabin dan jendela */}
      <Garis kasar={0.9} d={kabin} mulai={mulai + 4} lama={14} warna={KAPUR.chalk} tebal={6} isi="rgba(0, 0, 0, 0.14)" />
      {[-52, -16, 20].map((jx) => (
        <circle key={jx} cx={jx} cy={-36} r={9} fill="none" stroke={KAPUR.gold} strokeWidth={4} />
      ))}
      {/* Cerobong dan kepulan asap kapur */}
      <Garis kasar={0.8} d={cerobong} mulai={mulai + 8} lama={10} warna={KAPUR.orange} tebal={6} isi="rgba(237, 120, 83, 0.28)" />
      <g transform={`translate(0 ${asapY})`} opacity={0.7}>
        <circle cx={-30} cy={-128} r={10} fill="none" stroke={KAPUR.abu} strokeWidth={4} />
        <circle cx={-12} cy={-152} r={14} fill="none" stroke={KAPUR.abu} strokeWidth={4} />
      </g>
    </g>
  );
};

// Permukaan air laut selebar layar (0..1080). `geser` (0..1) mengangkat tonjolan air tergeser di sisi lambung kapal.
export const GelombangAir: React.FC<{
  readonly y?: number;
  readonly bawah?: number;
  readonly mulai?: number;
  readonly geser?: number;
}> = ({ y = WY, bawah = 1320, mulai = 0, geser = 0 }) => {
  const frame = useCurrentFrame();
  const titik = Array.from({ length: 28 }, (_, i) => {
    const px = i * 40;
    const dorongKiri = Math.exp(-Math.pow((px - 320) / 70, 2));
    const dorongKanan = Math.exp(-Math.pow((px - 760) / 70, 2));
    const naik = geser * 28 * (dorongKiri + dorongKanan);
    const py = y + Math.sin(frame / 10 + i * 0.7) * 6 - naik;
    return `${px.toFixed(1)} ${py.toFixed(1)}`;
  });
  const isi = `M${titik.join(" L")} L1080 ${bawah} L0 ${bawah} Z`;
  return (
    <g>
      <path d={isi} fill={KAPUR.airIsi} />
      <path d={`M${titik.join(" L")}`} fill="none" stroke={KAPUR.es} strokeWidth={6} strokeLinecap="round" opacity={0.95} />
      <Garis kasar={0.7} d={`M40 ${y + 68} Q290 ${y + 52} 540 ${y + 68} T1040 ${y + 68}`} mulai={mulai} lama={18} warna={KAPUR.es} tebal={3} />
    </g>
  );
};

// Percikan air kapur saat benda menembus permukaan air (`progres` 0..1).
export const CipratanAir: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly progres: number;
}> = ({ x, y, progres }) => {
  if (progres <= 0.02 || progres >= 0.98) return null;
  const op = Math.sin(progres * Math.PI);
  const dx = 22 + progres * 42;
  const dy = progres * 38;
  return (
    <g transform={`translate(${x} ${y})`} stroke={KAPUR.es} strokeWidth={5} strokeLinecap="round" fill="none" opacity={op}>
      <path d={`M-12 0 Q${-dx * 0.7} ${-dy - 24} ${-dx} ${-dy + 6}`} />
      <path d={`M12 0 Q${dx * 0.7} ${-dy - 24} ${dx} ${-dy + 6}`} />
      <circle cx={-dx * 0.65} cy={-dy - 14} r={3.5} fill={KAPUR.es} stroke="none" />
      <circle cx={dx * 0.65} cy={-dy - 14} r={3.5} fill={KAPUR.es} stroke="none" />
    </g>
  );
};

// Gelembung udara naik ke permukaan saat benda tenggelam atau lambung bocor (`progres` 0..1).
export const GelembungNaik: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly progres: number;
}> = ({ x, y, progres }) => {
  if (progres <= 0.02) return null;
  const daftar = [
    { dx: -16, dy: -20 - progres * 55, r: 5 },
    { dx: 12, dy: -45 - progres * 75, r: 7 },
    { dx: -4, dy: -75 - progres * 90, r: 4.5 },
  ];
  return (
    <g transform={`translate(${x} ${y})`} stroke={KAPUR.es} strokeWidth={3.5} fill="none" opacity={Math.min(1, progres * 1.4)}>
      {daftar.map((g, i) => (
        <circle key={i} cx={g.dx} cy={g.dy} r={g.r} />
      ))}
    </g>
  );
};

// Panah gaya apung mengarah ke atas, tumbuh dari pangkal bawah sesuai `tinggi` (0..1).
export const PanahAtas: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly tinggi: number;
  readonly panjang?: number;
  readonly warna?: string;
}> = ({ x, y, tinggi, panjang = 150, warna = KAPUR.gold }) => {
  if (tinggi <= 0.02) return null;
  const h = panjang * tinggi;
  const kepala = Math.min(26, h * 0.45);
  return (
    <g transform={`translate(${x} ${y})`} stroke={warna} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <line x1={0} y1={0} x2={0} y2={-h} />
      <path d={`M${-kepala * 0.8} ${-h + kepala} L0 ${-h} L${kepala * 0.8} ${-h + kepala}`} />
    </g>
  );
};

// Timbangan setimbang bergaya kapur dengan piringan di kedua sisi; `miring` dalam derajat.
export const TimbanganKapur: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly miring?: number;
  readonly mulai?: number;
}> = ({ x, y, miring = 0, mulai = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${miring})`}>
      <Garis kasar={1} d="M-310 0 L310 0" mulai={mulai} lama={14} warna={KAPUR.gold} tebal={8} />
      <Garis kasar={0.8} d="M-350 -14 L-170 -14" mulai={mulai + 4} lama={10} warna={KAPUR.chalk} tebal={5} />
      <Garis kasar={0.8} d="M170 -14 L350 -14" mulai={mulai + 4} lama={10} warna={KAPUR.chalk} tebal={5} />
    </g>
    <Garis kasar={1} d="M-46 110 L0 10 L46 110 Z" mulai={mulai + 4} lama={14} warna={KAPUR.chalk} tebal={7} />
    <Garis kasar={0.8} d="M-110 112 L110 112" mulai={mulai + 6} lama={10} warna={KAPUR.chalk} tebal={7} />
  </g>
);

// Retakan lambung dan aliran air masuk untuk scene CTA.
export const RetakAir: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly masuk: number;
}> = ({ x, y, masuk }) => {
  if (masuk <= 0.02) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={masuk}>
      <path d="M-18 -24 L4 -6 L-10 12 L12 32" fill="none" stroke={KAPUR.orange} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 -10 Q40 -26 68 -10" fill="none" stroke={KAPUR.es} strokeWidth={5} strokeLinecap="round" />
      <path d="M14 8 Q46 -4 76 12" fill="none" stroke={KAPUR.es} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
