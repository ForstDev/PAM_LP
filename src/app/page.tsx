import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { IssuesSection } from "@/components/sections/IssuesSection";
import { DonationTypes } from "@/components/sections/DonationTypes";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { NgoSection } from "@/components/sections/NgoSection";
// Oculto temporalmente (rebranding de MÁS). Para volver a mostrarlo, descomentar
// este import y el <FinalCta /> de abajo.
// import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WhoWeAre />
        <CatalogSection />
        <IssuesSection />
        <DonationTypes />
        <NgoSection />
        {/* <FinalCta /> */}
      </main>
      <Footer />
    </>
  );
}
