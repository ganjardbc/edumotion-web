import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { patah } from "../../../dark-chalk/gerak";
import { DebuTanah, PerahuGerak, POSE_DIAM, poseJalan, poseMarah, poseTendang, SangkuriangGerak } from "../../../dark-chalk/objek/Tokoh";
import { GunungPerahu } from "../../../dark-chalk/objek/Tangkuban";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TANAH = 1150;
const UKURAN_PERAHU = 200;

// Explain1 (dunia legenda, kapur emas, gerak patah-patah): Sangkuriang berjalan ke perahu di lahan kosong, marah (lengan terangkat),
// menendang; perahu melayang berputar dan mendarat tertelungkup (tiang patah, debu); lalu menjadi gunung (Tangkuban Parahu).
export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const f = patah(frame);
  const marah = at("marah");
  const tendang = at("menendang");
  const menjadi = at("menjadi");
  const jalanSelesai = Math.max(24, marah - 3);
  const kontak = tendang + 8;
  const tangkuban = at("tangkuban");
  const mendarat = kontak + 54; // mendarat tertelungkup sekitar kata "terbalik"

  const x = interpolate(f, [0, jalanSelesai], [110, 330], CLAMP);
  const pose = f < jalanSelesai ? poseJalan(f) : f < tendang ? poseMarah(f - jalanSelesai) : f < tendang + 30 ? poseTendang(f - tendang) : POSE_DIAM;

  const p = interpolate(f, [kontak, mendarat], [0, 1], CLAMP);
  const s = UKURAN_PERAHU / 300;
  const hop = f > mendarat && f < mendarat + 10 ? -14 * Math.sin((Math.PI * (f - mendarat)) / 10) : 0;
  const px = 600 + 200 * p;
  const py = TANAH - 70 * s + (20 * s + 70 * s) * p - 380 * 4 * p * (1 - p) + hop;
  const hilang = interpolate(frame, [menjadi, menjadi + 10], [1, 0], CLAMP);
  const muncul = interpolate(frame, [2, 10], [0, 1], CLAMP);

  return (
    <>
      <Judul teks="Legenda: perahu jadi gunung" sorot="gunung" />
      <Kanvas>
        <Garis kasar={1} d={`M60 ${TANAH} Q540 ${TANAH + 8} 1020 ${TANAH - 4}`} mulai={0} lama={20} tebal={8} />
        <Garis kasar={0.8} d={`M160 ${TANAH + 40} l-8 -22 M160 ${TANAH + 40} l10 -26 M960 ${TANAH + 46} l-6 -20 M960 ${TANAH + 46} l12 -22`} mulai={8} lama={14} tebal={6} warna={KAPUR.daun} />
        <SangkuriangOpsi x={x} pose={pose} opacity={hilang * muncul} />
        <PerahuGerak cx={px} cy={py} size={UKURAN_PERAHU} putar={180 * p} patah={f >= mendarat} opacity={hilang * muncul} />
        <DebuTanah cx={800} cy={TANAH} f={f - mendarat} />
        {frame >= menjadi ? <GunungPerahu cx={540} cy={TANAH - 152} size={760} mulai={menjadi} warna={KAPUR.gold} /> : null}
      </Kanvas>
      <Label teks="Tangkuban Parahu" x={540} y={TANAH + 110} at={tangkuban} size={60} warna={KAPUR.gold} lebar={760} />
    </>
  );
};

const SangkuriangOpsi: React.FC<{ readonly x: number; readonly pose: ReturnType<typeof poseJalan>; readonly opacity: number }> = ({ x, pose, opacity }) => <SangkuriangGerak cx={x} cy={TANAH} tinggi={340} pose={pose} opacity={opacity} />;
