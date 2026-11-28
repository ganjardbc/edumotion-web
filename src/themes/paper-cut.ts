import { KOTAK, TANGGA } from "../paper-cut/palette";
import { edumotion } from "./edumotion";
import type { Theme } from "./types";

// Tema Paper-cut Lightbox: kotak lampu gelap berisi lembar kertas potong. Turunan edumotion (font Nunito);
// hanya warna yang diganti. Caption: huruf krem hangat berkontur gelap, kata yang diucapkan berwarna cahaya.
export const paperCut: Theme = {
  ...edumotion,
  colors: {
    ...edumotion.colors,
    canvas: KOTAK.gelap,
    surface: TANGGA.malam.langit,
    ink: KOTAK.gelap,
    muted: "rgba(255, 241, 214, 0.7)",
    border: "rgba(255, 241, 214, 0.25)",
    line: "rgba(255, 241, 214, 0.25)",
    primary: TANGGA.malam.cahaya,
    onPrimary: KOTAK.gelap,
    accent: TANGGA.malam.cahaya,
    onAccent: KOTAK.gelap,
    danger: KOTAK.aksen,
    success: TANGGA.malam.jauh,
    ground: KOTAK.gelap,
    groundText: KOTAK.teks,
    groundTextMuted: "rgba(255, 241, 214, 0.75)",
    groundEmphasis: TANGGA.malam.cahaya,
  },
  handle: "@dipapantulis",
};
