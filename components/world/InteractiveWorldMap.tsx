"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import { WorldMeter } from "@/components/world/WorldMeter";
import { kingdoms, worldRegions } from "@/lib/content";

export function InteractiveWorldMap() {
  const [activeId, setActiveId] = useState(worldRegions[0].id);
  const activeRegion =
    worldRegions.find((region) => region.id === activeId) ?? worldRegions[0];
  const kingdomMap = useMemo(
    () => new Map(kingdoms.map((kingdom) => [kingdom.id, kingdom])),
    [],
  );
  const kingdom = kingdomMap.get(activeRegion.kingdomId);

  return (
    <section
      id="interactive-map"
      className="relative overflow-hidden px-5 py-20 md:px-8 md:py-28"
      aria-labelledby="world-map-title"
    >
      <div className="absolute inset-x-0 top-1/3 -z-10 h-96 bg-radial-blood opacity-60 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.75fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Interactive world map
            </p>
            <h2 id="world-map-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              Choose a fracture point.
            </h2>
          </div>
          <p className="text-base leading-8 text-silver/74 lg:justify-self-end lg:text-right">
            Map markers open live archive panels. Routes are drawn as recovered
            data, not decoration.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
          <div className="archive-border noise-overlay relative overflow-hidden rounded-lg bg-charcoal shadow-moon">
            <div className="relative aspect-[16/10] min-h-[30rem]">
              <Image
                src="/assets/hollow-map.png"
                alt="Interactive Hollow World map with selectable regions."
                fill
                sizes="(min-width: 1280px) 72vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,transparent,rgba(5,5,7,0.28)_68%,rgba(5,5,7,0.9))]" />

              <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <path
                  data-svg-draw
                  d="M18 49 C28 43 36 55 49 47 C63 37 65 41 73 44 C75 54 71 66 75 78"
                  fill="none"
                  stroke="rgba(179,38,46,0.68)"
                  strokeWidth="0.42"
                  strokeLinecap="round"
                  strokeDasharray="1 2"
                />
              </svg>

              {worldRegions.map((region) => {
                const selected = region.id === activeRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setActiveId(region.id)}
                    aria-pressed={selected}
                    className="group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 text-left"
                    style={{ left: `${region.x}%`, top: `${region.y}%` }}
                  >
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-blood/70 bg-abyss/78 shadow-ritual backdrop-blur">
                      <motion.span
                        className="h-2.5 w-2.5 rounded-full bg-blood"
                        animate={selected ? { scale: [1, 1.45, 1] } : { scale: 1 }}
                        transition={{ duration: 1.7, repeat: selected ? Infinity : 0 }}
                      />
                      <span
                        className={
                          selected
                            ? "absolute inset-0 scale-150 rounded-full border border-blood/40 opacity-100 transition"
                            : "absolute inset-0 rounded-full border border-blood/40 opacity-0 transition group-hover:scale-150 group-hover:opacity-100"
                        }
                      />
                    </span>
                    <span className="hidden max-w-52 rounded-md border border-bone/12 bg-abyss/88 px-3 py-2 backdrop-blur md:block">
                      <span className="block font-display text-lg leading-5 text-bone">
                        {region.name}
                      </span>
                      <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-blood">
                        {region.danger}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.aside
            key={activeRegion.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="archive-border glass-panel rounded-lg p-5"
          >
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-gold">
              {activeRegion.coordinates}
            </p>
            <h3 className="mt-3 font-display text-4xl leading-9 text-bone">
              {activeRegion.name}
            </h3>
            <p className="mt-4 text-sm leading-7 text-silver/74">
              {activeRegion.description}
            </p>

            <dl className="mt-6 grid gap-4">
              <WorldMeter label="Kingdom danger" value={kingdom?.danger ?? 0} />
              <WorldMeter label="Influence" value={kingdom?.influence ?? 0} />
            </dl>

            <div className="mt-6 border-t border-bone/10 pt-5">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                Survival rule
              </p>
              <p className="mt-2 text-bone">{activeRegion.survivalRule}</p>
            </div>
            <div className="mt-5">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                Claimed by
              </p>
              <p className="mt-2 text-bone">{kingdom?.name}</p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
