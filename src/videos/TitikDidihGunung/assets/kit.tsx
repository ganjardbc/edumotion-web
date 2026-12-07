import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Pop } from "../../../dark-chalk/Kanvas";
import { KAPUR } from "../../../dark-chalk/palette";

// Props kapur khusus video TitikDidihGunung; koordinat pusat memakai kanvas 1080 × 1920.

export const Gunung: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-190 110 L-45 -115 L15 -40 L85 -135 L195 110 Z" mulai={mulai} lama={18} warna={KAPUR.chalk} tebal={8} isi={KAPUR.debuIsi} />
    <Garis d="M-78 -62 L-45 -115 L-12 -65 Q-45 -45 -78 -62 Z" mulai={mulai + 6} lama={10} warna={KAPUR.es} tebal={5} isi={KAPUR.esBeku} />
    <Garis d="M48 -78 L85 -135 L122 -72 Q85 -54 48 -78 Z" mulai={mulai + 8} lama={10} warna={KAPUR.es} tebal={5} isi={KAPUR.esBeku} />
    <Garis d="M-210 115 L210 115" mulai={mulai + 4} lama={10} warna={KAPUR.abu} tebal={6} />
  </g>
);

export const Pantai: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Garis d="M-185 85 Q-95 45 -5 80 Q85 115 185 75 L185 125 L-185 125 Z" mulai={mulai} lama={16} warna={KAPUR.coklat} tebal={7} isi={KAPUR.debuIsi} />
    <Garis d="M-185 35 Q-120 12 -55 35 Q10 58 75 35 Q130 15 185 35" mulai={mulai + 4} lama={14} warna={KAPUR.es} tebal={8} />
    <Garis d="M-165 62 Q-90 42 -20 62 Q55 82 165 56" mulai={mulai + 7} lama={12} warna={KAPUR.es} tebal={6} />
    <Garis d="M85 -95 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0" mulai={mulai + 5} lama={12} warna={KAPUR.gold} tebal={6} />
  </g>
);

const GELEMBUNG_POS = [[-45, 25], [10, 35], [48, 18], [-22, -5], [28, -12], [0, 12]] as const;

export const CerekAir: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly boil?: number;
  readonly mulai?: number;
  readonly api?: boolean;
}> = ({ x, y, size = 1, boil = 0, mulai = 0, api = true }) => {
  const frame = useCurrentFrame();
  const fase = frame * 0.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {/* Badan panci / cerek potong lintang */}
      <Garis d="M-110 -80 L-100 85 Q0 105 100 85 L110 -80" mulai={mulai} lama={16} warna={KAPUR.chalk} tebal={8} />
      <Garis d="M-125 -80 L125 -80" mulai={mulai + 3} lama={8} warna={KAPUR.chalk} tebal={7} />
      {/* Pegangan kiri */}
      <Garis d="M-108 -45 Q-148 -45 -148 -15 Q-148 15 -105 15" mulai={mulai + 4} lama={10} warna={KAPUR.abu} tebal={7} />
      {/* Permukaan dan isi air */}
      <Garis d="M-98 -18 Q-48 -28 0 -18 Q48 -8 98 -18 L94 82 Q0 100 -94 82 Z" mulai={mulai + 4} lama={12} warna={KAPUR.es} tebal={5} isi={KAPUR.airIsi} />
      {/* Gelembung mendidih */}
      {boil > 0
        ? GELEMBUNG_POS.map(([bx, by], i) => {
            const naik = ((fase + i * 1.3) % 4) * 14 * boil;
            const r = (7 + (i % 3) * 3) * Math.min(1, boil);
            return (
              <circle
                key={i}
                cx={bx + Math.sin(fase + i) * 4}
                cy={by - naik}
                r={r}
                fill={KAPUR.esIsi}
                stroke={KAPUR.es}
                strokeWidth={4}
              />
            );
          })
        : null}
      {/* Api kecil di bawah panci */}
      {api ? (
        <g>
          <Garis d="M-55 128 Q-45 102 -32 126 Q-18 96 0 128 Q18 96 32 126 Q45 102 55 128" mulai={mulai + 6} lama={10} warna={KAPUR.orange} tebal={6} />
        </g>
      ) : null}
    </g>
  );
};

