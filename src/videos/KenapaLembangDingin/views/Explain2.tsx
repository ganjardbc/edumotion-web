import type React from "react";
import { useCurrentFrame } from "remotion";
import { maju } from "../../../dark-chalk/Kanvas";
import { Molekul } from "../../../dark-chalk/objek/Molekul";
import { Termometer } from "../../../dark-chalk/objek/Purba";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const Udara: React.FC<{ readonly x: number; readonly y: number; readonly mengembang: number }> = ({ x, y, mengembang }) => {
  const frame = useCurrentFrame();
  const j = 50 + 55 * maju(frame, mengembang, 30);
  return (
    <>
      {[-1, 0, 1].map((a) => [-1, 1].map((b) => <Molekul key={`${a}${b}`} x={x + a * j} y={y + b * j * 0.55} r={18} rot={a * 20 + b * 30} />))}
    </>
  );
};

// Explain2: sebab = udara merenggang (tekanan kecil, mengembang); akibat = termometer turun.
export const Explain2: React.FC<SceneProps> = ({ at }) => (
  <SebabAkibat
    judul="Makin tinggi, makin dingin"
    sorotJudul="dingin"
    renggang
    sebab={{ teks: "Tekanan udara kecil", at: at("tekanan"), gambar: (k) => <Udara x={k.x} y={k.y} mengembang={at("mengembang")} /> }}
    akibat={{ teks: "Suhu turun", at: at("suhunya"), gambar: (k) => <Termometer cx={k.x} cy={k.y} tinggi={200} level={0.3} mulai={at("suhunya")} /> }}
  />
);
