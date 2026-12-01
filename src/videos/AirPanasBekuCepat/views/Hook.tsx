import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { usePatah } from "../../../dark-chalk/gerak";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { GelasAir } from "../../../dark-chalk/objek/Gelas";
import { KubusEs } from "../../../dark-chalk/objek/KubusEs";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";

// Hook: dua gelas masuk ke kompartemen freezer di bagian atas kulkas dua pintu.
const ALAS = 990;
const TINGGI = 255;
const ISI = 0.72;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const fPatah = usePatah();
  const freezer = at("freezer");
  const beku = at("membeku");
  const sudahBeku = frame >= beku;
  const goyangUap = Math.sin(fPatah / 5) * 7;
  const esScale = interpolate(frame, [beku, beku + 14], [0, 1], CLAMP);

  return (
    <>
      <Teks text="Panas membeku duluan?" sorot="membeku" size={96} top={250} />
      <Kanvas>
        {/* Badan kulkas dua pintu muncul saat kata "freezer" */}
        <Garis
          kasar={1}
          d="M201 545 L879 545 Q915 545 915 581 L915 1224 Q915 1260 879 1260 L201 1260 Q165 1260 165 1224 L165 581 Q165 545 201 545 Z"
          mulai={freezer}
          lama={16}
          warna={KAPUR.chalk}
          tebal={7}
          isi="rgba(0, 0, 0, 0.14)"
        />
        {/* Kaki kulkas */}
        <Garis kasar={1} d="M225 1260 L225 1281 M255 1260 L255 1281" mulai={freezer + 4} lama={8} warna={KAPUR.chalk} tebal={7} />
        <Garis kasar={1} d="M825 1260 L825 1281 M855 1260 L855 1281" mulai={freezer + 4} lama={8} warna={KAPUR.chalk} tebal={7} />

        {/* Kompartemen freezer atas (terbuka) */}
        <Garis
          kasar={1}
          d="M192 573 L888 573 L888 1083 L192 1083 Z"
          mulai={freezer + 2}
          lama={14}
          warna={KAPUR.es}
          tebal={5}
          isi="rgba(158, 216, 240, 0.10)"
        />
        {/* Rak freezer di bawah gelas */}
        <Garis kasar={1} d="M204 995 L876 995" mulai={freezer + 4} lama={10} warna={KAPUR.es} tebal={4} />

        {/* Pintu kulkas bawah + pegangan vertikal */}
        <Garis kasar={1} d="M192 1103 L888 1103 L888 1237 L192 1237 Z" mulai={freezer + 6} lama={12} warna={KAPUR.chalk} tebal={5} />
        <Garis kasar={1} d="M224 1131 L224 1209" mulai={freezer + 10} lama={8} warna={KAPUR.gold} tebal={8} />

        {/* Bunga es di bagian atas freezer */}
        <Pop at={freezer}>
          <Ikon nama="snowflake" cx={540} cy={623} size={68} mulai={freezer} warna={KAPUR.es} tebal={5} />
          <Ikon nama="snowflake" cx={245} cy={623} size={46} mulai={freezer + 4} warna={KAPUR.es} tebal={5} />
          <Ikon nama="snowflake" cx={835} cy={623} size={46} mulai={freezer + 6} warna={KAPUR.es} tebal={5} />
        </Pop>

        {/* Dua gelas di dalam freezer */}
        <GelasAir x={365} y={ALAS} lebar={230} tinggi={TINGGI} isi={ISI} mulai={4} warnaAir={sudahBeku ? KAPUR.esBeku : KAPUR.orange}>
          {esScale > 0 ? <KubusEs cx={365} cy={ALAS - 85} size={90 * esScale} mulai={beku} /> : null}
        </GelasAir>

        {sudahBeku ? (
          <>
            <Garis kasar={1} d="M276 801 L310 769 L340 801 L372 763 L404 801 L436 773 L454 801" mulai={beku} lama={12} warna={KAPUR.es} tebal={5} />
            <Ikon nama="snowflake" cx={365} cy={717} size={56} mulai={beku + 4} warna={KAPUR.gold} tebal={5} />
          </>
        ) : (
          <g transform={`translate(0 ${goyangUap})`}>
            <Garis kasar={1} d="M332 717 Q320 681 336 649" mulai={10} lama={14} warna={KAPUR.orange} tebal={5} />
            <Garis kasar={1} d="M368 709 Q380 673 364 641" mulai={13} lama={14} warna={KAPUR.orange} tebal={5} />
            <Garis kasar={1} d="M402 721 Q390 685 406 653" mulai={16} lama={14} warna={KAPUR.orange} tebal={5} />
          </g>
        )}

        <GelasAir x={715} y={ALAS} lebar={230} tinggi={TINGGI} isi={ISI} mulai={10} warnaAir={KAPUR.airIsi} />
      </Kanvas>
      <Label teks="panas" x={365} y={1040} at={6} size={46} warna={KAPUR.orange} />
      <Label teks="dingin" x={715} y={1040} at={12} size={46} warna={KAPUR.es} />
    </>
  );
};