export const PanahTekanan: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly arah: "bawah" | "atas";
  readonly panjang: number;
  readonly warna?: string;
  readonly mulai?: number;
  readonly tebal?: number;
}> = ({ x, y, arah, panjang, warna = KAPUR.gold, mulai = 0, tebal = 9 }) => {
  const dy = arah === "bawah" ? panjang : -panjang;
  const ujungY = y + dy;
  const kepala = arah === "bawah" ? -24 : 24;
  return (
    <g>
      <Garis kasar={1} d={`M${x} ${y} L${x} ${ujungY}`} mulai={mulai} lama={10} warna={warna} tebal={tebal} />
      <Garis
        kasar={1}
        d={`M${x - 22} ${ujungY + kepala} L${x} ${ujungY} L${x + 22} ${ujungY + kepala}`}
        mulai={mulai + 6}
        lama={8}
        warna={warna}
        tebal={tebal}
      />
    </g>
  );
};

export const PanciPresto: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number; readonly uap?: boolean }> = ({ x, y, size = 1, mulai = 0, uap = true }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    {/* Badan panci presto */}
    <Garis d="M-125 -55 L-115 95 Q0 115 115 95 L125 -55 Z" mulai={mulai} lama={16} warna={KAPUR.chalk} tebal={9} />
    {/* Tutup tebal terkunci + katup pengaman */}
    <Garis d="M-138 -55 L138 -55 L128 -88 L-128 -88 Z" mulai={mulai + 4} lama={12} warna={KAPUR.gold} tebal={8} isi="rgba(244, 185, 66, 0.16)" />
    <Garis d="M-22 -88 L-22 -122 L22 -122 L22 -88" mulai={mulai + 7} lama={8} warna={KAPUR.orange} tebal={8} />
    {/* Pegangan kiri & kanan */}
    <Garis d="M-132 -70 L-172 -70 M132 -70 L172 -70" mulai={mulai + 6} lama={8} warna={KAPUR.abu} tebal={9} />
    {/* Air di dalam */}
    <Garis d="M-112 10 Q0 2 112 10 L108 90 Q0 108 -108 90 Z" mulai={mulai + 5} lama={10} warna={KAPUR.es} tebal={5} isi={KAPUR.airIsi} />
    {/* Api */}
    <Garis d="M-55 136 Q-35 110 -18 134 Q0 105 18 134 Q35 110 55 136" mulai={mulai + 8} lama={10} warna={KAPUR.orange} tebal={6} />
    {/* Garis tekanan uap keluar katup */}
    {uap ? <Garis d="M-12 -142 Q-20 -165 -8 -182 M12 -142 Q20 -165 8 -182" mulai={mulai + 10} lama={10} warna={KAPUR.es} tebal={5} /> : null}
  </g>
);

export const TermometerAir: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly level: number;
  readonly awal?: number;
  readonly mulai?: number;
  readonly gerakMulai?: number;
  readonly size?: number;
}> = ({ x, y, level, awal = level, mulai = 0, gerakMulai, size = 1 }) => {
  const frame = useCurrentFrame();
  const mulaiGerak = gerakMulai ?? mulai;
  const suhu = interpolate(frame, [mulaiGerak, mulaiGerak + 26], [awal, level], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis
        d="M0 -145 L0 80 M-26 52 A42 42 0 1 0 26 52 L26 -145 Q0 -175 -26 -145 Z"
        mulai={mulai}
        lama={14}
        warna={KAPUR.chalk}
        tebal={8}
      />
      <Garis
        d={`M0 47 L0 ${-138 + (1 - suhu) * 175}`}
        mulai={mulai}
        lama={8}
        warna={suhu >= 0.85 ? KAPUR.orange : KAPUR.gold}
        tebal={16}
      />
      {[0, 1, 2, 3].map((i) => (
        <Garis key={i} d={`M34 ${-120 + i * 52} L56 ${-120 + i * 52}`} mulai={mulai + 3 + i} lama={4} warna={KAPUR.chalk} tebal={5} />
      ))}
    </g>
  );
};

export const CheckMarkKapur: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <Pop at={mulai}>
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M-38 4 L-10 34 L44 -32" mulai={mulai} lama={12} warna={KAPUR.daun} tebal={11} />
    </g>
  </Pop>
);

export const StarKapur: React.FC<{ readonly x: number; readonly y: number; readonly size?: number; readonly mulai?: number }> = ({ x, y, size = 1, mulai = 0 }) => (
  <Pop at={mulai}>
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Garis d="M0 -36 L10 -10 L38 -8 L16 10 L24 38 L0 22 L-24 38 L-16 10 L-38 -8 L-10 -10 Z" mulai={mulai} lama={12} warna={KAPUR.gold} tebal={6} isi="rgba(244, 185, 66, 0.25)" />
    </g>
  </Pop>
);
