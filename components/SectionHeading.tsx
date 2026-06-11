type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  body,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl text-left"
      }
    >
      <p className="font-mono text-xs uppercase tracking-[0.36em] text-blood">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-4 font-display text-4xl leading-[0.95] text-bone md:text-6xl"
      >
        {title}
      </h2>
      {body ? (
        <p className="mt-5 text-base leading-8 text-silver/78 md:text-lg">{body}</p>
      ) : null}
    </div>
  );
}
