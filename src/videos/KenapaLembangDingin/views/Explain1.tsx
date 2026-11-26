import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Bandingkan, PANEL } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";

const DASAR = PANEL.atas + PANEL.tinggi - 90;

// Explain1: dua bukit sebanding; Lembang tinggi, Bandung rendah, satu garis dasar yang sama.
export const Explain1: React.FC<SceneProps> = ({ at }) => (
  <Bandingkan
    judul="Lembang lebih tinggi"
    sorotJudul="tinggi"
    kiri={{ teks: "Lembang >1.300 m", at: at("Lembang"), gambar: ({ x }) => <Garis kasar={1} d={`M${x - 150} ${DASAR} L${x - 30} ${DASAR - 330} L${x + 20} ${DASAR - 300} L${x + 150} ${DASAR}`} mulai={at("Lembang")} lama={24} warna={KAPUR.es} isi={KAPUR.esIsi} /> }}
    kanan={{ teks: "Bandung <800 m", at: at("Bandung"), gambar: ({ x }) => <Garis kasar={1} d={`M${x - 150} ${DASAR} Q${x} ${DASAR - 130} ${x + 150} ${DASAR}`} mulai={at("Bandung")} lama={24} warna={KAPUR.orange} isi="rgba(237, 120, 83, 0.18)" /> }}
  />
);
