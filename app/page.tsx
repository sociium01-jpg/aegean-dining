import ScrollHero from "./components/ScrollHero";
import ExperienceSection from "./components/ExperienceSection";
import MenuSection from "./components/MenuSection";
import StorySection from "./components/StorySection";
import ClosingCTA from "./components/ClosingCTA";
import AppDock from "./components/AppDock";

export default function Home() {
  return (
    <main style={{ background: "#F4EFE7" }}>
      <ScrollHero />
      <div id="app-content" className="app-shell">
        <ExperienceSection />
        <MenuSection />
        <StorySection />
        <ClosingCTA />
      </div>
      <AppDock />
    </main>
  );
}
