"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Chapter } from "@/lib/content";
import {
  getProgressRecords,
  getReaderPreferences,
  isBookmarked,
  saveProgressRecord,
  saveReaderPreferences,
  saveReadingHistory,
  toggleBookmark,
  type ReaderPreferences,
  type ReaderTheme,
} from "@/components/reader/readerStorage";

type ChapterReaderShellProps = {
  chapter: Omit<Chapter, "blocks">;
  previous?: Pick<Chapter, "slug" | "title" | "number">;
  next?: Pick<Chapter, "slug" | "title" | "number">;
  children: ReactNode;
};

const themes: { id: ReaderTheme; label: string }[] = [
  { id: "dark", label: "Dark" },
  { id: "ember", label: "Ember" },
  { id: "contrast", label: "Contrast" },
];

function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function ChapterReaderShell({
  chapter,
  previous,
  next,
  children,
}: ChapterReaderShellProps) {
  const [preferences, setPreferences] = useState<ReaderPreferences>({
    theme: "dark",
    focusMode: false,
    fontScale: 1,
    narrationRate: 1,
  });
  const [progress, setProgress] = useState(0);
  const [savedProgress, setSavedProgress] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [narrating, setNarrating] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const lastSavedRef = useRef(0);
  const frameRef = useRef<number | null>(null);

  const chapterRecord = useMemo(
    () => ({
      slug: chapter.slug,
      title: chapter.title,
      chapterNumber: chapter.number,
      arc: chapter.arc,
    }),
    [chapter.arc, chapter.number, chapter.slug, chapter.title],
  );

  useEffect(() => {
    const storedPreferences = getReaderPreferences();
    const storedProgress = getProgressRecords()[chapter.slug]?.percent ?? 0;
    setPreferences(storedPreferences);
    setSavedProgress(storedProgress);
    setProgress(storedProgress);
    setBookmarked(isBookmarked(chapter.slug));
  }, [chapter.slug]);

  useEffect(() => {
    document.documentElement.dataset.readerTheme = preferences.theme;
    document.body.dataset.readerFocus = preferences.focusMode ? "true" : "false";
    document.documentElement.style.setProperty(
      "--reader-scale",
      preferences.fontScale.toString(),
    );
    saveReaderPreferences(preferences);

    return () => {
      document.body.dataset.readerFocus = "false";
    };
  }, [preferences]);

  const saveProgress = useCallback(
    (nextProgress: number) => {
      const now = Date.now();
      if (now - lastSavedRef.current < 800 && nextProgress < 99) {
        return;
      }
      lastSavedRef.current = now;

      const updatedAt = new Date().toISOString();
      saveProgressRecord({
        slug: chapter.slug,
        title: chapter.title,
        percent: nextProgress,
        updatedAt,
      });
      saveReadingHistory({
        ...chapterRecord,
        percent: nextProgress,
        updatedAt,
      });
    },
    [chapter.slug, chapter.title, chapterRecord],
  );

  useEffect(() => {
    function updateProgress() {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = window.requestAnimationFrame(() => {
        const article = document.getElementById("chapter-content");
        if (!article) {
          return;
        }

        const start = article.offsetTop;
        const readableHeight = Math.max(article.scrollHeight - window.innerHeight * 0.72, 1);
        const nextProgress = Math.min(
          100,
          Math.max(0, ((window.scrollY - start) / readableHeight) * 100),
        );
        setProgress(nextProgress);
        if (nextProgress > 1) {
          saveProgress(nextProgress);
        }
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [saveProgress]);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function resumeReading() {
    const article = document.getElementById("chapter-content");
    if (!article) {
      return;
    }

    const readableHeight = Math.max(article.scrollHeight - window.innerHeight * 0.72, 1);
    window.scrollTo({
      top: article.offsetTop + (readableHeight * savedProgress) / 100,
      behavior: "smooth",
    });
  }

  function updatePreference(next: Partial<ReaderPreferences>) {
    setPreferences((current) => ({ ...current, ...next }));
  }

  function handleBookmark() {
    const nextState = toggleBookmark({
      ...chapterRecord,
      percent: progress,
      createdAt: new Date().toISOString(),
    });
    setBookmarked(nextState);
  }

  function handleNarration() {
    if (!("speechSynthesis" in window)) {
      return;
    }

    if (narrating) {
      window.speechSynthesis.cancel();
      setNarrating(false);
      return;
    }

    window.speechSynthesis.cancel();
    const chapterText =
      document.getElementById("chapter-content")?.innerText ?? chapter.summary;
    const utterance = new SpeechSynthesisUtterance(chapterText);
    utterance.rate = preferences.narrationRate;
    utterance.pitch = 0.86;
    utterance.onend = () => setNarrating(false);
    utterance.onerror = () => setNarrating(false);
    window.speechSynthesis.speak(utterance);
    setNarrating(true);
  }

  return (
    <main id="main-content" className="reader-surface min-h-screen overflow-hidden">
      <div
        className="fixed inset-x-0 top-0 z-[55] h-1 bg-bone/10"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-blood via-gold to-silver transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_18%,rgba(179,38,46,0.12),transparent_28rem)]" />

      <section className="relative z-10 px-5 pb-10 pt-28 md:px-8 md:pb-16 md:pt-36">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/chapters"
            className="inline-flex rounded-full border border-bone/12 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-silver/68 transition hover:border-bone/35 hover:text-bone"
          >
            Back to chapters
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.34em] text-blood">
              {chapter.arc} / Chapter {chapter.number.toString().padStart(2, "0")}
            </p>
            <h1 className="mt-5 font-display text-6xl leading-[0.88] text-bone md:text-8xl">
              {chapter.title}
            </h1>
            <p className="mt-7 max-w-3xl text-xl leading-9 text-silver/78">
              {chapter.summary}
            </p>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {savedProgress > 4 ? (
              <button
                type="button"
                onClick={resumeReading}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-blood px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#fff8ef] transition hover:bg-[#ca313b]"
              >
                Resume at {formatPercent(savedProgress)}
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleBookmark}
              aria-pressed={bookmarked}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-bone/16 px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-bone transition hover:border-blood/70 hover:bg-blood/12 aria-pressed:border-gold aria-pressed:text-gold"
            >
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </button>
            <button
              type="button"
              onClick={handleNarration}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-bone/16 px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-bone transition hover:border-blood/70 hover:bg-blood/12"
            >
              {narrating ? "Stop Narration" : "Start Narration"}
            </button>
          </div>

          {chapter.narrationSrc ? (
            <div className="mt-6 max-w-xl rounded-lg border border-bone/10 bg-abyss/48 p-4">
              <p className="mb-3 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-gold">
                Studio narration
              </p>
              <audio
                controls
                preload="none"
                src={chapter.narrationSrc}
                className="w-full"
              >
                Your browser does not support audio playback.
              </audio>
            </div>
          ) : null}
        </div>
      </section>

      <div className="reader-layout relative z-10 mx-auto grid max-w-7xl gap-8 px-5 pb-16 md:px-8 lg:grid-cols-[14rem_minmax(0,1fr)_14rem]">
        <aside className="reader-side hidden lg:block">
          <div className="sticky top-28 rounded-lg border border-bone/10 bg-abyss/42 p-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
              Progress
            </p>
            <p className="mt-2 font-display text-4xl text-bone">
              {formatPercent(progress)}
            </p>
            <p className="mt-4 text-xs leading-6 text-silver/56">
              Progress, history, and bookmarks are stored locally in this
              browser.
            </p>
          </div>
        </aside>

        <div className="min-w-0">{children}</div>

        <aside className="reader-side hidden lg:block">
          <div className="sticky top-28 grid gap-3 rounded-lg border border-bone/10 bg-abyss/42 p-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
              Chapter nav
            </p>
            {previous ? (
              <Link
                href={`/chapters/${previous.slug}`}
                className="rounded-md border border-bone/10 p-3 text-sm text-silver transition hover:border-blood/60 hover:text-bone"
              >
                Previous: {previous.title}
              </Link>
            ) : null}
            {next ? (
              <Link
                href={`/chapters/${next.slug}`}
                className="rounded-md border border-bone/10 p-3 text-sm text-silver transition hover:border-blood/60 hover:text-bone"
              >
                Next: {next.title}
              </Link>
            ) : null}
          </div>
        </aside>
      </div>

      <section className="relative z-10 px-5 pb-28 md:px-8">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          {previous ? (
            <Link
              href={`/chapters/${previous.slug}`}
              className="archive-border glass-panel rounded-lg p-5 transition hover:border-blood/60"
            >
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                Previous chapter
              </span>
              <span className="mt-2 block font-display text-3xl text-bone">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/chapters/${next.slug}`}
              className="archive-border glass-panel rounded-lg p-5 text-right transition hover:border-blood/60"
            >
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/48">
                Next chapter
              </span>
              <span className="mt-2 block font-display text-3xl text-bone">
                {next.title}
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2">
        <div className="archive-border glass-panel rounded-full p-2 shadow-moon">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setControlsOpen((current) => !current)}
              aria-expanded={controlsOpen}
              className="min-h-11 rounded-full px-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition hover:bg-bone/[0.06]"
            >
              Reader
            </button>
            <div className="hidden items-center gap-2 sm:flex">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={preferences.theme === theme.id}
                  onClick={() => updatePreference({ theme: theme.id })}
                  className="min-h-10 rounded-full px-3 text-[0.68rem] uppercase tracking-[0.14em] text-silver transition hover:text-bone aria-pressed:bg-blood/16 aria-pressed:text-bone"
                >
                  {theme.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={preferences.focusMode}
              onClick={() => updatePreference({ focusMode: !preferences.focusMode })}
              className="min-h-11 rounded-full px-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition hover:bg-bone/[0.06] aria-pressed:bg-blood/16"
            >
              Focus
            </button>
          </div>

          <AnimatePresence>
            {controlsOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="grid gap-4 border-t border-bone/10 px-3 py-4 md:grid-cols-3">
                  <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-silver">
                    Text size
                    <input
                      type="range"
                      min="0.92"
                      max="1.16"
                      step="0.02"
                      value={preferences.fontScale}
                      onChange={(event) =>
                        updatePreference({ fontScale: Number(event.target.value) })
                      }
                      className="accent-blood"
                    />
                  </label>
                  <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-silver">
                    Narration rate
                    <input
                      type="range"
                      min="0.75"
                      max="1.25"
                      step="0.05"
                      value={preferences.narrationRate}
                      onChange={(event) =>
                        updatePreference({ narrationRate: Number(event.target.value) })
                      }
                      className="accent-blood"
                    />
                  </label>
                  <div className="grid gap-2 sm:hidden">
                    <p className="text-xs uppercase tracking-[0.16em] text-silver">Theme</p>
                    <div className="flex flex-wrap gap-2">
                      {themes.map((theme) => (
                        <button
                          key={theme.id}
                          type="button"
                          aria-pressed={preferences.theme === theme.id}
                          onClick={() => updatePreference({ theme: theme.id })}
                          className="min-h-10 rounded-full border border-bone/12 px-3 text-[0.68rem] uppercase tracking-[0.14em] text-silver transition hover:text-bone aria-pressed:border-blood aria-pressed:text-bone"
                        >
                          {theme.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs leading-6 text-silver/58">
                    Audio uses system narration unless a studio narration file
                    is attached to the chapter.
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
