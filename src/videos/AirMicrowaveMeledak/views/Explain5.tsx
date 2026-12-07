import type React from "react";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { GelasAir, Sendok } from "../assets/kit";

export const Explain5: React.FC<SceneProps> = ({ at }) => {
  const sendokAt = at("sendok");
  const pecahAt = at("pecah");
  return (
    <Langkah
      judul="Begitu tersentuh sendok"
      sorotJudul="sendok"
      butir={[
        { teks: "sendok masuk", at: sendokAt, gambar: ({ x, y }) => <Sendok x={x} y={y + 10} size={0.55} mulai={sendokAt} /> },
        { teks: "gelembung pecah", at: pecahAt, gambar: ({ x, y }) => <GelasAir x={x} y={y + 15} size={0.55} boil={1} mulai={pecahAt} /> },
        { teks: "air menyembur", at: pecahAt + 8, gambar: ({ x, y }) => <GelasAir x={x} y={y + 25} size={0.52} sembur mulai={pecahAt + 8} /> },
      ]}
    />
  );
};
