export type Project = {
  name: string;
  short: string;
  description: string;
  proof: string;
  href: string;
  live?: string;
  mode: "media" | "agent" | "market" | "native";
  stack: string[];
};

export const featuredProjects: Project[] = [
  {
    name: "Premiere Pro MCP",
    short: "AI co-pilot for Premiere Pro.",
    description:
      "A production-grade MCP server that turns natural language into timeline edits, effects, media operations, and exports.",
    proof: "269 tools · 142 stars · 25 forks",
    href: "https://github.com/leancoderkavy/premiere-pro-mcp",
    live: "https://premiere-pro-mcp.com/",
    mode: "media",
    stack: ["TypeScript", "MCP", "ExtendScript"],
  },
  {
    name: "Meepo",
    short: "A private agent that lives on your machine.",
    description:
      "A local-first Rust agent connecting models to email, calendar, browser, code, messages, and a growing tool graph.",
    proof: "75+ tools · MCP/A2A · Rust",
    href: "https://github.com/leancoderkavy/meepo",
    mode: "agent",
    stack: ["Rust", "Agents", "Local AI"],
  },
  {
    name: "Avid Media Composer MCP",
    short: "Source-safe editorial automation.",
    description:
      "Open tooling for Avid projects, AVB, AAF, ALE, EDL, MXF, and media analysis—built for real post-production workflows.",
    proof: "AVB · AAF · ALE · EDL · MXF",
    href: "https://github.com/leancoderkavy/avid-media-composer-mcp",
    mode: "media",
    stack: ["TypeScript", "MCP", "Media"],
  },
  {
    name: "TradeWink MCP",
    short: "Markets, exposed as tools.",
    description:
      "An OAuth-ready MCP server for trading stocks, options, and crypto from Claude, Cursor, or any compatible assistant.",
    proof: "39 tools · OAuth 2.1 · No API key",
    href: "https://github.com/leancoderkavy/tradewink-mcp",
    live: "https://tradewink.com/mcp",
    mode: "market",
    stack: ["JavaScript", "OAuth", "Finance"],
  },
  {
    name: "Wisp",
    short: "Code from anywhere.",
    description:
      "A mobile-first AI code editor for iOS, paired with a Mac daemon for secure project synchronization.",
    proof: "Swift · iOS · Mac sync",
    href: "https://github.com/leancoderkavy/wisp",
    mode: "native",
    stack: ["Swift", "iOS", "AI"],
  },
  {
    name: "Puck",
    short: "A native media workbench.",
    description:
      "A SwiftUI video downloader with ProRes 422 conversion, audio extraction, playlists, and parallel downloads.",
    proof: "ProRes 422 · SwiftUI · macOS",
    href: "https://github.com/leancoderkavy/puck",
    mode: "native",
    stack: ["SwiftUI", "macOS", "Media"],
  },
];

export const otherProjects = [
  ["Pawline", "Pet experience", "JavaScript"],
  ["Anime TTS", "Voice + terminal", "JavaScript"],
  ["Palytt", "Mobile product", "Swift"],
  ["AllPetPlus", "Pet platform", "TypeScript"],
  ["Akogare Cafe Movie Club", "Mobile community", "Mobile"],
  ["VibeBuff MCP", "AI tooling", "JavaScript"],
  ["Homebrew Tap", "Distribution", "Ruby"],
].map(([name, category, tech]) => ({
  name,
  category,
  tech,
  href: `https://github.com/leancoderkavy/${name
    .toLowerCase()
    .replaceAll(" ", "-")
    .replace("palytt", "palytt-monorepo")
    .replace("anime-tts", "anime-tts")
    .replace("akogare-cafe-movie-club", "akogarecafemovieclub-mobile")
    .replace("vibebuff-mcp", "vibebuff-mcp-server")
    .replace("homebrew-tap", "homebrew-tap")}`,
}));

export const career = [
  { years: "2023—Present", company: "StartEngine", role: "Staff Software Engineer" },
  { years: "2021—2023", company: "StartEngine", role: "Senior Software Engineer" },
  { years: "2020—2021", company: "Science 37", role: "Senior Frontend Engineer" },
  { years: "2017—2020", company: "Science 37", role: "Software Developer" },
  { years: "2015—2017", company: "GreenFlare", role: "Co-founder & Lead Software Engineer" },
  { years: "2016—2017", company: "Render Media", role: "Software Engineer" },
  { years: "2015—2016", company: "IBM", role: "Software Engineer" },
];
