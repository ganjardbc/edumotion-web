import type React from "react";
import { TasSiaga } from "../../../dark-chalk/objek/Lembang";
import { Koreksi } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain4: pertanyaan "Kapan gempa terjadi?" dicoret saat "belum"; tas siaga muncul saat "bersiap".
export const Explain4: React.FC<SceneProps> = ({ at }) => (
  <Koreksi
      judul="Belum bisa diprediksi"
      salah="Kapan gempa terjadi?"
      salahAt={at("Kapan")}
      coretAt={at("belum")}
      benar={{ teks: "Bersiap", at: at("bersiap"), gambar: (k) => <TasSiaga cx={k.x} cy={k.y} size={k.size} mulai={at("bersiap")} /> }}
  />
);
