import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterContent } from "@/components/reader/ChapterContent";
import { ChapterReaderShell } from "@/components/reader/ChapterReaderShell";
import {
  chapters,
  getAdjacentChapters,
  getChapterBySlug,
} from "@/lib/content";
import { siteUrl } from "@/lib/seo";

type ChapterPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: ChapterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  if (!chapter) {
    return {
      title: "Chapter Not Found | THE HOLLOW PATH",
    };
  }

  return {
    title: `${chapter.title} | Chapter ${chapter.number}`,
    description: chapter.summary,
    alternates: {
      canonical: `/chapters/${chapter.slug}`,
    },
    openGraph: {
      title: `${chapter.title} | THE HOLLOW PATH`,
      description: chapter.summary,
      url: `/chapters/${chapter.slug}`,
      type: "article",
      publishedTime: chapter.publishedAt,
      images: [
        {
          url: "/assets/hollow-hero.png",
          width: 1536,
          height: 864,
          alt: `${chapter.title} chapter key visual from THE HOLLOW PATH.`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${chapter.title} | THE HOLLOW PATH`,
      description: chapter.summary,
      images: ["/assets/hollow-hero.png"],
    },
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  if (!chapter) {
    notFound();
  }

  const { previous, next } = getAdjacentChapters(chapter.slug);
  const chapterMeta = {
    slug: chapter.slug,
    number: chapter.number,
    title: chapter.title,
    arc: chapter.arc,
    summary: chapter.summary,
    status: chapter.status,
    publishedAt: chapter.publishedAt,
    readingTime: chapter.readingTime,
    wordCount: chapter.wordCount,
    narrationSrc: chapter.narrationSrc,
    contentWarnings: chapter.contentWarnings,
  };
  const previousMeta = previous
    ? {
        slug: previous.slug,
        title: previous.title,
        number: previous.number,
      }
    : undefined;
  const nextMeta = next
    ? {
        slug: next.slug,
        title: next.title,
        number: next.number,
      }
    : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: chapter.title,
    description: chapter.summary,
    url: `${siteUrl}/chapters/${chapter.slug}`,
    datePublished: chapter.publishedAt,
    wordCount: chapter.wordCount,
    isPartOf: {
      "@type": "CreativeWorkSeries",
      name: "THE HOLLOW PATH",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ChapterReaderShell
        chapter={chapterMeta}
        previous={previousMeta}
        next={nextMeta}
      >
        <ChapterContent chapter={chapter} />
      </ChapterReaderShell>
    </>
  );
}
