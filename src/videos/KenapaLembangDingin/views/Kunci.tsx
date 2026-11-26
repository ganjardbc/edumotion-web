import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { maju } from "../../../dark-chalk/Kanvas";
import { Termometer } from "../../../dark-chalk/objek/Purba";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";

const Isi: React.FC<{ readonly seribu: number; readonly enam: number }> = ({ seribu, enam }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Garis kasar={1} d="M260 1060 L360 1060 L360 960 L460 960 L460 860 L560 860 L560 760 L660 760" mulai={seribu} lama={24} warna={KAPUR.es} tebal={10} />
      <Termometer cx={820} cy={880} tinggi={440} level={0.85 - 0.5 * maju(frame, enam, 30)} mulai={8} />
    </>
  );
};

// Kunci: tangga naik saat "seribu"; termometer besar turun saat "enam".
export const Kunci: React.FC<SceneProps> = ({ at }) => (
  <KunciPola judul="Naik seribu meter, enam derajat" sorotJudul="enam" keterangan="Suhu turun sekitar 6°C" keteranganAt={at("suhu")} gambar={<Isi seribu={at("seribu")} enam={at("enam")} />} />
);
