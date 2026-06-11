"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

export function ScrollOrchestrator() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 44, filter: "blur(10px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        const depth = Number(element.dataset.parallax ?? 8);
        gsap.to(element, {
          yPercent: depth,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      gsap.utils
        .toArray<SVGGeometryElement>("[data-svg-draw]")
        .forEach((shape) => {
          const length = shape.getTotalLength();
          gsap.set(shape, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(shape, {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: shape,
              start: "top 86%",
            },
          });
        });

      const path = document.querySelector<SVGPathElement>("[data-path-line]");
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        });
      }
    });

    return () => context.revert();
  }, [pathname]);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-0 z-20 hidden h-screen w-[36rem] -translate-x-1/2 opacity-35 lg:block"
      viewBox="0 0 400 1000"
      preserveAspectRatio="none"
    >
      <path
        data-path-line
        d="M202 0 C180 104 244 178 204 282 C164 388 242 478 202 592 C162 710 224 808 198 1000"
        fill="none"
        stroke="rgba(179,38,46,0.72)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
