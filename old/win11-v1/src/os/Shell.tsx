import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BatteryFull, BookOpen, ChevronUp, FolderOpen, Mail, Power, Search, Settings2, SquareTerminal, UserRound, Users, Volume2, Wifi,
  type LucideIcon,
} from "lucide-react";
import { albums } from "../data/albums";
import { people, initials } from "../data/people";
import { profile } from "../data/profile";
import type { Album } from "../data/types";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { AlbumIcon } from "./AlbumIcon";
import { APPS, winTitle } from "./apps";
import { Window } from "./Window";
import { ACCENTS, useOS, type AppId } from "./store";

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ logo (original mark) */
export function Mark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="13" height="13" rx="3.5" fill="none" stroke="url(#mk)" strokeWidth="2" />
      <rect x="9" y="9" width="13" height="13" rx="3.5" fill="url(#mk)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ app tile icon */
const TILE: Record<string, [LucideIcon, string]> = {
  welcome: [BookOpen, "linear-gradient(135deg,#7dd3fc,#2563eb)"],
  files: [FolderOpen, "linear-gradient(135deg,#fde68a,#f59e0b)"],
  people: [Users, "linear-gradient(135deg,#a7f3d0,#059669)"],
  contact: [Mail, "linear-gradient(135deg,#93c5fd,#1d4ed8)"],
  about: [UserRound, "linear-gradient(135deg,#c4b5fd,#6d28d9)"],
  terminal: [SquareTerminal, "linear-gradient(135deg,#475569,#0f172a)"],
  settings: [Settings2, "linear-gradient(135deg,#cbd5e1,#64748b)"],
};
export function AppTile({ app, size = 40 }: { app: string; size?: number }) {
  const [I, bg] = TILE[app] ?? TILE.welcome;
  return (
    <span className="app-tile" style={{ width: size, height: size, background: bg, borderRadius: size * 0.24 }}>
      <I size={size * 0.5} strokeWidth={1.8} color="#fff" />
    </span>
  );
}

