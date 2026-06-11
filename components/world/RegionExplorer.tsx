"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { kingdoms, worldRegions } from "@/lib/content";

export function RegionExplorer() {
  const [activeId, setActiveId] = useState(worldRegions[0].id);
  const activeRegion =
    worldRegions.find((region) => region.id === activeId) ?? worldRegions[0];
  const kingdom = kingdoms.find((item) => item.id === activeRegion.kingdomId);

  return (
    <section className="px-5 py-20 md:px-8 md:py-28" aria-labelledby="region-title">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Region explorer
            </p>
            <h2 id="region-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              The terrain is a witness.
            </h2>
            <p className="mt-5 text-base leading-8 text-silver/74">
              Each region records entry conditions, survival laws, threats, and
              landmarks. Select a record to inspect the place as if you were
              standing inside it.
            </p>

            <div className="mt-8 grid gap-2" role="group" aria-label="Region records">
              {worldRegions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  aria-pressed={activeId === region.id}
                  onClick={() => setActiveId(region.id)}
                  className="rounded-lg border border-bone/10 bg-bone/[0.03] p-4 text-left transition hover:border-blood/50 aria-pressed:border-blood aria-pressed:bg-blood/10"
                >
                  <span className="block font-display text-2xl leading-7 text-bone">
                    {region.name}
                  </span>
                  <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/52">
                    {region.danger} / {region.coordinates}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeRegion.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="archive-border glass-panel rounded-lg p-6 md:p-8"
            >
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-gold">
                    {activeRegion.climate}
                  </p>
                  <h3 className="mt-4 font-display text-5xl leading-none text-bone">
                    {activeRegion.name}
                  </h3>
                </div>
                <span className="rounded-full border border-blood/30 bg-blood/10 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-bone">
                  {activeRegion.danger}
                </span>
              </div>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-silver/78">
                {activeRegion.description}
              </p>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div className="rounded-lg border border-bone/10 bg-abyss/42 p-5">
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-blood">
                    Entry condition
                  </p>
                  <p className="mt-3 text-base leading-7 text-bone/86">
                    {activeRegion.entryCondition}
                  </p>
                </div>
                <div className="rounded-lg border border-bone/10 bg-abyss/42 p-5">
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-blood">
                    Survival law
                  </p>
                  <p className="mt-3 text-base leading-7 text-bone/86">
                    {activeRegion.survivalRule}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                <div>
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                    Landmarks
                  </p>
                  <ul className="mt-3 grid gap-2 text-sm text-bone/82">
                    {activeRegion.landmarks.map((landmark) => (
                      <li key={landmark} className="border-b border-bone/10 pb-2">
                        {landmark}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                    Threats
                  </p>
                  <ul className="mt-3 grid gap-2 text-sm text-bone/82">
                    {activeRegion.threats.map((threat) => (
                      <li key={threat} className="border-b border-bone/10 pb-2">
                        {threat}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                    Kingdom
                  </p>
                  <p className="mt-3 font-display text-2xl text-bone">
                    {kingdom?.name}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-silver/68">
                    {kingdom?.doctrine}
                  </p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
