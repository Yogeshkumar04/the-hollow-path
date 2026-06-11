import { CharacterMetric } from "@/components/characters/CharacterMetric";
import type { Character } from "@/lib/content";

type DossierGridProps = {
  character: Character;
};

export function DossierGrid({ character }: DossierGridProps) {
  const dossierItems = [
    ["Origin", character.dossier.origin],
    ["Objective", character.dossier.objective],
    ["Contradiction", character.dossier.contradiction],
    ["Hidden motive", character.dossier.hiddenMotive],
  ] as const;

  return (
    <section className="px-5 py-16 md:px-8 md:py-24" aria-labelledby="dossier-title">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Psychological dossier
            </p>
            <h2 id="dossier-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              What the archive can prove.
            </h2>
            <p className="mt-5 text-base leading-8 text-silver/74">
              Facts are written cleanly. Motives are stored with damage.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {dossierItems.map(([label, value]) => (
              <article
                key={label}
                data-gsap-reveal
                className="archive-border glass-panel rounded-lg p-6"
              >
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-gold">
                  {label}
                </p>
                <p className="mt-4 text-base leading-7 text-bone/86">{value}</p>
              </article>
            ))}
          </div>
        </div>

        <dl className="mt-10 grid gap-5 rounded-lg border border-bone/10 bg-bone/[0.025] p-6 md:grid-cols-4">
          <CharacterMetric label="Survival" value={character.stats.survival} />
          <CharacterMetric label="Echo control" value={character.stats.echoControl} />
          <CharacterMetric label="Combat" value={character.stats.combat} />
          <CharacterMetric label="Secrecy" value={character.stats.secrecy} />
        </dl>
      </div>
    </section>
  );
}
