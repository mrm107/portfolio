import type { Links } from "./types";
import data from "../../content/profile.json";
import about from "../../content/about.md?raw";

/** Built from content/profile.json + content/about.md (paragraphs separated by blank lines). */
export const profile = {
  ...data,
  links: data.links as Links,
  bio: about.split(/\n\s*\n/).map((p) => p.trim().replace(/\s*\n\s*/g, " ")).filter(Boolean),
};
