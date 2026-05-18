import HomeSection from "@/app/components/HomeSection";
import AboutSection from "@/app/components/AboutSection";
import Skills from "@/app/components/skills";
import PortfolioSection from "@/app/components/PortfolioSection";
import ContactSection from "@/app/components/ContactSection";

export default function MainContent() {
  return (
    <main>
      <HomeSection />
      <AboutSection />
      <Skills />
      <PortfolioSection />
      <ContactSection />
    </main>
  );
}
