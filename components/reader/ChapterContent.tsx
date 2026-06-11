import type { Chapter } from "@/lib/content";

type ChapterContentProps = {
  chapter: Chapter;
};

export function ChapterContent({ chapter }: ChapterContentProps) {
  return (
    <article
      id="chapter-content"
      className="reader-prose mx-auto max-w-[68ch]"
      aria-label={`${chapter.title} chapter text`}
    >
      {chapter.blocks.map((block, index) => {
        if (block.type === "divider") {
          return (
            <div
              key={`divider-${index}`}
              className="my-12 flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="h-px w-12 bg-blood/60" />
              <span className="mx-4 h-1.5 w-1.5 rotate-45 bg-gold" />
              <span className="h-px w-12 bg-blood/60" />
            </div>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={`quote-${index}`}
              data-gsap-reveal
              className="my-10 border-l border-blood/70 pl-6 font-display text-3xl leading-10 text-bone md:text-4xl md:leading-[3rem]"
            >
              <p>{block.text}</p>
              {block.attribution ? (
                <footer className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-gold">
                  {block.attribution}
                </footer>
              ) : null}
            </blockquote>
          );
        }

        return (
          <p key={`paragraph-${index}`} data-gsap-reveal>
            {block.text}
          </p>
        );
      })}
    </article>
  );
}
