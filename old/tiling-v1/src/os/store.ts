import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AppId = "album" | "files" | "people" | "terminal" | "contact" | "about" | "settings";

export interface Win {
  id: string;
  app: AppId;
  /** e.g. album id, or person username */
  arg?: string;
  minimized: boolean;
}

export const ACCENTS = {
  ember: "#ff6a3d",
  signal: "#3d8bff",
  moss: "#5fbf7a",
  sand: "#e0b45a",
  bone: "#e8e6df",
} as const;
export type Accent = keyof typeof ACCENTS;

export const WALLPAPERS = ["graphite", "dots", "horizon"] as const;
export type Wallpaper = (typeof WALLPAPERS)[number];

const MAX_TILES = 4;

interface OS {
  windows: Win[];
  focused: string | null;
  maximized: string | null;
  palette: boolean;
  accent: Accent;
  wallpaper: Wallpaper;

  open: (app: AppId, arg?: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  toggleMax: (id: string) => void;
  promote: (id: string) => void;
  closeAll: () => void;
  setPalette: (v: boolean) => void;
  setAccent: (a: Accent) => void;
  setWallpaper: (w: Wallpaper) => void;
}

const topVisible = (windows: Win[], except?: string) =>
  [...windows].reverse().find((w) => !w.minimized && w.id !== except)?.id ?? null;

export const useOS = create<OS>()(
  persist(
    (set, get) => ({
      windows: [],
      focused: null,
      maximized: null,
      palette: false,
      accent: "ember",
      wallpaper: "graphite",

      open: (app, arg) => {
        // albums get one window each; other apps are single-instance and just receive the new arg
        const id = app === "album" && arg ? `album:${arg}` : app;
        const { windows } = get();
        let next = windows.find((w) => w.id === id)
          ? windows.map((w) => (w.id === id ? { ...w, arg: arg ?? w.arg, minimized: false } : w))
          : [...windows, { id, app, arg, minimized: false }];
        // keep the screen readable: at most MAX_TILES visible tiles
        const visible = next.filter((w) => !w.minimized);
        if (visible.length > MAX_TILES) {
          const drop = visible.find((w) => w.id !== id)!.id;
          next = next.map((w) => (w.id === drop ? { ...w, minimized: true } : w));
        }
        set({ windows: next, focused: id, palette: false, maximized: get().maximized === id ? id : null });
      },
      close: (id) => {
        const windows = get().windows.filter((w) => w.id !== id);
        set({
          windows,
          focused: get().focused === id ? topVisible(windows) : get().focused,
          maximized: get().maximized === id ? null : get().maximized,
        });
      },
      focus: (id) => set({ focused: id }),
      minimize: (id) => {
        const windows = get().windows.map((w) => (w.id === id ? { ...w, minimized: true } : w));
        set({ windows, focused: topVisible(windows, id), maximized: get().maximized === id ? null : get().maximized });
      },
      toggleMax: (id) => set({ maximized: get().maximized === id ? null : id, focused: id }),
      promote: (id) => {
        const w = get().windows.find((x) => x.id === id);
        if (!w) return;
        set({ windows: [w, ...get().windows.filter((x) => x.id !== id)], focused: id });
      },
      closeAll: () => set({ windows: [], focused: null, maximized: null }),
      setPalette: (palette) => set({ palette }),
      setAccent: (accent) => set({ accent }),
      setWallpaper: (wallpaper) => set({ wallpaper }),
    }),
    { name: "portfolio-os", partialize: (s) => ({ accent: s.accent, wallpaper: s.wallpaper }) },
  ),
);
