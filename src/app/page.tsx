import { Masthead } from "@/components/newspaper/Masthead";
import { TickerBar } from "@/components/newspaper/TickerBar";
import { SectionNav } from "@/components/newspaper/SectionNav";
import { BreakingNews } from "@/components/newspaper/BreakingNews";
import { AboutColumn } from "@/components/newspaper/AboutColumn";
import { FeaturedProjects } from "@/components/newspaper/FeaturedProjects";
import { SkillsClassifieds } from "@/components/newspaper/SkillsClassifieds";
import { SkillMarquee } from "@/components/newspaper/SkillMarquee";
import { LearningHorizon } from "@/components/newspaper/LearningHorizon";
import { StatsTerminal } from "@/components/newspaper/StatsTerminal";
import { ContactSection } from "@/components/newspaper/ContactSection";
import { NewspaperFooter } from "@/components/newspaper/Footer";
import { ScrollProgress } from "@/components/newspaper/ScrollProgress";
import { SpotlightCursor } from "@/components/newspaper/SpotlightCursor";
import { CinematicIntro } from "@/components/newspaper/CinematicIntro";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CinematicIntro />
      <SpotlightCursor />
      <ScrollProgress />
      <Masthead />
      <TickerBar />
      <SectionNav />
      <main className="flex-1">
        <BreakingNews />
        <div className="double-rule mx-auto max-w-7xl" />
        <AboutColumn />
        <SkillMarquee />
        <div className="double-rule mx-auto max-w-7xl" />
        <FeaturedProjects />
        <div className="double-rule mx-auto max-w-7xl" />
        <SkillsClassifieds />
        <div className="double-rule mx-auto max-w-7xl" />
        <LearningHorizon />
        <div className="double-rule mx-auto max-w-7xl" />
        <StatsTerminal />
        <div className="double-rule mx-auto max-w-7xl" />
        <ContactSection />
      </main>
      <NewspaperFooter />
    </div>
  );
}
