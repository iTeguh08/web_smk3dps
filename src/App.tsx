import TopBar from "@/components/sections/TopBar";
import HeaderBar from "@/components/sections/HeaderBar";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import AboutSection from "@/components/sections/AboutSection";
import ProgramSection from "@/components/sections/ProgramSection";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TopBar />
      {/*
       * `relative` establishes the containing block so Navbar's
       * `absolute bottom-0 translate-y-1/2` is scoped to this wrapper,
       * not the viewport or initial containing block.
       */}
      <div className="relative">
        <HeaderBar />
        <Navbar />
      </div>
      <main>
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <ProgramSection />
      </main>
    </div>
  );
}

export default App;
