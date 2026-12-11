import { albums } from "../data/albums";
import { people } from "../data/people";

/** A tiny read-only virtual file system for the terminal. */
export type Node =
  | { kind: "dir"; children: Record<string, Node> }
  | { kind: "file"; type: "album" | "person" | "about" | "contact" | "skills" | "readme"; ref?: string };

const dir = (children: Record<string, Node>): Node => ({ kind: "dir", children });

export const HOME = "/home/guest";

export const ROOT: Node = dir({
  home: dir({
    guest: dir({
      "README.md": { kind: "file", type: "readme" },
      "about.md": { kind: "file", type: "about" },
      "contact.md": { kind: "file", type: "contact" },
      "skills.json": { kind: "file", type: "skills" },
      albums: dir({
        career: dir(Object.fromEntries(albums.filter((a) => a.kind === "career").map((a) => [`${a.id}.album`, { kind: "file", type: "album", ref: a.id } as Node]))),
        projects: dir(Object.fromEntries(albums.filter((a) => a.kind === "project").map((a) => [`${a.id}.album`, { kind: "file", type: "album", ref: a.id } as Node]))),
      }),
      people: dir(Object.fromEntries(people.map((p) => [`${p.username}.vcf`, { kind: "file", type: "person", ref: p.username } as Node]))),
    }),
  }),
});

export function resolve(cwd: string, path = ""): string {
  let p = path.replace(/^~(?=\/|$)/, HOME);
  if (!p.startsWith("/")) p = `${cwd}/${p}`;
  const out: string[] = [];
  for (const part of p.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") out.pop();
    else out.push(part);
  }
  return "/" + out.join("/");
}

export function lookup(abs: string): Node | null {
  let node: Node = ROOT;
  for (const part of abs.split("/").filter(Boolean)) {
    if (node.kind !== "dir" || !node.children[part]) return null;
    node = node.children[part];
  }
  return node;
}

export const pretty = (abs: string) => (abs.startsWith(HOME) ? "~" + abs.slice(HOME.length) : abs);

/** Candidates for tab-completion of the last path segment. */
export function complete(cwd: string, partial: string): string[] {
  const slash = partial.lastIndexOf("/");
  const base = slash >= 0 ? partial.slice(0, slash + 1) : "";
  const stem = slash >= 0 ? partial.slice(slash + 1) : partial;
  const node = lookup(resolve(cwd, base || "."));
  if (!node || node.kind !== "dir") return [];
  return Object.entries(node.children)
    .filter(([name]) => name.startsWith(stem))
    .map(([name, n]) => base + name + (n.kind === "dir" ? "/" : ""));
}
