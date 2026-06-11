import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: "#050507",
        obsidian: "#0B0B0E",
        charcoal: "#121216",
        bone: "#E8E1D2",
        smoke: "#7A7D84",
        silver: "#B9C0C9",
        blood: "#B3262E",
        gold: "#B89B5E",
        border: "#2A2B31",
      },
      fontFamily: {
        display: [
          '"Cormorant Garamond"',
          "Canela",
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          "serif",
        ],
        sans: [
          "Inter",
          '"Suisse Int\'l"',
          '"Neue Haas Grotesk Text"',
          "Arial",
          "sans-serif",
        ],
        mono: ["IBM Plex Mono", "SFMono-Regular", "Consolas", "monospace"],
      },
      boxShadow: {
        ritual: "0 0 64px rgba(179, 38, 46, 0.18)",
        moon: "0 24px 80px rgba(185, 192, 201, 0.08)",
      },
      opacity: {
        3: "0.03",
        6: "0.06",
        8: "0.08",
        12: "0.12",
        14: "0.14",
        15: "0.15",
        16: "0.16",
        18: "0.18",
        22: "0.22",
        24: "0.24",
        28: "0.28",
        32: "0.32",
        34: "0.34",
        35: "0.35",
        36: "0.36",
        38: "0.38",
        42: "0.42",
        45: "0.45",
        48: "0.48",
        52: "0.52",
        55: "0.55",
        56: "0.56",
        58: "0.58",
        62: "0.62",
        64: "0.64",
        66: "0.66",
        68: "0.68",
        72: "0.72",
        74: "0.74",
        76: "0.76",
        78: "0.78",
        82: "0.82",
        84: "0.84",
        86: "0.86",
        88: "0.88",
        92: "0.92",
        94: "0.94",
        96: "0.96",
      },
      backgroundImage: {
        "radial-blood":
          "radial-gradient(circle at 50% 50%, rgba(179, 38, 46, 0.22), rgba(5, 5, 7, 0) 62%)",
        "section-noise":
          "linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0))",
      },
      keyframes: {
        "path-pulse": {
          "0%, 100%": { opacity: "0.42" },
          "50%": { opacity: "1" },
        },
        "mist-drift": {
          "0%": { transform: "translate3d(-2%, 0, 0)" },
          "100%": { transform: "translate3d(2%, 0, 0)" },
        },
      },
      animation: {
        "path-pulse": "path-pulse 3.4s ease-in-out infinite",
        "mist-drift": "mist-drift 12s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
