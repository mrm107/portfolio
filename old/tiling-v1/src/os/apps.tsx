import { FolderOpen, Mail, Settings2, SquareTerminal, UserRound, Users, Images, type LucideIcon } from "lucide-react";
import { albums } from "../data/albums";
import { AlbumApp } from "../apps/AlbumApp";
import { FilesApp } from "../apps/FilesApp";
import { PeopleApp } from "../apps/PeopleApp";
import { TerminalApp } from "../apps/TerminalApp";
import { AboutApp, ContactApp, SettingsApp } from "../apps/SimpleApps";
import type { AppId, Win } from "./store";

export const APPS: Record<AppId, { title: string; icon: LucideIcon; desc: string; pinned?: boolean }> = {
  files: { title: "Albums", icon: FolderOpen, desc: "Browse career chapters and projects", pinned: true },
  people: { title: "People", icon: Users, desc: "Friends and colleagues, with their links", pinned: true },
  about: { title: "About", icon: UserRound, desc: "Who I am and what I work with", pinned: true },
  contact: { title: "Contact", icon: Mail, desc: "Write me a message", pinned: true },
  terminal: { title: "Terminal", icon: SquareTerminal, desc: "Explore with commands", pinned: true },
  settings: { title: "Settings", icon: Settings2, desc: "Accent color and wallpaper" },
  album: { title: "Album", icon: Images, desc: "" },
};

export function winTitle(w: Win) {
  if (w.app === "album") return albums.find((a) => a.id === w.arg)?.title ?? "Album";
  return APPS[w.app].title;
}

export function AppBody({ win, focused }: { win: Win; focused: boolean }) {
  switch (win.app) {
    case "album": return <AlbumApp id={win.arg!} focused={focused} />;
    case "files": return <FilesApp key={win.arg} initial={win.arg} />;
    case "people": return <PeopleApp key={win.arg} initial={win.arg} />;
    case "terminal": return <TerminalApp focused={focused} />;
    case "contact": return <ContactApp />;
    case "about": return <AboutApp />;
    case "settings": return <SettingsApp />;
  }
}
