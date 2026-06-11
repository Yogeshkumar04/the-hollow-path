import type { Metadata } from "next";
import { FloorExplorer } from "@/components/world/FloorExplorer";
import { HiddenSecretsSystem } from "@/components/world/HiddenSecretsSystem";
import { InteractiveWorldMap } from "@/components/world/InteractiveWorldMap";
import { KingdomExplorer } from "@/components/world/KingdomExplorer";
import { LoreTimeline } from "@/components/world/LoreTimeline";
import { RegionExplorer } from "@/components/world/RegionExplorer";
import { WorldHero } from "@/components/world/WorldHero";
import { Footer } from "@/components/Footer";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "World Lore | THE HOLLOW PATH",
  description:
    "Explore the Hollow World through an interactive map, region records, vertical floor explorer, kingdoms, hidden secrets, and lore timeline.",
  alternates: {
    canonical: "/world",
  },
  openGraph: {
    title: "World Lore | THE HOLLOW PATH",
    description:
      "Open the Hollow World archive: interactive map, region explorer, floors, kingdoms, hidden secrets, and lore history.",
    url: "/world",
    images: [
      {
        url: "/assets/hollow-map.png",
        width: 1792,
        height: 1024,
        alt: "The Hollow World map with fractured routes and dangerous regions.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "World Lore | THE HOLLOW PATH",
    description:
      "Explore the Hollow World yourself through maps, region records, floors, kingdoms, and hidden secrets.",
    images: ["/assets/hollow-map.png"],
  },
};

const worldJsonLd = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "THE HOLLOW PATH World Lore Archive",
  url: `${siteUrl}/world`,
  description:
    "An interactive anime encyclopedia for the Hollow World: regions, floors, kingdoms, secrets, and lore timeline.",
  isPartOf: {
    "@type": "CreativeWorkSeries",
    name: "THE HOLLOW PATH",
  },
};

export default function WorldPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(worldJsonLd) }}
      />
      <main id="main-content">
        <WorldHero />
        <InteractiveWorldMap />
        <RegionExplorer />
        <FloorExplorer />
        <KingdomExplorer />
        <HiddenSecretsSystem />
        <LoreTimeline />
      </main>
      <Footer />
    </>
  );
}
