"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/lib/content";
import { ButtonLink } from "@/components/ButtonLink";

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-abyss/55 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8"
      >
        <Link href="/" className="group flex items-center gap-3" aria-label="THE HOLLOW PATH home">
          <span className="h-2 w-2 rounded-full bg-blood shadow-ritual" aria-hidden="true" />
          <span className="font-display text-lg tracking-[0.22em] text-bone md:text-xl">
            THE HOLLOW PATH
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-silver/72 transition hover:bg-bone/[0.06] hover:text-bone"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="/chapters/summoning-rain" variant="secondary" className="min-h-10 px-4 py-2 text-[0.7rem]">
            Read Chapter One
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">Menu</span>
          <span
            aria-hidden="true"
            className="relative h-3.5 w-5 before:absolute before:left-0 before:top-0 before:h-px before:w-full before:bg-current before:transition after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-current after:transition"
          >
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-bone/10 bg-obsidian/96 lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-2 px-5 py-5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm uppercase tracking-[0.18em] text-silver transition hover:bg-bone/[0.06] hover:text-bone"
                >
                  {item.label}
                </Link>
              ))}
              <ButtonLink href="/chapters/summoning-rain" onClick={() => setOpen(false)} className="mt-3">
                Read Chapter One
              </ButtonLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
