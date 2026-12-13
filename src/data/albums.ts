import { parse } from "yaml";
import type { Album, Chapter, Links, Person, Photo } from "./types";
import peopleJson from "../../content/people.json";

/*
 * Every album is a Markdown file in content/albums/. The file name sets the order and id:
 *   "04-product.md" → 4th album, id "product".  Pictures go in /public/albums/<id>/.
 * See content/README.md for the full format.
 */

type RawPhoto = string | { src: string; caption?: string };
const directory = peopleJson as Record<string, { name: string; avatar?: string; links?: Links }>;
const TONES = ["#7d8fa6", "#a08f72", "#6f8f7e", "#c0714f", "#8a7aa6", "#a6767d"];

const files = import.meta.glob("../../content/albums/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function photo(id: string, raw: RawPhoto | undefined, fallback: string): Photo {
  const p = typeof raw === "string" ? { src: raw } : raw ?? { src: fallback };
  const src = /^(\/|https?:)/.test(p.src) ? p.src : `/albums/${id}/${p.src}`;
  return { src, caption: p.caption || undefined };
}

function person(entry: string | Record<string, string>): Person {
  const [username, role] = typeof entry === "string" ? [entry, ""] : Object.entries(entry)[0];
  const d = directory[username];
  return { username, role, name: d?.name ?? username, avatar: d?.avatar ?? `/people/${username}.jpg`, links: d?.links ?? {} };
}

function load(path: string, src: string, i: number, total: number): Album {
  const id = path.split("/").pop()!.replace(/\.md$/, "").replace(/^\d+[-_]/, "");
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const fm = (m ? parse(m[1]) : {}) ?? {};
  const body = m ? m[2] : src;

  const [intro, ...sections] = body.split(/^##\s+/m);
  const story: Chapter[] = sections.map((sec, n) => {
    const [title, ...rest] = sec.split("\n");
    let text = rest.join("\n");
    const img = text.match(/!\[([^\]]*)\]\(([^)]+)\)/);
    text = text.replace(/!\[[^\]]*\]\([^)]+\)/g, "");
    return {
      title: title.trim(),
      text: text.split(/\n\s*\n/).map((p) => p.trim().replace(/\s*\n\s*/g, " ")).filter(Boolean).join("\n\n"),
      photo: photo(id, img ? { src: img[2], caption: img[1] } : undefined, `${String(n + 1).padStart(2, "0")}.jpg`),
    };
  });

  const link = typeof fm.link === "string" ? { label: "Visit", url: fm.link } : fm.link;
  return {
    id,
    kind: fm.kind === "project" ? "project" : "career",
    title: fm.title ?? id,
    subtitle: fm.subtitle ?? "",
    period: String(fm.period ?? ""),
    role: fm.role ?? "",
    tone: fm.tone ?? TONES[i % TONES.length],
    cover: photo(id, fm.cover, "cover.jpg"),
    summary: (fm.summary ?? intro).trim().replace(/\s*\n\s*/g, " "),
    tags: fm.tags ?? [],
    highlights: fm.highlights,
    story,
    gallery: ((fm.gallery ?? []) as RawPhoto[]).map((g) => photo(id, g, "")),
    team: ((fm.team ?? []) as (string | Record<string, string>)[]).map(person),
    link,
    // default: spread albums across the desk in two rows
    desk: fm.desk ?? { x: 12 + ((i % Math.ceil(total / 2)) * 76) / Math.max(1, Math.ceil(total / 2) - 1), y: i < total / 2 ? 30 : 72, r: ((i * 7) % 11) - 5 },
  };
}

const entries = Object.entries(files).sort(([a], [b]) => a.localeCompare(b));
export const albums: Album[] = entries.map(([path, src], i) => load(path, src, i, entries.length));
