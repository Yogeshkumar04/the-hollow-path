import { ArcTimeline } from "@/components/ArcTimeline";
import { CharacterShowcase } from "@/components/CharacterShowcase";
import { CTASection } from "@/components/CTASection";
import { EchoPowerPreview } from "@/components/EchoPowerPreview";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { StoryIntro } from "@/components/StoryIntro";
import { WorldIntro } from "@/components/WorldIntro";
import { jsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content">
        <HeroSection />
        <StoryIntro />
        <CharacterShowcase />
        <WorldIntro />
        <EchoPowerPreview />
        <ArcTimeline />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
