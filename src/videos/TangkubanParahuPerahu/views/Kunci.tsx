import type React from "react";
import { FotoPin } from "../../../dark-chalk/FotoPin";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Kunci (layar penuh): foto kawah Tangkuban Parahu ditempel saat "Letusan"; judul memuat tahun 2019.
export const Kunci: React.FC<SceneProps> = ({ at }) => (
  <>
    <KunciPola judul="Terakhir meletus 2019" sorotJudul="2019" keterangan="Masih hidup" keteranganAt={at("tahun")} gambar={<g />} />
    <FotoPin berkas="TangkubanParahuPerahu/kawah.webp" cx={540} cy={900} lebar={640} rasio={0.75} miring={2} mulai={Math.max(at("Letusan") - 6, 10)} />
  </>
);
