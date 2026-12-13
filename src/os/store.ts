import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AppId = "recycle" | "welcome" | "album" | "files" | "people" | "terminal" | "contact" | "about" | "settings" | "browser";

export interface Win {
  id: string;
  app: AppId;
  arg?: string;
  x: number; y: number; w: number; h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
}

export const ACCENTS = {
  blue: "#4cc2ff",
  violet: "#b69cff",
  mint: "#6ee0b5",
  amber: "#ffb95a",
  rose: "#ff8fa3",
} as const;
export type Accent = keyof typeof ACCENTS;

export const WALLPAPERS = ["bliss", "bloom", "slate"] as const;
export type Wallpaper = (typeof WALLPAPERS)[number];

/* kept for apps that reference workspaces */
export const WORKSPACES = [{ n: 1, name: "desktop" }] as const;

const SIZES: Partial<Record<AppId, [number, number]>> = {
  album: [1040, 660], files: [820, 540], people: [860, 560], terminal: [760, 480],
  contact: [760, 520], about: [640, 600], settings: [560, 520], welcome: [600, 560], recycle: [520, 380], browser: [980, 640],
};

interface OS {
  windows: Win[];
  focused: string | null;
  top: number;
  start: boolean;
  launcher: boolean;
  accent: Accent;
  wallpaper: Wallpaper;
  ws: number;

  open: (app: AppId, arg?: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  toggleMax: (id: string) => void;
  toggleFull: (id: string) => void;
  move: (id: string, x: number, y: number) => void;
  resize: (id: string, w: number, h: number) => void;
  closeAll: () => void;
  switchWs: (n: number) => void;
  setStart: (v: boolean) => void;
  setLauncher: (v: boolean) => void;
  setAccent: (a: Accent) => void;
  setWallpaper: (w: Wallpaper) => void;
}

const topVisible = (ws: Win[]) => [...ws].filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0]?.id ?? null;

export const useOS = create<OS>()(
  persist(
    (set, get) => ({
      windows: [],
      focused: null,
      top: 10,
      start: false,
      launcher: false,
      accent: "blue",
      wallpaper: "bliss",
      ws: 1,

      open: (app, arg) => {
        const id = app === "album" ? `album:${arg}` : app;
        const z = get().top + 1;
        const ex = get().windows.find((w) => w.id === id);
        if (ex) {
          set({
            windows: get().windows.map((w) => (w.id === id ? { ...w, arg: arg ?? w.arg, minimized: false, z } : w)),
            focused: id, top: z, start: false, launcher: false,
          });
          return;
        }
        const vw = window.innerWidth, vh = window.innerHeight - 30;
        const [dw, dh] = SIZES[app] ?? [720, 520];
        const w = Math.min(dw, vw - 24), h = Math.min(dh, vh - 24);
        const n = get().windows.length % 6;
        const x = Math.max(8, (vw - w) / 2 + (n - 2) * 28);
        const y = Math.max(8, (vh - h) / 2 + (n - 2) * 24);
        set({
          windows: [...get().windows, { id, app, arg, x, y, w, h, z, minimized: false, maximized: window.innerWidth < 760 }],
          focused: id, top: z, start: false, launcher: false,
        });
      },
      close: (id) => {
        const windows = get().windows.filter((w) => w.id !== id);
        set({ windows, focused: get().focused === id ? topVisible(windows) : get().focused });
      },
      focus: (id) => {
        const z = get().top + 1;
        set({ windows: get().windows.map((w) => (w.id === id ? { ...w, z } : w)), focused: id, top: z, start: false });
      },
      minimize: (id) => {
        const windows = get().windows.map((w) => (w.id === id ? { ...w, minimized: true } : w));
        set({ windows, focused: topVisible(windows) });
      },
      toggleMax: (id) => set({ windows: get().windows.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)) }),
      toggleFull: (id) => get().toggleMax(id),
      move: (id, x, y) => set({ windows: get().windows.map((w) => (w.id === id ? { ...w, x, y } : w)) }),
      resize: (id, w, h) => set({ windows: get().windows.map((x) => (x.id === id ? { ...x, w, h } : x)) }),
      closeAll: () => set({ windows: [], focused: null }),
      switchWs: () => {},
      setStart: (start) => set({ start, launcher: false }),
      setLauncher: (launcher) => set({ launcher, start: launcher ? true : false }),
      setAccent: (accent) => set({ accent }),
      setWallpaper: (wallpaper) => set({ wallpaper }),
    }),
    { name: "portfolio-xp", partialize: (s) => ({ accent: s.accent, wallpaper: s.wallpaper }) },
  ),
);
