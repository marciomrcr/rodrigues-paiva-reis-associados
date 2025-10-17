import Contato from "@/components/Contato";
import Depoimentos from "@/components/Depoimentos";
import FluxoAtendimento from "@/components/FluxoAtendimento";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Servicos from "@/components/Servicos";
import Sobre from "@/components/Sobre";
import Team from "@/components/Team";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Team />
        <FluxoAtendimento />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
