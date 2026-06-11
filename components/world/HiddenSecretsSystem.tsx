"use client";

import { clsx } from "clsx";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { hiddenSecrets, worldRegions, type HiddenSecret } from "@/lib/content";

const classificationTone: Record<HiddenSecret["classification"], string> = {
  whisper: "text-silver border-silver/25",
  forbidden: "text-gold border-gold/30",
  catastrophic: "text-blood border-blood/40",
};

export function HiddenSecretsSystem() {
  const [activeRegionId, setActiveRegionId] = useState("all");
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const visibleSecrets = useMemo(
    () =>
      activeRegionId === "all"
        ? hiddenSecrets
        : hiddenSecrets.filter((secret) => secret.regionId === activeRegionId),
    [activeRegionId],
  );

  function toggleSecret(id: string) {
    setUnlocked((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <section
      id="hidden-secrets"
      className="relative overflow-hidden px-5 py-20 md:px-8 md:py-28"
      aria-labelledby="secrets-title"
    >
      <div className="absolute inset-x-0 top-28 -z-10 h-96 bg-radial-blood opacity-50 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Hidden secrets system
            </p>
            <h2 id="secrets-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              Some records resist being read.
            </h2>
            <p className="mt-5 text-base leading-8 text-silver/74">
              Recover secrets through clues. The page preserves the feeling of
              discovery without hiding essential navigation or context.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Secret region filters">
            <button
              type="button"
              aria-pressed={activeRegionId === "all"}
              onClick={() => setActiveRegionId("all")}
              className="rounded-full border border-bone/12 px-4 py-2 text-xs uppercase tracking-[0.16em] text-silver transition hover:border-blood/50 aria-pressed:border-blood aria-pressed:bg-blood/12 aria-pressed:text-bone"
            >
              All records
            </button>
            {worldRegions.map((region) => (
              <button
                key={region.id}
                type="button"
                aria-pressed={activeRegionId === region.id}
                onClick={() => setActiveRegionId(region.id)}
                className="rounded-full border border-bone/12 px-4 py-2 text-xs uppercase tracking-[0.16em] text-silver transition hover:border-blood/50 aria-pressed:border-blood aria-pressed:bg-blood/12 aria-pressed:text-bone"
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visibleSecrets.map((secret) => {
            const isUnlocked = unlocked.has(secret.id);
            const region = worldRegions.find((item) => item.id === secret.regionId);
            return (
              <motion.article
                layout
                key={secret.id}
                data-gsap-reveal
                className="archive-border glass-panel rounded-lg p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-silver/48">
                      {region?.name}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-8 text-bone">
                      {secret.title}
                    </h3>
                  </div>
                  <span
                    className={clsx(
                      "rounded-full border px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.16em]",
                      classificationTone[secret.classification],
                    )}
                  >
                    {secret.classification}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-silver/72">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold">
                    Clue:
                  </span>{" "}
                  {secret.clue}
                </p>

                <motion.div
                  initial={false}
                  animate={{ opacity: isUnlocked ? 1 : 0.45 }}
                  className="mt-5 rounded-md border border-bone/10 bg-abyss/52 p-4"
                >
                  {isUnlocked ? (
                    <p className="text-sm leading-7 text-bone/86">{secret.reveal}</p>
                  ) : (
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-silver/44">
                      Record sealed. Recover to reveal.
                    </p>
                  )}
                </motion.div>

                <button
                  type="button"
                  onClick={() => toggleSecret(secret.id)}
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-bone/14 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition hover:border-blood/70 hover:bg-blood/12"
                >
                  {isUnlocked ? "Seal record" : "Recover record"}
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
