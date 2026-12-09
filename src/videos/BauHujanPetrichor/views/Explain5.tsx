import type React from "react";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { HidungKapur, OtakMemori } from "../assets/kit";

export const Explain5: React.FC<SceneProps> = ({ at }) => {
  const otakAt = at("Di otak");
  const memoriAt = at("memori");
  return (
    <SebabAkibat
      judul="Terhubung ke memori"
      sorotJudul="memori"
      cepat
      sebab={{
        teks: "penciuman",
        at: otakAt,
        gambar: ({ x, y }) => <HidungKapur x={x + 20} y={y} size={0.95} mulai={otakAt} />,
      }}
      akibat={{
        teks: "pusat memori",
        at: memoriAt,
        gambar: ({ x, y }) => <OtakMemori x={x} y={y} size={1.05} nyala mulai={memoriAt} />,
      }}
    />
  );
};