/* ------------------------------------------------------------------ boot */
function Boot({ onDone }: { onDone: () => void }) {
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });
  useEffect(() => {
    const t = setTimeout(() => done.current(), 1800);
    const k = () => done.current();
    window.addEventListener("keydown", k);
    return () => { clearTimeout(t); window.removeEventListener("keydown", k); };
  }, []);
  return (
    <motion.div className="boot" onClick={() => done.current()} exit={{ opacity: 0, transition: { duration: 0.5 } }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }}><Mark size={64} /></motion.div>
      <div className="spinner">{Array.from({ length: 5 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.12}s` }} />)}</div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ desktop */
type DItem = { key: string; label: string; icon: React.ReactNode; open: () => void };

function Desktop({ mobile }: { mobile: boolean }) {
  const open = useOS((s) => s.open);
  const [sel, setSel] = useState<string | null>(null);

  const items: DItem[] = [
    { key: "welcome", label: "Read me", icon: <AppTile app="welcome" size={42} />, open: () => open("welcome") },
    ...albums.filter((a) => a.kind === "career").map((a) => albumItem(a, open)),
    { key: "files", label: "Projects", icon: <AppTile app="files" size={42} />, open: () => open("files", "project") },
    ...albums.filter((a) => a.kind === "project").map((a) => albumItem(a, open)),
    { key: "people", label: "People", icon: <AppTile app="people" size={42} />, open: () => open("people") },
    { key: "contact", label: "Contact me", icon: <AppTile app="contact" size={42} />, open: () => open("contact") },
    { key: "terminal", label: "Terminal", icon: <AppTile app="terminal" size={42} />, open: () => open("terminal") },
  ];

  return (
    <div className="desktop" onPointerDown={(e) => e.target === e.currentTarget && setSel(null)}>
      {items.map((it, i) => (
        <motion.button
          key={it.key}
          className={`d-icon ${sel === it.key ? "sel" : ""}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.025, duration: 0.4, ease }}
          onClick={() => (mobile ? it.open() : setSel(it.key))}
          onDoubleClick={it.open}
          onKeyDown={(e) => e.key === "Enter" && it.open()}
          title={mobile ? undefined : "Double-click to open"}
        >
          <span className="d-icon-img">{it.icon}</span>
          <span className="d-label">{it.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
function albumItem(a: Album, open: (app: AppId, arg?: string) => void): DItem {
  return { key: a.id, label: a.title, icon: <AlbumIcon album={a} size={40} />, open: () => open("album", a.id) };
}

/* ------------------------------------------------------------------ start menu */
function StartMenu() {
  const { open, setStart } = useOS();
  const [q, setQ] = useState("");
  const pinned: { key: string; label: string; icon: React.ReactNode; run: () => void }[] = [
    ...(["welcome", "about", "people", "contact", "terminal", "settings"] as AppId[]).map((id) => ({
      key: id, label: APPS[id].title === "README.md" ? "Read me" : APPS[id].title, icon: <AppTile app={id} size={34} />, run: () => open(id),
    })),
    { key: "career", label: "Career", icon: <AppTile app="files" size={34} />, run: () => open("files", "career") },
    { key: "projects", label: "Projects", icon: <AppTile app="files" size={34} />, run: () => open("files", "project") },
  ];
  const results = useMemo(() => {
    const t = q.toLowerCase();
    if (!t) return [];
    return [
      ...albums.filter((a) => (a.title + a.subtitle).toLowerCase().includes(t)).map((a) => ({ key: a.id, label: a.title, sub: a.subtitle, icon: <AlbumIcon album={a} size={26} />, run: () => open("album", a.id) })),
      ...people.filter((p) => (p.name + p.username).toLowerCase().includes(t)).map((p) => ({ key: p.username, label: p.name, sub: "@" + p.username, icon: <span className="avatar xs"><span>{initials(p.name)}</span></span>, run: () => open("people", p.username) })),
      ...pinned.filter((p) => p.label.toLowerCase().includes(t)).map((p) => ({ key: "app-" + p.key, label: p.label, sub: "App", icon: p.icon, run: p.run })),
    ];
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="click-away" onPointerDown={() => setStart(false)} />
      <motion.div
        className="start"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30, transition: { duration: 0.15 } }}
        transition={{ type: "spring", stiffness: 420, damping: 36 }}
      >
        <label className="start-search">
          <Search size={15} />
          <input
            autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search albums, people and apps"
            onKeyDown={(e) => { if (e.key === "Enter" && results[0]) results[0].run(); if (e.key === "Escape") setStart(false); }}
          />
        </label>

        {q ? (
          <div className="start-results">
            {results.map((r) => (
              <button key={r.key} className="sr-item" onClick={r.run}>{r.icon}<span><b>{r.label}</b><small>{r.sub}</small></span></button>
            ))}
            {!results.length && <p className="empty">No results for “{q}”</p>}
          </div>
        ) : (
          <>
            <div className="start-sec"><b>Pinned</b></div>
            <div className="start-grid">
              {pinned.map((p) => (
                <button key={p.key} className="sg-item" onClick={p.run}>{p.icon}<span>{p.label}</span></button>
              ))}
            </div>
            <div className="start-sec"><b>My journey</b><span>{albums.length} albums</span></div>
            <div className="start-rec">
              {albums.slice(0, 6).map((a) => (
                <button key={a.id} className="sr-item" onClick={() => open("album", a.id)}>
                  <AlbumIcon album={a} size={30} />
                  <span><b>{a.title}</b><small>{a.period}</small></span>
                </button>
              ))}
            </div>
          </>
        )}

        <footer className="start-foot">
          <button className="sf-user" onClick={() => open("about")}>
            <span className="avatar sm"><span>{initials(profile.name)}</span></span>
            <span>{profile.name}</span>
          </button>
          <button className="sf-power" onClick={() => { sessionStorage.clear(); location.reload(); }} aria-label="Restart"><Power size={16} /></button>
        </footer>
      </motion.div>
    </>
  );
}

/* ------------------------------------------------------------------ taskbar */
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10_000); return () => clearInterval(t); }, []);
  return (
    <span className="tray-clock">
      <span>{now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
      <span>{now.toLocaleDateString()}</span>
    </span>
  );
}

function TbBtn({ state, label, icon, onClick }: { state: string; label: string; icon: React.ReactNode; onClick: () => void }) {
  return (
    <motion.button layout className={`tb-btn ${state}`} onClick={onClick} aria-label={label} title={label}
      initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} whileTap={{ scale: 0.88 }}>
      {icon}
      <span className="tb-ind" />
    </motion.button>
  );
}

