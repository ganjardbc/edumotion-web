import type React from "react";
import { interpolate } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { usePatah } from "../../../dark-chalk/gerak";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { GelasAir } from "../../../dark-chalk/objek/Gelas";
import { KubusEs } from "../../../dark-chalk/objek/KubusEs";
import { Termometer } from "../../../dark-chalk/objek/Purba";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain1: membandingkan air panas yang harus turun suhu dulu (dengan panah turun & garis target) vs air dingin.
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const fPatah = usePatah();
  const turun = at("turun");
  const lambat = at("lebih lambat");
  const levelPanas = interpolate(fPatah, [turun, lambat + 12], [0.92, 0.28], CLAMP);

  return (
    <Bandingkan
      judul="Air panas turun suhu dulu"
      sorotJudul="suhu"
      kiri={{
        teks: "panas",
        at: 4,
        gambar: ({ x, y }) => {
          // Posisi batas suhu dingin pada termometer (level = 0.28, tinggi = 270)
          const batasY = y + 35 + 105 - 200 * 0.28;
          return (
            <>
              <Ikon nama="flame" cx={x - 65} cy={y - 135} size={70} mulai={6} warna={KAPUR.orange} tebal={6} />
              <Termometer cx={x - 65} cy={y + 35} tinggi={270} level={levelPanas} mulai={4} warna={KAPUR.orange} />
              {/* Panah turun suhu */}
              <Garis kasar={1} d={`M${x - 120} ${y - 60} L${x - 120} ${y + 60}`} mulai={turun} lama={12} warna={KAPUR.gold} tebal={6} />
              <Garis kasar={1} d={`M${x - 134} ${y + 42} L${x - 120} ${y + 62} L${x - 106} ${y + 42}`} mulai={turun + 8} lama={8} warna={KAPUR.gold} tebal={6} />
              {/* Garis target batas suhu dingin */}
              <line x1={x - 105} y1={batasY} x2={x - 25} y2={batasY} stroke={KAPUR.es} strokeWidth={4} strokeDasharray="8 8" />
              <GelasAir x={x + 65} y={y + 165} lebar={140} tinggi={190} isi={0.7} mulai={8} warnaAir={KAPUR.orange} />
            </>
          );
        },
      }}
      kanan={{
        teks: "dingin",
        at: lambat,
        gambar: ({ x, y }) => {
          const batasY = y + 35 + 105 - 200 * 0.28;
          return (
            <>
              <Ikon nama="snowflake" cx={x - 65} cy={y - 135} size={70} mulai={lambat} warna={KAPUR.es} tebal={6} />
              <Termometer cx={x - 65} cy={y + 35} tinggi={270} level={0.28} mulai={lambat} warna={KAPUR.es} />
              <line x1={x - 105} y1={batasY} x2={x - 25} y2={batasY} stroke={KAPUR.es} strokeWidth={4} strokeDasharray="8 8" />
              <GelasAir x={x + 65} y={y + 165} lebar={140} tinggi={190} isi={0.7} mulai={lambat + 4} warnaAir={KAPUR.airIsi}>
                <KubusEs cx={x + 65} cy={y + 105} size={56} mulai={lambat + 6} />
              </GelasAir>
            </>
          );
        },
      }}
    />
  );
};
