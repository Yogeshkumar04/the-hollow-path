import Link from "next/link";
import { clsx } from "clsx";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={clsx(
        "group inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] transition duration-300",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        variant === "primary" &&
          "bg-blood text-[#fff8ef] shadow-ritual hover:bg-[#ca313b]",
        variant === "secondary" &&
          "border border-bone/25 bg-bone/[0.03] text-bone hover:border-bone/50 hover:bg-bone/[0.08]",
        variant === "ghost" &&
          "text-silver hover:bg-bone/[0.06] hover:text-bone",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {variant !== "ghost" ? (
        <span
          aria-hidden="true"
          className="ml-3 h-px w-6 bg-current opacity-60 transition group-hover:w-9"
        />
      ) : null}
    </Link>
  );
}
