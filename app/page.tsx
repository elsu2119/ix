import Navbar from "@/components/Navbar";
import HeroMotion from "@/components/HeroMotion";
import ExpertiseSection from "@/components/ExpertiseSection";
import CreativeStatementSection from "@/components/CreativeStatementSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillSection from "@/components/SkillSection";
import TakeYourChanceSection from "@/components/TakeYourChanceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
export default function HomePage() {
  return (
    <div
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#050814] text-white"
    >
      {/* Subtle dot grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      {/* Ambient midnight blue & dark radial glow layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_35%,rgba(29,78,216,0.32)_0%,rgba(15,23,42,0.18)_38%,rgba(5,8,20,0.96)_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.72)_100%)]"
      />

      <Navbar />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-6xl flex-col items-center justify-center px-4 pb-16 sm:px-8">
        <HeroMotion />
        <ExpertiseSection />
        <CreativeStatementSection />
        <ProjectsSection />
        <SkillSection />
        <TakeYourChanceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}