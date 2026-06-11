import Image from "next/image";
import { clsx } from "clsx";
import type { Character } from "@/lib/content";

type CharacterPortraitProps = {
  character: Character;
  priority?: boolean;
  className?: string;
};

export function CharacterPortrait({
  character,
  priority = false,
  className,
}: CharacterPortraitProps) {
  return (
    <div
      className={clsx(
        "noise-overlay archive-border relative overflow-hidden rounded-lg bg-charcoal",
        className,
      )}
    >
      <Image
        src="/assets/character-ensemble.png"
        alt={`${character.name}, ${character.role}, from THE HOLLOW PATH.`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 34vw, 100vw"
        className="scale-[1.75] object-cover transition duration-700"
        style={{ objectPosition: character.portraitPosition }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/20 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,transparent,rgba(5,5,7,0.64)_74%)]" />
    </div>
  );
}
