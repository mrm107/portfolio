import { create } from "zustand";
import { persist } from "zustand/middleware";
import { albums } from "../data/albums";

export type AppId = "welcome" | "album" | "files" | "people" | "terminal" | "contact" | "about" | "settings";

export interface Win {
  id: string;
  app: AppId;
  /** album id, files folder, or person username */
  arg?: string;
  ws: number;
}

export const WORKSPACES = [
  { n: 1, name: "home" },
  { n: 2, name: "career" },
  { n: 3, name: "projects" },
  { n: 4, name: "people" },
  { n: 5, name: "contact" },
] as const;

export const ACCENTS = {
  mint: "#7ee0b0",
  amber: "#f2b866",
  ember: "#ff7a50",
  sky: "#6cb6ff",
  bone: "#e6e3d8",
} as const;
export type Accent = keyof typeof ACCENTS;

export const WALLPAPERS = ["night", "grid", "dusk"] as const;
export type Wallpaper = (typeof WALLPAPERS)[number];

const MAX_TILES = 4;

/** Which workspace an app lives on. */
function wsFor(app: AppId, arg?: string): number {
  switch (app) {
    case "album": return albums.find((a) => a.id === arg)?.kind === "project" ? 3 : 2;
    case "files": return arg === "project" ? 3 : 2;
    case "people": return 4;
    case "contact": case "about": case "settings": return 5;
    default: return 1;
  }
}
const idFor = (app: AppId, arg?: string) =>
  app === "album" ? `album:${arg}` : app === "files" ? `files:${arg ?? "career"}` : app;

/** What opens automatically on an empty workspace. */
const DEFAULTS: Record<number, [AppId, string?]> = {
  1: ["terminal"],
  2: ["files", "career"],
  3: ["files", "project"],
  4: ["people"],
  5: ["contact"],
};

interface OS {
  windows: Win[];
  ws: number;
  prevWs: number;
  focused: string | null;
  fullscreen: string | null;
  launcher: boolean;
  accent: Accent;
  wallpaper: Wallpaper;

  open: (app: AppId, arg?: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  toggleFull: (id: string) => void;
  promote: (id: string) => void;
  switchWs: (n: number) => void;
  focusDir: (d: 1 | -1) => void;
  closeAll: () => void;
  setLauncher: (v: boolean) => void;
  setAccent: (a: Accent) => void;
  setWallpaper: (w: Wallpaper) => void;
}

const lastIn = (windows: Win[], ws: number) => [...windows].reverse().find((w) => w.ws === ws)?.id ?? null;

export const useOS = create<OS>()(
  persist(
    (set, get) => ({
      windows: [
        { id: "terminal", app: "terminal", ws: 1 },
        { id: "welcome", app: "welcome", ws: 1 },
      ],
      ws: 1,
      prevWs: 1,
      focused: "welcome",
      fullscreen: null,
      launcher: false,
      accent: "mint",
      wallpaper: "night",

      open: (app, arg) => {
        const id = idFor(app, arg);
        const ws = wsFor(app, arg);
        let windows = get().windows;
        const existing = windows.find((w) => w.id === id);
        if (existing) {
          windows = windows.map((w) => (w.id === id ? { ...w, arg: arg ?? w.arg } : w));
        } else {
          windows = [...windows, { id, app, arg, ws }];
          // keep tiles readable: drop the oldest non-launcher window on that workspace
          const onWs = windows.filter((w) => w.ws === ws);
          if (onWs.length > MAX_TILES) {
            const drop = onWs.find((w) => w.id !== id && w.app !== "files" && w.app !== "people") ?? onWs[0];
            windows = windows.filter((w) => w.id !== drop.id);
          }
        }
        const target = existing?.ws ?? ws;
        set({
          windows,
          focused: id,
          launcher: false,
          prevWs: get().ws,
          ws: target,
          fullscreen: get().fullscreen === id ? id : null,
        });
      },
      close: (id) => {
        const windows = get().windows.filter((w) => w.id !== id);
        set({
          windows,
          focused: get().focused === id ? lastIn(windows, get().ws) : get().focused,
          fullscreen: get().fullscreen === id ? null : get().fullscreen,
        });
      },
      focus: (id) => set({ focused: id }),
      toggleFull: (id) => set({ fullscreen: get().fullscreen === id ? null : id, focused: id }),
      promote: (id) => {
        const w = get().windows.find((x) => x.id === id);
        if (!w) return;
        set({ windows: [w, ...get().windows.filter((x) => x.id !== id)], focused: id });
      },
      switchWs: (n) => {
        if (n === get().ws) return;
        const has = get().windows.some((w) => w.ws === n);
        if (!has && DEFAULTS[n]) {
          get().open(...DEFAULTS[n]);
          return;
        }
        set({ prevWs: get().ws, ws: n, focused: lastIn(get().windows, n), fullscreen: null, launcher: false });
      },
      focusDir: (d) => {
        const list = get().windows.filter((w) => w.ws === get().ws);
        if (!list.length) return;
        const i = list.findIndex((w) => w.id === get().focused);
        set({ focused: list[(i + d + list.length) % list.length].id });
      },
      closeAll: () => set({ windows: [], focused: null, fullscreen: null }),
      setLauncher: (launcher) => set({ launcher }),
      setAccent: (accent) => set({ accent }),
      setWallpaper: (wallpaper) => set({ wallpaper }),
    }),
    { name: "portfolio-os-v2", partialize: (s) => ({ accent: s.accent, wallpaper: s.wallpaper }) },
  ),
);
