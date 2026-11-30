import { useCurrentFrame } from "remotion";

// Gerak patah-patah (diputuskan Ganjar, 30 Nov 2026): tokoh dan benda bergerak "per 3 frame" (sekitar 10 gambar per detik)
// seperti animasi tangan, bukan mulus tiap frame. Pakai `patah(frame)` untuk nilai yang menggerakkan tokoh dan benda;
// garis yang digambar bertahap (Garis) tetap memakai frame biasa.
export const LANGKAH = 3;
export const patah = (frame: number, langkah: number = LANGKAH): number => Math.floor(frame / langkah) * langkah;
export const usePatah = (langkah: number = LANGKAH): number => patah(useCurrentFrame(), langkah);
