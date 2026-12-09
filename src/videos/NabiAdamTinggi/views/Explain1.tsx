import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan, Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const bukuKiri = at("Bukhari");
  const bukuKanan = at("Muslim");
  const lenganAt = at("Satu hasta");
  const sikuAt = at("siku");
  const jariAt = at("ujung jari");

  if (frame < lenganAt) {
    return (
      <>
        <Bandingkan
          judul="Dua hadis, satu ukuran"
          sorotJudul="ukuran"
          kiri={{
            teks: "Bukhari 3326",
            at: bukuKiri,
            gambar: ({ x, y }) => <Ikon nama="book" cx={x} cy={y - 45} size={180} mulai={bukuKiri} tebal={8} />,
          }}
          kanan={{
            teks: "Muslim 2841",
            at: bukuKanan,
            gambar: ({ x, y }) => <Ikon nama="book" cx={x} cy={y - 45} size={180} mulai={bukuKanan} warna={KAPUR.gold} tebal={8} />,
          }}
        />
        <Label teks="60 hasta" x={340} y={920} at={at("enam puluh")} size={54} warna={KAPUR.gold} lebar={320} />
        <Label teks="60 hasta" x={740} y={920} at={at("enam puluh")} size={54} warna={KAPUR.gold} lebar={320} />
      </>
    );
  }

  return (
    <>
      <Sorot
        judul="Hasta: siku sampai jari"
        sorotJudul="Hasta"
        lensaAt={lenganAt}
        cepat
        gambar={() => (
          <>
            <Garis
              d="M285 845 C390 820 500 805 612 790 L650 803 Q672 812 686 795 L709 759 Q721 748 733 762 L721 810 L749 774 Q763 765 774 780 L754 823 L780 798 Q795 792 803 808 L779 842 Q758 867 716 870 L650 855 C520 861 405 885 300 905 Z"
              mulai={lenganAt}
              lama={18}
              tebal={8}
              isi="rgba(242, 240, 232, 0.08)"
            />
            <Garis d="M300 845 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0" mulai={sikuAt} lama={12} warna={KAPUR.gold} tebal={8} />
            <Garis d="M328 945 L790 945 M328 927 L328 963 M790 927 L790 963" mulai={jariAt} lama={14} warna={KAPUR.gold} tebal={7} />
          </>
        )}
      />
      <Label teks="siku" x={335} y={735} at={sikuAt} size={46} warna={KAPUR.gold} lebar={180} durasi={6} />
      <Label teks="ujung jari" x={715} y={715} at={jariAt} size={46} warna={KAPUR.gold} lebar={260} durasi={6} />
      <Label teks="1 hasta" x={540} y={1020} at={jariAt} size={52} warna={KAPUR.gold} lebar={320} durasi={6} />
    </>
  );
};
