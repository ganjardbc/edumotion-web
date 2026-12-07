import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola/Judul";
import type { SceneProps } from "../../_shared/types";
import { CerekAir, PanahTekanan, TermometerAir } from "../assets/kit";

export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const uapAt = at("dorongan uap");
  const udaraAt = at("tekanan udara");
  const panasAt = at("makin panas");

  return (
    <>
      <Judul teks="Uap lawan tekanan" sorot="tekanan" />
      <Kanvas>
        <CerekAir x={460} y={960} size={1.15} boil={frame >= uapAt ? 1 : 0.25} mulai={0} />
        {frame >= uapAt ? <PanahTekanan x={420} y={910} arah="atas" panjang={130} warna={KAPUR.orange} mulai={uapAt} /> : null}
        {frame >= udaraAt ? <PanahTekanan x={515} y={640} arah="bawah" panjang={130} warna={KAPUR.es} mulai={udaraAt} /> : null}
        {frame >= udaraAt ? <Garis d="M375 775 L560 775" mulai={udaraAt} lama={10} warna={KAPUR.gold} tebal={5} /> : null}
        <TermometerAir x={810} y={920} level={0.95} awal={0.45} mulai={0} gerakMulai={panasAt} size={1.05} />
      </Kanvas>
      <Label teks="=" x={468} y={775} at={udaraAt + 4} size={46} warna={KAPUR.gold} lebar={60} />
      <Label teks="uap" x={260} y={790} at={uapAt} size={46} warna={KAPUR.orange} lebar={220} />
      <Label teks="tekanan udara" x={660} y={615} at={udaraAt} size={44} warna={KAPUR.es} lebar={340} />
    </>
  );
};