function Taskbar({ mobile }: { mobile: boolean }) {
  const os = useOS();
  const pinned: AppId[] = mobile ? ["files", "people", "contact"] : ["files", "people", "terminal", "contact"];
  const extra = os.windows.filter((w) => !pinned.includes(w.app));

  const click = (app: AppId, arg?: string) => {
    const id = app === "album" ? `album:${arg}` : app;
    const w = os.windows.find((x) => x.id === id);
    if (w && !w.minimized && os.focused === id) os.minimize(id);
    else if (w) os.open(app, w.arg);
    else os.open(app, app === "files" ? "career" : arg);
  };

  const stateOf = (id: string) => {
    const w = os.windows.find((x) => x.id === id);
    return !w ? "" : !w.minimized && os.focused === id ? "active" : "run";
  };

  return (
    <footer className="taskbar">
      {!mobile && (
        <div className="tb-left">
          <span className="status-chip"><i /> {profile.role.split("&").pop()?.trim()} · {profile.company}</span>
        </div>
      )}
      <div className="tb-center">
        <motion.button className={`tb-btn start-btn ${os.start ? "active" : ""}`} onClick={() => os.setStart(!os.start)} aria-label="Start" whileTap={{ scale: 0.88 }}>
          <Mark size={22} />
        </motion.button>
        {!mobile && (
          <button className="tb-search" onClick={() => os.setStart(true)}>
            <Search size={14} /> <span>Search</span>
          </button>
        )}
        <AnimatePresence initial={false}>
          {pinned.map((app) => <TbBtn key={app} state={stateOf(app)} onClick={() => click(app)} label={APPS[app].title} icon={<AppTile app={app} size={24} />} />)}
          {extra.map((w) => (
            <TbBtn key={w.id} state={stateOf(w.id)} onClick={() => click(w.app, w.arg)} label={winTitle(w)}
              icon={w.app === "album" ? <AlbumIcon album={albums.find((a) => a.id === w.arg)!} size={22} /> : <AppTile app={w.app} size={24} />} />
          ))}
        </AnimatePresence>
      </div>
      <div className="tb-right">
        {!mobile && <button className="tray-btn" aria-label="Hidden icons"><ChevronUp size={14} /></button>}
        <button className="tray-btn tray-group" onClick={() => os.open("settings")} aria-label="Quick settings">
          <Wifi size={14} /> <Volume2 size={14} /> {!mobile && <BatteryFull size={15} />}
        </button>
        <Clock />
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ shell */
export function Shell() {
  const os = useOS();
  const mobile = useMediaQuery("(max-width: 760px)");
  const [booted, setBooted] = useState(() => sessionStorage.getItem("booted") === "1");
  const [, force] = useState(0);

  useEffect(() => { document.documentElement.style.setProperty("--accent", ACCENTS[os.accent]); }, [os.accent]);
  useEffect(() => { const r = () => force((n) => n + 1); window.addEventListener("resize", r); return () => window.removeEventListener("resize", r); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const s = useOS.getState();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); s.setStart(!s.start); }
      if (e.key === "Escape" && s.start) s.setStart(false);
      if (e.altKey && e.code === "Enter") { e.preventDefault(); s.open("terminal"); }
      if (e.altKey && e.code === "KeyQ" && s.focused) { e.preventDefault(); s.close(s.focused); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  // greet first-time visitors with the README
  useEffect(() => { if (booted && !sessionStorage.getItem("greeted")) { sessionStorage.setItem("greeted", "1"); useOS.getState().open("welcome"); } }, [booted]);

  return (
    <div className={`shell wp-${os.wallpaper}`}>
      <Desktop mobile={mobile} />
      <div className="win-layer">
        <AnimatePresence>
          {os.windows.map((w) => <Window key={w.id} win={w} mobile={mobile} />)}
        </AnimatePresence>
      </div>
      <AnimatePresence>{os.start && <StartMenu key="start" />}</AnimatePresence>
      <Taskbar mobile={mobile} />
      <AnimatePresence>{!booted && <Boot key="boot" onDone={() => { sessionStorage.setItem("booted", "1"); setBooted(true); }} />}</AnimatePresence>
    </div>
  );
}
