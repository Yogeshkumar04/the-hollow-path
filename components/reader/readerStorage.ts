"use client";

export type ReaderTheme = "dark" | "ember" | "contrast";

export type ReaderPreferences = {
  theme: ReaderTheme;
  focusMode: boolean;
  fontScale: number;
  narrationRate: number;
};

export type ReaderProgressRecord = {
  slug: string;
  percent: number;
  title: string;
  updatedAt: string;
};

export type ReadingHistoryRecord = ReaderProgressRecord & {
  chapterNumber: number;
  arc: string;
};

export type BookmarkRecord = {
  slug: string;
  title: string;
  chapterNumber: number;
  arc: string;
  createdAt: string;
  percent: number;
};

const progressKey = "hollow.reader.progress";
const historyKey = "hollow.reader.history";
const bookmarksKey = "hollow.reader.bookmarks";
const prefsKey = "hollow.reader.preferences";

const defaultPreferences: ReaderPreferences = {
  theme: "dark",
  focusMode: false,
  fontScale: 1,
  narrationRate: 1,
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can fail in private contexts. Reading should remain usable.
  }
}

export function getReaderPreferences() {
  return readJson<ReaderPreferences>(prefsKey, defaultPreferences);
}

export function saveReaderPreferences(preferences: ReaderPreferences) {
  writeJson(prefsKey, preferences);
}

export function getProgressRecords() {
  return readJson<Record<string, ReaderProgressRecord>>(progressKey, {});
}

export function saveProgressRecord(record: ReaderProgressRecord) {
  const records = getProgressRecords();
  records[record.slug] = record;
  writeJson(progressKey, records);
}

export function getReadingHistory() {
  return readJson<ReadingHistoryRecord[]>(historyKey, []);
}

export function saveReadingHistory(record: ReadingHistoryRecord) {
  const history = getReadingHistory().filter((item) => item.slug !== record.slug);
  writeJson(historyKey, [record, ...history].slice(0, 12));
}

export function getBookmarks() {
  return readJson<BookmarkRecord[]>(bookmarksKey, []);
}

export function isBookmarked(slug: string) {
  return getBookmarks().some((bookmark) => bookmark.slug === slug);
}

export function toggleBookmark(record: BookmarkRecord) {
  const bookmarks = getBookmarks();
  const exists = bookmarks.some((bookmark) => bookmark.slug === record.slug);
  const next = exists
    ? bookmarks.filter((bookmark) => bookmark.slug !== record.slug)
    : [record, ...bookmarks].slice(0, 24);

  writeJson(bookmarksKey, next);
  return !exists;
}
