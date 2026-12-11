import { albums } from "./albums";
import type { Album, Person } from "./types";

export interface Contact extends Person {
  roles: string[];
  albums: Album[];
}

/** Everyone who appears in any album, merged by username. */
export const people: Contact[] = (() => {
  const map = new Map<string, Contact>();
  for (const a of albums) {
    for (const p of a.team) {
      const c = map.get(p.username) ?? { ...p, roles: [], albums: [] };
      if (!c.roles.includes(p.role)) c.roles.push(p.role);
      if (!c.albums.includes(a)) c.albums.push(a);
      map.set(p.username, c);
    }
  }
  return [...map.values()];
})();

export const initials = (name: string) =>
  name.replace(/[[\]]/g, "").split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
