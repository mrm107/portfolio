import { Globe, Trash2, BookOpen, FolderOpen, Mail, Settings2, SquareTerminal, UserRound, Users, Images, type LucideIcon } from "lucide-react";
import { albums } from "../data/albums";
import { AlbumApp } from "../apps/AlbumApp";
import { FilesApp } from "../apps/FilesApp";
import { PeopleApp } from "../apps/PeopleApp";
import { BrowserApp } from "../apps/BrowserApp";
import { TerminalApp } from "../apps/TerminalApp";
import { AboutApp, ContactApp, RecycleApp, SettingsApp, WelcomeApp } from "../apps/SimpleApps";
import type { AppId, Win } from "./store";

export const APPS: Record<AppId, { title: string; bin: string; icon: LucideIcon; desc: string }> = {
  welcome: { title: "README.md", bin: "readme", icon: BookOpen, desc: "How to get around" },
  terminal: { title: "Terminal", bin: "terminal", icon: SquareTerminal, desc: "bash — explore with commands" },
  files: { title: "Albums", bin: "albums", icon: FolderOpen, desc: "Career chapters and projects" },
  people: { title: "People", bin: "people", icon: Users, desc: "Friends and colleagues, with their links" },
  about: { title: "About", bin: "about", icon: UserRound, desc: "Who I am and what I work with" },
  contact: { title: "Contact", bin: "mail", icon: Mail, desc: "Write me a message" },
  settings: { title: "Settings", bin: "settings", icon: Settings2, desc: "Accent color and wallpaper" },
  recycle: { title: "Recycle Bin", bin: "recycle", icon: Trash2, desc: "Things I left behind" },
  browser: { title: "Internet Explorer", bin: "browser", icon: Globe, desc: "Browse the web" },
  album: { title: "Album", bin: "album", icon: Images, desc: "" },
};

export function winTitle(w: Win) {
  if (w.app === "album") return albums.find((a) => a.id === w.arg)?.title ?? "Album";
  if (w.app === "files") return w.arg === "project" ? "~/albums/projects" : "~/albums/career";
  if (w.app === "terminal") return "guest@portfolio: ~";
  if (w.app === "browser" && w.arg) { try { return `${new URL(w.arg, location.href).hostname || w.arg} - Internet Explorer`; } catch { /* fallthrough */ } }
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
    case "welcome": return <WelcomeApp />;
    case "recycle": return <RecycleApp />;
    case "browser": return <BrowserApp url={win.arg} />;
  }
}
