import type React from "react";
import { Termometer } from "../../../dark-chalk/objek/Purba";
import { Bandingkan } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";

// Payoff: termometer Lembang rendah (sejuk), Bandung lebih tinggi.
export const Payoff: React.FC<SceneProps> = ({ at }) => (
  <Bandingkan
    judul="Tinggi bikin sejuk"
    sorotJudul="sejuk"
    kiri={{ teks: "Lembang", at: at("Lembang"), gambar: ({ x, y }) => <Termometer cx={x} cy={y} tinggi={380} level={0.3} mulai={at("Lembang")} /> }}
    kanan={{ teks: "Bandung", at: at("Bandung"), gambar: ({ x, y }) => <Termometer cx={x} cy={y} tinggi={380} level={0.7} mulai={at("Bandung")} warna={KAPUR.orange} /> }}
  />
);
