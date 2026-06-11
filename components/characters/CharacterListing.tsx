"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CharacterMetric } from "@/components/characters/CharacterMetric";
import { CharacterPortrait } from "@/components/characters/CharacterPortrait";
import { RelationshipGraph } from "@/components/characters/RelationshipGraph";
import { characters } from "@/lib/content";

type Filter = "All" | "Unbound" | "Moonwater Remnant" | "Broken Wardens" | "Unrecorded";

const filters: Filter[] = [
  "All",
  "Unbound",
  "Moonwater Remnant",
  "Broken Wardens",
  "Unrecorded",
];

export function CharacterListing() {
  const [filter, setFilter] = useState<Filter>("All");
  const filteredCharacters = useMemo(
    () =>
      filter === "All"
        ? characters
        : characters.filter((character) => character.faction === filter),
    [filter],
  );

  return (
    <section className="px-5 py-20 md:px-8 md:py-28" aria-labelledby="character-list-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.36em] text-blood">
              Character listing
            </p>
            <h2 id="character-list-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-7xl">
              The living archive.
            </h2>
            <p className="mt-5 text-base leading-8 text-silver/76 md:text-lg">
              Filter by faction, inspect dossiers, and trace the unstable
              relationships that turn survival into strategy.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Character faction filters">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className="rounded-full border border-bone/12 px-4 py-2 text-xs uppercase tracking-[0.16em] text-silver transition hover:border-bone/35 hover:text-bone aria-pressed:border-blood aria-pressed:bg-blood/12 aria-pressed:text-bone"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredCharacters.map((character) => (
              <motion.article
                layout
                key={character.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group archive-border glass-panel overflow-hidden rounded-lg"
              >
                <CharacterPortrait character={character} className="h-80 rounded-none border-0" />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-blood">
                        {character.role}
                      </p>
                      <h3 className="mt-2 font-display text-3xl leading-8 text-bone">
                        {character.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-bone/10 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-silver/62">
                      {character.status.split(" / ")[0]}
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-silver/70">
                    {character.summary}
                  </p>

                  <dl className="mt-5 grid gap-3">
                    <CharacterMetric label="Danger" value={character.danger} />
                    <CharacterMetric label="Trust" value={character.trust} />
                  </dl>

                  <Link
                    href={`/characters/${character.slug}`}
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-bone/16 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition hover:border-blood/70 hover:bg-blood/12"
                  >
                    Open dossier
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16">
          <div className="mb-6 flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-blood">
                Relationship graph
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none text-bone md:text-6xl">
                Trust has geometry.
              </h2>
            </div>
          </div>
          <RelationshipGraph />
        </div>
      </div>
    </section>
  );
}
