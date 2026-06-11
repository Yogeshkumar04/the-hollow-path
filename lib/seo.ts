import type { Metadata } from "next";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://thehollowpath.com";

export const homeMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "THE HOLLOW PATH | Dark Isekai Anime Experience",
    template: "%s | THE HOLLOW PATH",
  },
  description:
    "Enter THE HOLLOW PATH, a cinematic dark isekai anime experience about survival, memory, Echo powers, and a world that demands sacrifice.",
  applicationName: "THE HOLLOW PATH",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "THE HOLLOW PATH",
    "dark isekai anime",
    "psychological anime",
    "survival fantasy",
    "anime storytelling",
    "Echo power system",
    "mystery fantasy series",
  ],
  openGraph: {
    title: "THE HOLLOW PATH",
    description:
      "You were summoned. Not saved. Explore a cinematic dark isekai world where every path takes something.",
    url: "/",
    siteName: "THE HOLLOW PATH",
    images: [
      {
        url: "/assets/hollow-hero.png",
        width: 1536,
        height: 864,
        alt: "A lone cloaked survivor faces a moonlit broken path through a dark fantasy world.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "THE HOLLOW PATH",
    description:
      "A premium dark isekai storytelling experience where survival costs memory, identity, and blood.",
    images: ["/assets/hollow-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CreativeWorkSeries",
  name: "THE HOLLOW PATH",
  genre: ["Adventure", "Isekai", "Action", "Dark Psychology", "Mystery", "Survival"],
  description:
    "A cinematic dark isekai anime experience about a summoned survivor, Echo powers, and a world where every path demands a sacrifice.",
  url: siteUrl,
  image: `${siteUrl}/assets/hollow-hero.png`,
  inLanguage: "en-US",
};
