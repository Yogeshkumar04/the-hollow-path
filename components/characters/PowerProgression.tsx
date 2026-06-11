"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Character } from "@/lib/content";

type PowerProgressionProps = {
  character: Character;
};

export function PowerProgression({ character }: PowerProgressionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = character.powerProgression[activeIndex];

  return (
    <section
      id="power-progression"
      className="relative overflow-hidden px-5 py-16 md:px-8 md:py-24"
      aria-labelledby="power-title"
    >
      <div className="absolute inset-x-0 top-1/2 -z-10 h-80 bg-radial-blood opacity-50 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Power progression
            </p>
            <h2 id="power-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              {character.echo} evolves by subtraction.
            </h2>
            <p className="mt-5 text-base leading-8 text-silver/74">
              Select an Echo stage to reveal the ability, the cost, and the
              stability of the person using it.
            </p>
          </div>

          <div className="archive-border glass-panel rounded-lg p-5 md:p-7">
            <svg
              viewBox="0 0 640 220"
              role="img"
              aria-labelledby="power-chart-title"
              className="w-full"
            >
              <title id="power-chart-title">
                Echo progression chart for {character.name}
              </title>
              <defs>
                <filter id={`power-glow-${character.slug}`}>
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                data-svg-draw
                d="M52 150 C160 78 242 192 340 112 C438 31 510 108 588 48"
                fill="none"
                stroke="rgba(179,38,46,0.72)"
                strokeWidth="2"
                strokeLinecap="round"
                filter={`url(#power-glow-${character.slug})`}
              />
              {character.powerProgression.map((step, index) => {
                const x = 72 + index * 240;
                const y = index === 0 ? 142 : index === 1 ? 116 : 62;
                const selected = activeIndex === index;
                return (
                  <g key={step.stage}>
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={selected ? 18 : 12}
                      fill={selected ? "rgba(179,38,46,0.84)" : "rgba(5,5,7,0.9)"}
                      stroke="rgba(232,225,210,0.52)"
                      strokeWidth="1.5"
                      animate={{ scale: selected ? [1, 1.1, 1] : 1 }}
                      transition={{ duration: 1.8, repeat: selected ? Infinity : 0 }}
                      style={{ transformOrigin: `${x}px ${y}px` }}
                    />
                    <foreignObject x={x - 40} y={y - 52} width="80" height="30">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className="h-full w-full rounded-full border border-bone/10 bg-abyss/80 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-bone backdrop-blur transition hover:border-blood/60"
                        aria-pressed={selected}
                      >
                        Stage {step.stage}
                      </button>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>

            <motion.div
              key={active.stage}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-6 rounded-md border border-bone/10 bg-abyss/50 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-blood">
                    Stage {active.stage}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-bone">
                    {active.name}
                  </h3>
                </div>
                <span className="rounded-full border border-gold/30 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold">
                  Stability {active.stability}%
                </span>
              </div>
              <p className="mt-4 text-base leading-7 text-silver/76">{active.description}</p>
              <p className="mt-4 border-t border-bone/10 pt-4 font-mono text-xs uppercase tracking-[0.18em] text-silver/58">
                Cost: {active.cost}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
