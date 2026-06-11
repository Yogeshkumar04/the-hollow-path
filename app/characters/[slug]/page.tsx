import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArcEvolution } from "@/components/characters/ArcEvolution";
import { CharacterHero } from "@/components/characters/CharacterHero";
import { DossierGrid } from "@/components/characters/DossierGrid";
import { InteractiveTimeline } from "@/components/characters/InteractiveTimeline";
import { PowerProgression } from "@/components/characters/PowerProgression";
import { RelationshipGraph } from "@/components/characters/RelationshipGraph";
import { Footer } from "@/components/Footer";
import { characters, getCharacterBySlug, relationships } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

type CharacterPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return characters.map((character) => ({ slug: character.slug }));
}

export async function generateMetadata({
  params,
}: CharacterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);

  if (!character) {
    return {
      title: "Character Not Found | THE HOLLOW PATH",
    };
  }

  return {
    title: `${character.name} | Character Dossier`,
    description: `${character.name}: ${character.role}. Explore their Echo ability, psychological dossier, relationship graph, power progression, and arc evolution.`,
    alternates: {
      canonical: `/characters/${character.slug}`,
    },
    openGraph: {
      title: `${character.name} | THE HOLLOW PATH`,
      description: character.summary,
      url: `/characters/${character.slug}`,
      images: [
        {
          url: "/assets/character-ensemble.png",
          width: 1536,
          height: 864,
          alt: `${character.name} character dossier artwork from THE HOLLOW PATH.`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${character.name} | THE HOLLOW PATH`,
      description: character.summary,
      images: ["/assets/character-ensemble.png"],
    },
  };
}

export default async function CharacterDetailPage({ params }: CharacterPageProps) {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);

  if (!character) {
    notFound();
  }

  const connectedRelationships = relationships.filter(
    (relationship) =>
      relationship.source === character.slug || relationship.target === character.slug,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: character.name,
    url: `${siteUrl}/characters/${character.slug}`,
    description: character.summary,
    additionalType: "FictionalCharacter",
    memberOf: {
      "@type": "CreativeWorkSeries",
      name: "THE HOLLOW PATH",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content">
        <CharacterHero character={character} />
        <DossierGrid character={character} />

        <section
          id="relationship-graph"
          className="px-5 py-16 md:px-8 md:py-24"
          aria-labelledby="relationship-title"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
                  Relationship graph
                </p>
                <h2 id="relationship-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
                  The people who change the route.
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {connectedRelationships.map((relationship) => {
                  const otherSlug =
                    relationship.source === character.slug
                      ? relationship.target
                      : relationship.source;
                  const other = getCharacterBySlug(otherSlug);
                  if (!other) {
                    return null;
                  }
                  return (
                    <Link
                      key={`${relationship.source}-${relationship.target}`}
                      href={`/characters/${other.slug}`}
                      className="rounded-full border border-bone/12 px-3 py-2 text-xs uppercase tracking-[0.16em] text-silver/70 transition hover:border-blood/60 hover:text-bone"
                    >
                      {other.name}
                    </Link>
                  );
                })}
              </div>
            </div>
            <RelationshipGraph focusSlug={character.slug} />
          </div>
        </section>

        <PowerProgression character={character} />
        <ArcEvolution character={character} />
        <InteractiveTimeline character={character} />

        <section className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-4xl rounded-lg border border-blood/25 bg-blood/[0.07] p-8 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-blood">
              Archive cross-reference
            </p>
            <h2 className="mt-4 font-display text-4xl leading-none text-bone md:text-6xl">
              {character.name} is not an answer.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-silver/76">
              Return to the character archive to compare wounds, motives, and
              the relationships that make survival dangerous.
            </p>
            <Link
              href="/characters"
              className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-blood px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#fff8ef] transition hover:bg-[#ca313b]"
            >
              Open all dossiers
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
