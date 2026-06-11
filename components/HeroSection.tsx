"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";

export function HeroSection() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden px-5 pb-12 pt-28 md:px-8 md:pb-16"
      aria-labelledby="hero-title"
    >
      <Image
        src="/assets/hollow-hero.png"
        alt="A lone cloaked survivor faces a broken moonlit path through a dark fantasy world."
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_66%_35%,rgba(185,192,201,0.08),transparent_25rem),linear-gradient(90deg,rgba(5,5,7,0.94),rgba(5,5,7,0.62)_40%,rgba(5,5,7,0.24)_70%,rgba(5,5,7,0.72)),linear-gradient(180deg,rgba(5,5,7,0.22),rgba(5,5,7,0.94))]" />
      <div
        data-parallax="-8"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(185,192,201,0.12),transparent_62%)] blur-2xl"
      />
      <div className="noise-overlay absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(18rem,0.52fr)] lg:items-end">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-mono text-xs uppercase tracking-[0.42em] text-blood"
          >
            Adventure / Isekai / Dark Psychology
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.05, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-5xl font-display text-7xl leading-[0.75] text-bone sm:text-8xl md:text-[8rem] lg:text-[10rem]"
          >
            THE
            <br />
            HOLLOW
            <br />
            PATH
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="mt-8 max-w-2xl text-balance text-xl leading-8 text-silver md:text-2xl md:leading-9"
          >
            You were summoned. Not saved. Cross a world where every road takes
            a memory, a truth, or something worse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="#story">Enter the Path</ButtonLink>
            <ButtonLink href="#characters" variant="secondary">
              Meet the Survivors
            </ButtonLink>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="glass-panel archive-border max-w-md rounded-lg p-5 lg:justify-self-end"
          aria-label="Recovered archive fragment"
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-gold">
            Recovered fragment
          </p>
          <p className="mt-4 font-display text-2xl leading-7 text-bone">
            "The path does not punish the lost. It harvests the ones who still
            remember home."
          </p>
          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-bone/10 pt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-silver/70">
            <span>Record 001</span>
            <span>Risk: High</span>
            <span>Echo: Dormant</span>
          </div>
        </motion.aside>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-[0.22em] text-silver/60 md:flex">
        <span className="h-px w-10 bg-bone/20" />
        Scroll to descend
        <span className="h-px w-10 bg-bone/20" />
      </div>
    </section>
  );
}
