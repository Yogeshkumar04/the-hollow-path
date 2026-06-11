import type { Metadata } from "next";
import { ChapterLibrary } from "@/components/reader/ChapterLibrary";
import { Footer } from "@/components/Footer";
import { chapters } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Chapters | THE HOLLOW PATH",
  description:
    "Read THE HOLLOW PATH chapters in a premium reader with progress tracking, history, bookmarks, reader mode, dark themes, and narration support.",
  alternates: {
    canonical: "/chapters",
  },
  openGraph: {
    title: "Chapters | THE HOLLOW PATH",
    description:
      "Open the chapter archive and continue the dark isekai story with a premium reading experience.",
    url: "/chapters",
    images: [
      {
        url: "/assets/hollow-hero.png",
        width: 1536,
        height: 864,
        alt: "A lone survivor faces the Hollow Path beneath the moon.",
      },
    ],
  },
};

const chaptersJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "THE HOLLOW PATH Chapter Archive",
  url: `${siteUrl}/chapters`,
  description:
    "Chapter archive for THE HOLLOW PATH with reader progress, bookmarks, history, and narration support.",
};

export default function ChaptersPage() {
  const chapterSummaries = chapters.map(
    ({
      slug,
      number,
      title,
      arc,
      summary,
      publishedAt,
      readingTime,
      status,
    }) => ({
      slug,
      number,
      title,
      arc,
      summary,
      publishedAt,
      readingTime,
      status,
    }),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chaptersJsonLd) }}
      />
      <main id="main-content">
        <ChapterLibrary chapters={chapterSummaries} />
      </main>
      <Footer />
    </>
  );
}
