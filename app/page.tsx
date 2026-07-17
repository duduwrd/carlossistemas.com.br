import { ComoFunciona } from "@/components/site/ComoFunciona";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { NaoParaTodoMundo } from "@/components/site/NaoParaTodoMundo";
import { Oferta } from "@/components/site/Oferta";
import { Sobre } from "@/components/site/Sobre";
import { Statement } from "@/components/site/Statement";
import { WordmarkBand } from "@/components/site/WordmarkBand";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Marquee />
      <Statement />
      <Oferta />
      <ComoFunciona />
      <NaoParaTodoMundo />
      <Sobre />
      <WordmarkBand />
      {/* v2: constelação de demos (W4) quando o portfólio de prévias existir */}
    </main>
  );
}
