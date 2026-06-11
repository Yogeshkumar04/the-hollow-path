"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Chapter } from "@/lib/content";
import {
  getBookmarks,
  getProgressRecords,
  getReadingHistory,
  type BookmarkRecord,
  type ReadingHistoryRecord,
  type ReaderProgressRecord,
} from "@/components/reader/readerStorage";

type ChapterLibraryProps = {
  chapters: Array<
    Pick<
      Chapter,
      | "slug"
      | "number"
      | "title"
      | "arc"
      | "summary"
      | "publishedAt"
      | "readingTime"
      | "status"
    >
  >;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function ChapterLibrary({ chapters }: ChapterLibraryProps) {
  const [history, setHistory] = useState<ReadingHistoryRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [progress, setProgress] = useState<Record<string, ReaderProgressRecord>>({});

  useEffect(() => {
    setHistory(getReadingHistory());
    setBookmarks(getBookmarks());
    setProgress(getProgressRecords());
  }, []);

  const continueReading = useMemo(() => history[0], [history]);

  return (
    <section className="px-5 py-20 md:px-8 md:py-28" aria-labelledby="chapters-title">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Chapter archive
            </p>
            <h1 id="chapters-title" className="mt-4 font-display text-7xl leading-[0.82] text-bone md:text-8xl">
              Read the recovered records.
            </h1>
          </div>
          <p className="max-w-2xl text-base leading-8 text-silver/74 lg:justify-self-end lg:text-right">
            A performance-first reader with local progress, history, bookmarks,
            reader themes, focus mode, and narration support.
          </p>
        </div>

        {continueReading ? (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="archive-border glass-panel mt-12 rounded-lg p-6 md:p-8"
          >
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-gold">
                  Continue reading / {Math.round(continueReading.percent)}%
                </p>
                <h2 className="mt-3 font-display text-4xl leading-10 text-bone md:text-5xl">
                  {continueReading.title}
                </h2>
                <p className="mt-3 text-sm uppercase tracking-[0.16em] text-silver/58">
                  {continueReading.arc} / Chapter{" "}
                  {continueReading.chapterNumber.toString().padStart(2, "0")}
                </p>
              </div>
              <Link
                href={`/chapters/${continueReading.slug}`}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-blood px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#fff8ef] transition hover:bg-[#ca313b]"
              >
                Resume
              </Link>
            </div>
          </motion.article>
        ) : null}

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {chapters.map((chapter) => {
            const chapterProgress = progress[chapter.slug]?.percent ?? 0;
            return (
              <article
                key={chapter.slug}
                data-gsap-reveal
                className="archive-border glass-panel rounded-lg p-5 transition hover:border-blood/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-blood">
                      {chapter.arc} / Chapter {chapter.number.toString().padStart(2, "0")}
                    </p>
                    <h2 className="mt-3 font-display text-3xl leading-8 text-bone">
                      {chapter.title}
                    </h2>
                  </div>
                  <span className="rounded-full border border-bone/12 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-silver/62">
                    {chapter.readingTime}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-silver/72">{chapter.summary}</p>

                <div className="mt-5 h-1 overflow-hidden rounded-full bg-bone/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blood to-gold"
                    style={{ width: `${chapterProgress}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/48">
                  {chapterProgress > 1
                    ? `${Math.round(chapterProgress)}% complete`
                    : formatDate(chapter.publishedAt)}
                </p>

                <Link
                  href={`/chapters/${chapter.slug}`}
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-bone/14 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition hover:border-blood/70 hover:bg-blood/12"
                >
                  {chapterProgress > 1 ? "Continue" : "Start reading"}
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <section className="archive-border glass-panel rounded-lg p-6" aria-labelledby="history-title">
            <h2 id="history-title" className="font-display text-3xl text-bone">
              Reading history
            </h2>
            <div className="mt-5 grid gap-3">
              {history.length > 0 ? (
                history.slice(0, 5).map((item) => (
                  <Link
                    key={`${item.slug}-${item.updatedAt}`}
                    href={`/chapters/${item.slug}`}
                    className="rounded-md border border-bone/10 p-4 transition hover:border-blood/60"
                  >
                    <span className="block font-display text-2xl text-bone">
                      {item.title}
                    </span>
                    <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/52">
                      {Math.round(item.percent)}% / {formatDate(item.updatedAt)}
                    </span>
                  </Link>
                ))
              ) : (
                <p className="text-sm leading-7 text-silver/62">
                  Your reading history will appear here after you begin a chapter.
                </p>
              )}
            </div>
          </section>

          <section className="archive-border glass-panel rounded-lg p-6" aria-labelledby="bookmarks-title">
            <h2 id="bookmarks-title" className="font-display text-3xl text-bone">
              Bookmarks
            </h2>
            <div className="mt-5 grid gap-3">
              {bookmarks.length > 0 ? (
                bookmarks.slice(0, 5).map((item) => (
                  <Link
                    key={`${item.slug}-${item.createdAt}`}
                    href={`/chapters/${item.slug}`}
                    className="rounded-md border border-bone/10 p-4 transition hover:border-gold/60"
                  >
                    <span className="block font-display text-2xl text-bone">
                      {item.title}
                    </span>
                    <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/52">
                      Saved at {Math.round(item.percent)}%
                    </span>
                  </Link>
                ))
              ) : (
                <p className="text-sm leading-7 text-silver/62">
                  Bookmarked chapters will appear here. The archive remembers
                  only in this browser.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
