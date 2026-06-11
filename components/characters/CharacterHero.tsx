import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { CharacterMetric } from "@/components/characters/CharacterMetric";
import { CharacterPortrait } from "@/components/characters/CharacterPortrait";
import type { Character } from "@/lib/content";

type CharacterHeroProps = {
  character: Character;
};

export function CharacterHero({ character }: CharacterHeroProps) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_22%,rgba(179,38,46,0.15),transparent_28rem)]" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <Link
            href="/characters"
            className="inline-flex rounded-full border border-bone/12 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-silver/68 transition hover:border-bone/35 hover:text-bone"
          >
            Back to archive
          </Link>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.38em] text-blood">
            {character.role}
          </p>
          <h1 className="mt-4 font-display text-7xl leading-[0.82] text-bone md:text-8xl">
            {character.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-silver/78">
            {character.summary}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#relationship-graph">Trace Relations</ButtonLink>
            <ButtonLink href="#power-progression" variant="secondary">
              Study Echo
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-[1fr_16rem]">
          <CharacterPortrait
            character={character}
            priority
            className="min-h-[34rem]"
          />
          <aside className="archive-border glass-panel rounded-lg p-5">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-gold">
              Active dossier
            </p>
            <dl className="mt-6 grid gap-5">
              <div>
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/42">
                  Status
                </dt>
                <dd className="mt-1 text-bone">{character.status}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/42">
                  Faction
                </dt>
                <dd className="mt-1 text-bone">{character.faction}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/42">
                  Weapon
                </dt>
                <dd className="mt-1 text-bone">{character.weapon}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/42">
                  First seen
                </dt>
                <dd className="mt-1 text-bone">{character.firstSeen}</dd>
              </div>
            </dl>
            <dl className="mt-7 grid gap-4 border-t border-bone/10 pt-5">
              <CharacterMetric label="Danger" value={character.danger} />
              <CharacterMetric label="Trust" value={character.trust} />
              <CharacterMetric label="Echo" value={character.stats.echoControl} />
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
