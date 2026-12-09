import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const ukur = at("Berapa");
  const tinggi = at("sebenarnya");
  const panjang = interpolate(frame, [ukur, ukur + 22, tinggi, tinggi + 20], [0, 340, 340, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const puncakY = 1120 - panjang;

  return (
    <>
      <Teks text="Berapa tinggi Nabi Adam?" sorot="Nabi Adam" size={96} top={250} />
      <Kanvas>
        {/* Garis alas */}
        <Garis d="M190 1120 L890 1120" mulai={ukur} lama={14} warna={KAPUR.chalk} tebal={8} />

        {/* Tiang ukur vertikal di kiri */}
        <Garis d={`M235 1120 L235 ${puncakY}`} mulai={ukur} lama={20} warna={KAPUR.gold} tebal={9} />
        <Pop at={tinggi + 8} durasi={10}>
          <path
            d={`M219 ${puncakY + 20} L235 ${puncakY} L251 ${puncakY + 20}`}
            fill="none"
            stroke={KAPUR.gold}
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Pop>
        {Array.from({ length: 8 }, (_, i) => {
          const y = 1055 - i * 66;
          return <Garis key={y} d={`M${i % 2 === 0 ? 204 : 214} ${y} L235 ${y}`} mulai={ukur + 4 + i * 2} lama={6} tebal={6} />;
        })}

        {/* Karakter manusia berbusana Arab (tinggi 60 hasta: y = 600..1120) */}
        <Garis
          d="M372 622 C372 598 418 598 418 622 L426 672 L364 672 Z"
          mulai={ukur + 2}
          lama={14}
          warna={KAPUR.gold}
          tebal={7}
          isi="rgba(245, 200, 90, 0.10)"
        />
        <Garis d="M373 616 L417 616" mulai={ukur + 6} lama={8} warna={KAPUR.chalk} tebal={6} />
        <Garis d="M380 636 C380 656 410 656 410 636" mulai={ukur + 6} lama={10} warna={KAPUR.chalk} tebal={5} />
        <Garis
          d="M364 674 L334 736 L342 868 L360 868 L362 752 L352 1120 L438 1120 L428 752 L430 868 L448 868 L456 736 L426 674 Z"
          mulai={ukur + 4}
          lama={20}
          warna={KAPUR.chalk}
          tebal={7}
          isi="rgba(242, 240, 232, 0.08)"
        />
        <Garis d="M235 600 L435 600" mulai={tinggi + 2} lama={10} warna={KAPUR.gold} tebal={4} />

        {/* Karakter manusia modern di tinggi sekarang (y = 1046..1120) */}
        <Garis d="M542 1054 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0" mulai={ukur + 10} lama={8} warna={KAPUR.chalk} tebal={5} />
        <Garis
          d="M539 1066 L563 1066 L567 1092 L560 1092 L559 1120 M543 1120 L542 1092 L535 1092 Z M551 1094 L551 1120"
          mulai={ukur + 12}
          lama={10}
          warna={KAPUR.chalk}
          tebal={5}
        />
      </Kanvas>

      <Label teks="60" x={745} y={760} at={ukur + 4} size={170} warna={KAPUR.gold} lebar={300} />
      <Label teks="hasta" x={745} y={885} at={ukur + 8} size={58} warna={KAPUR.chalk} lebar={280} />
      <Label teks="?" x={745} y={610} at={tinggi} size={108} warna={KAPUR.gold} lebar={160} />
      <Label teks="sekarang" x={551} y={1012} at={tinggi} size={34} warna={KAPUR.chalk} lebar={180} />
      <Label teks="satuan panjang" x={540} y={1210} at={tinggi + 8} size={48} lebar={600} />
    </>
  );
};
