"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { characters } from "@/lib/content";

export function CharacterShowcase() {
  return (
    <section
      id="characters"
      className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32"
      aria-labelledby="characters-title"
    >
      <div className="absolute inset-0 -z-10 bg-section-noise" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="characters-title"
          eyebrow="Character showcase"
          title="Allies are just mysteries that can bleed."
          body="The cast is introduced as evidence: role, wound, weapon, Echo ability, and the question no profile can answer."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          <motion.div
            data-gsap-reveal
            className="noise-overlay archive-border relative min-h-[34rem] overflow-hidden rounded-lg bg-charcoal"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/assets/character-ensemble.png"
              alt="Four original dark anime survivors stand in a cracked archive chamber threaded with red lines."
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-gold">
                Dossier integrity: unstable
              </p>
              <h3 className="mt-3 max-w-lg font-display text-4xl leading-9 text-bone">
                Four names survive the first rain. None survive unchanged.
              </h3>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {characters.map((character) => (
              <motion.article
                key={character.name}
                data-gsap-reveal
                whileHover={{ y: -4 }}
                className="group archive-border glass-panel rounded-lg p-5 transition hover:border-silver/35"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.25em] text-blood">
                      {character.role}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-8 text-bone">
                      {character.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-bone/15 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/64">
                    {character.alignment}
                  </span>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-silver/42">
                      Wound
                    </dt>
                    <dd className="mt-1 text-bone/86">{character.wound}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-silver/42">
                      Echo
                    </dt>
                    <dd className="mt-1 text-bone/86">{character.echo}</dd>
                  </div>
                </dl>
                <p className="mt-5 translate-y-1 text-sm italic leading-6 text-silver/70 opacity-80 transition group-hover:translate-y-0 group-hover:text-silver">
                  {character.quote}
                </p>
                <Link
                  href={`/characters/${character.slug}`}
                  className="mt-5 inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-gold transition hover:text-bone"
                >
                  Open dossier
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
