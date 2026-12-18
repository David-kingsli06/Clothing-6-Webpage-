import { CollectionSection } from "./components/CollectionSection";
import { FashionPointSection } from "./components/FashionPointSection";
import { FooterSection } from "./components/FooterSection";
import { HeroSection } from "./components/HeroSection";
import { LookbookSection } from "./components/LookbookSection";
import { PointOfViewSection } from "./components/PointOfViewSection";
import { RevealObserver } from "./components/RevealObserver";
import { SelectedPiecesSection } from "./components/SelectedPiecesSection";
import { SimplicitySection } from "./components/SimplicitySection";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <main>
        <HeroSection />
        <CollectionSection />
        <SimplicitySection />
        <SelectedPiecesSection />
        <PointOfViewSection />
        <FashionPointSection />
        <LookbookSection />
      </main>
      <FooterSection />
    </>
  );
}
