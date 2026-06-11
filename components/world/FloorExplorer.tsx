"use client";

import { clsx } from "clsx";
import { motion } from "framer-motion";
import { useState } from "react";
import { hollowFloors, worldRegions } from "@/lib/content";
import { WorldMeter } from "@/components/world/WorldMeter";

export function FloorExplorer() {
  const [activeId, setActiveId] = useState(hollowFloors[0].id);
  const activeFloor =
    hollowFloors.find((floor) => floor.id === activeId) ?? hollowFloors[0];
  const floorRegions = worldRegions.filter((region) =>
    activeFloor.knownRegions.includes(region.id),
  );

  return (
    <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-28" aria-labelledby="floor-title">
      <div className="absolute left-1/2 top-24 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full border border-blood/10 bg-radial-blood blur-2xl" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
            Floor explorer
          </p>
          <h2 id="floor-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
            Descend through the Hollow World.
          </h2>
          <p className="mt-5 text-base leading-8 text-silver/74">
            The world is vertical. Every lower floor applies more pressure to
            memory, Echo control, and identity.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[24rem_1fr]">
          <div className="archive-border glass-panel rounded-lg p-5">
            <svg
              viewBox="0 0 260 420"
              role="img"
              aria-labelledby="floor-chart-title"
              className="h-[28rem] w-full"
            >
              <title id="floor-chart-title">Vertical floor map of the Hollow World</title>
              <path
                data-svg-draw
                d="M130 32 C78 92 190 132 126 196 C66 256 202 300 126 388"
                fill="none"
                stroke="rgba(179,38,46,0.62)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {hollowFloors.map((floor, index) => {
                const selected = floor.id === activeId;
                const y = 54 + index * 102;
                return (
                  <g key={floor.id}>
                    <motion.circle
                      cx="130"
                      cy={y}
                      r={selected ? 19 : 13}
                      fill={selected ? "rgba(179,38,46,0.8)" : "rgba(5,5,7,0.92)"}
                      stroke="rgba(232,225,210,0.55)"
                      strokeWidth="1.4"
                      animate={{ scale: selected ? [1, 1.08, 1] : 1 }}
                      transition={{ duration: 1.8, repeat: selected ? Infinity : 0 }}
                      style={{ transformOrigin: `130px ${y}px` }}
                    />
                    <foreignObject x="42" y={y - 19} width="176" height="38">
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveId(floor.id)}
                        className={clsx(
                          "h-full w-full rounded-full border bg-abyss/82 px-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-bone backdrop-blur transition hover:border-blood/60",
                          selected ? "border-blood" : "border-bone/12",
                        )}
                      >
                        {floor.depth}
                      </button>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>

          <motion.article
            key={activeFloor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34 }}
            className="archive-border glass-panel rounded-lg p-6 md:p-8"
          >
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-gold">
              {activeFloor.depth}
            </p>
            <h3 className="mt-3 font-display text-5xl leading-none text-bone">
              {activeFloor.name}
            </h3>
            <p className="mt-3 font-display text-2xl text-silver/72">
              {activeFloor.subtitle}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-silver/76">
              {activeFloor.description}
            </p>

            <dl className="mt-8 max-w-xl">
              <WorldMeter label="World pressure" value={activeFloor.pressure} />
            </dl>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-lg border border-bone/10 bg-abyss/42 p-5">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-blood">
                  Traversal
                </p>
                <p className="mt-3 text-base leading-7 text-bone/86">
                  {activeFloor.traversal}
                </p>
              </div>
              <div className="rounded-lg border border-bone/10 bg-abyss/42 p-5">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-blood">
                  Known regions
                </p>
                <ul className="mt-3 grid gap-2 text-sm text-bone/82">
                  {floorRegions.map((region) => (
                    <li key={region.id}>{region.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
