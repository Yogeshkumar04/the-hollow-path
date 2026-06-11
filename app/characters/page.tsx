import type { Metadata } from "next";
import { CharacterListing } from "@/components/characters/CharacterListing";
import { Footer } from "@/components/Footer";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Characters | THE HOLLOW PATH",
  description:
    "Explore the interactive character archive for THE HOLLOW PATH: dossiers, relationships, Echo abilities, factions, and psychological risk records.",
  alternates: {
    canonical: "/characters",
  },
  openGraph: {
    title: "Characters | THE HOLLOW PATH",
    description:
      "Open the living archive of survivors, rivals, mentors, and Echo users from THE HOLLOW PATH.",
    url: "/characters",
    images: [
      {
        url: "/assets/character-ensemble.png",
        width: 1536,
        height: 864,
        alt: "THE HOLLOW PATH character ensemble in a dark archive chamber.",
      },
    ],
  },
};

const charactersJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "THE HOLLOW PATH Character Archive",
  url: `${siteUrl}/characters`,
  description:
    "An interactive anime encyclopedia for character dossiers, relationships, powers, and arcs.",
};

export default function CharactersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(charactersJsonLd) }}
      />
      <main id="main-content">
        <section className="relative overflow-hidden px-5 pb-12 pt-32 md:px-8 md:pb-20 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_64%_20%,rgba(179,38,46,0.18),transparent_30rem)]" />
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs uppercase tracking-[0.38em] text-blood">
              Interactive anime encyclopedia
            </p>
            <h1 className="mt-5 max-w-5xl font-display text-7xl leading-[0.82] text-bone md:text-8xl">
              Character Experience
            </h1>
            <p className="mt-7 max-w-3xl text-xl leading-9 text-silver/78">
              Dossiers, Echo records, relationship tension, and arc mutations
              for the survivors who keep mistaking damage for destiny.
            </p>
          </div>
        </section>
        <CharacterListing />
      </main>
      <Footer />
    </>
  );
}
