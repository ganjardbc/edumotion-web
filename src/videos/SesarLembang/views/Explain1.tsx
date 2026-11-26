import type React from "react";
import { PenampangTanah } from "../../../dark-chalk/objek/Gempa";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain1: sebab = retakan di kerak; akibat = dua sisi bergeser.
export const Explain1: React.FC<SceneProps> = ({ at }) => (
  <SebabAkibat
    judul="Sesar itu retakan"
    sorotJudul="retakan"
    renggang
    sebab={{ teks: "Retakan di kerak bumi", at: at("retakan"), gambar: (k) => <PenampangTanah cx={k.x} cy={k.y} size={300} rumah={false} geser={false} mulai={at("retakan")} retak={at("retakan") + 8} /> }}
    akibat={{ teks: "Dua sisi bergeser", at: at("bergeser"), gambar: (k) => <PenampangTanah cx={k.x} cy={k.y} size={300} rumah={false} mulai={at("bergeser")} retak={at("bergeser") + 8} geserPx={44} /> }}
  />
);
