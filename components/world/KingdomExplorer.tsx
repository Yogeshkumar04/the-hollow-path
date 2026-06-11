"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { kingdoms, worldRegions } from "@/lib/content";
import { WorldMeter } from "@/components/world/WorldMeter";

export function KingdomExplorer() {
  const [activeId, setActiveId] = useState(kingdoms[0].id);
  const activeKingdom =
    kingdoms.find((kingdom) => kingdom.id === activeId) ?? kingdoms[0];
  const claimedRegions = worldRegions.filter(
    (region) => region.kingdomId === activeKingdom.id,
  );

  return (
    <section className="px-5 py-20 md:px-8 md:py-28" aria-labelledby="kingdom-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 lg:grid-cols-[0.75fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Kingdom explorer
            </p>
            <h2 id="kingdom-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              Power has borders. Fear does not.
            </h2>
          </div>
          <p className="text-base leading-8 text-silver/74 lg:text-right">
            Factions in the Hollow World claim territory by doctrine, debt, and
            memory control. Their borders move when the Path changes price.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
          <div className="grid gap-3">
            {kingdoms.map((kingdom) => (
              <button
                key={kingdom.id}
                type="button"
                aria-pressed={activeId === kingdom.id}
                onClick={() => setActiveId(kingdom.id)}
                className="archive-border glass-panel rounded-lg p-4 text-left transition hover:border-blood/50 aria-pressed:border-blood"
              >
                <span className="block font-display text-2xl leading-7 text-bone">
                  {kingdom.name}
                </span>
                <span className="mt-2 block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/52">
                  {kingdom.sigil}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeKingdom.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.34 }}
              className="archive-border glass-panel rounded-lg p-6 md:p-8"
            >
              <div className="grid gap-8 xl:grid-cols-[1fr_18rem]">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-gold">
                    {activeKingdom.capital}
                  </p>
                  <h3 className="mt-3 font-display text-5xl leading-none text-bone">
                    {activeKingdom.name}
                  </h3>
                  <p className="mt-5 max-w-3xl text-lg leading-8 text-silver/78">
                    {activeKingdom.description}
                  </p>
                  <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <div className="rounded-lg border border-bone/10 bg-abyss/42 p-5">
                      <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-blood">
                        Doctrine
                      </p>
                      <p className="mt-3 text-base leading-7 text-bone/86">
                        {activeKingdom.doctrine}
                      </p>
                    </div>
                    <div className="rounded-lg border border-bone/10 bg-abyss/42 p-5">
                      <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-blood">
                        Agenda
                      </p>
                      <p className="mt-3 text-base leading-7 text-bone/86">
                        {activeKingdom.agenda}
                      </p>
                    </div>
                  </div>
                </div>

                <aside className="rounded-lg border border-bone/10 bg-abyss/42 p-5">
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                    Ruler
                  </p>
                  <p className="mt-2 font-display text-2xl text-bone">
                    {activeKingdom.ruler}
                  </p>
                  <dl className="mt-6 grid gap-4">
                    <WorldMeter label="Influence" value={activeKingdom.influence} />
                    <WorldMeter label="Danger" value={activeKingdom.danger} />
                  </dl>
                  <div className="mt-6 border-t border-bone/10 pt-5">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                      Claimed regions
                    </p>
                    <ul className="mt-3 grid gap-2 text-sm text-bone/82">
                      {claimedRegions.map((region) => (
                        <li key={region.id}>{region.name}</li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
