import type React from "react";
import { useCurrentFrame } from "remotion";
import { FotoPin } from "../../../dark-chalk/FotoPin";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Kanvas, maju, Pop } from "../../../dark-chalk/Kanvas";
import { Termometer } from "../../../dark-chalk/objek/Purba";
import { Judul } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";

// Hook: foto Bandung dilihat dari Lembang ditempel saat "Lembang"; termometer kecil turun saat "dingin", kepingan salju muncul.
export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const dingin = at("dingin");
  const level = 0.85 - 0.55 * maju(frame, dingin, 30);
  return (
    <>
      <Judul teks="Kenapa Lembang dingin?" sorot="dingin" />
      <FotoPin berkas="KenapaLembangDingin/bandung-dari-lembang.webp" cx={430} cy={940} lebar={700} rasio={0.563} mulai={Math.max(at("Lembang") - 6, 2)} />
    <Kanvas>
        <Termometer cx={860} cy={940} tinggi={420} level={level} mulai={6} />
        <Pop at={dingin}>
          <Ikon nama="snowflake" cx={560} cy={590} size={140} mulai={dingin} warna={KAPUR.es} />
        </Pop>
      </Kanvas>
    </>
  );
};
